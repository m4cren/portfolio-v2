import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const baseUrl = process.argv[2] ?? "http://localhost:3000";
const menuOnly = process.argv.includes("--menu-only");
const debugPort = 9333;
const chromeCandidates = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
];
const chromePath = chromeCandidates.find(existsSync);
if (!chromePath) throw new Error("Chromium browser not found");

const profileRoot = tmpdir();
const profilePath = mkdtempSync(join(profileRoot, "portfolio-responsive-audit-"));
const screenshotDirectory = resolve(".next/responsive-audit");
mkdirSync(screenshotDirectory, { recursive: true });

const chrome = spawn(chromePath, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--no-first-run",
  `--remote-debugging-port=${debugPort}`,
  `--user-data-dir=${profilePath}`,
  "about:blank",
], { stdio: "ignore", windowsHide: true });

const delay = milliseconds => new Promise(resolveDelay => setTimeout(resolveDelay, milliseconds));

async function waitForDebugger() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const targets = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then(response => response.json());
      const page = targets.find(target => target.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await delay(100);
  }
  throw new Error("Chromium debugging endpoint did not start");
}

let sequence = 0;
const pending = new Map();

try {
  const webSocketUrl = await waitForDebugger();
  const socket = new WebSocket(webSocketUrl);
  await new Promise((resolveOpen, rejectOpen) => {
    socket.addEventListener("open", resolveOpen, { once: true });
    socket.addEventListener("error", rejectOpen, { once: true });
  });
  socket.addEventListener("message", event => {
    const message = JSON.parse(event.data);
    if (!message.id) return;
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  });

  const send = (method, params = {}) => new Promise((resolveRequest, rejectRequest) => {
    const id = ++sequence;
    pending.set(id, { resolve: resolveRequest, reject: rejectRequest });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async expression => {
    const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  const waitForReady = async () => {
    for (let attempt = 0; attempt < 80; attempt += 1) {
      if (await evaluate("document.readyState === 'complete'")) break;
      await delay(50);
    }
    await delay(120);
  };
  const navigate = async path => {
    await send("Page.navigate", { url: `${baseUrl}${path}` });
    await waitForReady();
  };
  const setViewport = async width => {
    const height = width <= 430 ? 844 : width <= 768 ? 900 : 960;
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width <= 430,
      screenWidth: width,
      screenHeight: height,
    });
  };
  const inspect = async (path, width) => {
    await navigate(path);
    await evaluate("window.scrollTo(0, document.documentElement.scrollHeight)");
    await delay(80);
    const result = await evaluate(`(() => {
      const scrolling = document.scrollingElement;
      const arrows = /[←→↗↘↕↳↑↓]/;
      return {
        path: location.pathname,
        title: document.title,
        viewport: innerWidth,
        scrollWidth: scrolling.scrollWidth,
        overflow: scrolling.scrollWidth > innerWidth + 1,
        arrowText: [...document.querySelectorAll('a,button')].filter(node => arrows.test(node.textContent || '')).map(node => (node.textContent || '').trim()),
        brokenImages: [...document.images].filter(image => image.complete && image.naturalWidth === 0).map(image => image.currentSrc || image.src),
      };
    })()`);
    await evaluate("window.scrollTo(0, 0)");
    return { ...result, requestedWidth: width };
  };

  await send("Page.enable");
  await send("Runtime.enable");

  const widths = [320, 375, 390, 414, 430, 768, 1024, 1440, 1920];
  const coreRoutes = ["/", "/projects", "/sauli", "/expertise", "/projects/equity-os"];
  const projectRoutes = [
    "/experience/bloo-pop",
    "/projects/equity-os",
    "/projects/metafeast",
    "/projects/getlean",
    "/projects/game-hub",
    "/projects/erythro-sensor",
    "/projects/whos-that-bio",
    "/projects/rivora-smart-villa",
    "/projects/automatic-weight-sorting-system",
  ];
  const results = [];

  if (!menuOnly) {
    for (const width of widths) {
      await setViewport(width);
      for (const route of coreRoutes) results.push(await inspect(route, width));
    }
    for (const width of [390, 1440]) {
      await setViewport(width);
      for (const route of projectRoutes) results.push(await inspect(route, width));
    }
  }

  await setViewport(390);
  await navigate("/");
  await evaluate("document.querySelector('.menu-toggle').focus(); document.querySelector('.menu-toggle').click()");
  await delay(120);
  const menuOpen = await evaluate(`(() => ({
    expanded: document.querySelector('.menu-toggle').getAttribute('aria-expanded'),
    panelHidden: document.querySelector('#mobile-navigation').getAttribute('aria-hidden'),
    scrollLocked: getComputedStyle(document.documentElement).overflow === 'hidden',
    focusInside: document.querySelector('#mobile-navigation').contains(document.activeElement),
    activeElement: document.activeElement?.tagName,
    activeText: document.activeElement?.textContent?.trim(),
  }))()`);
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape" });
  await delay(120);
  const menuClosed = await evaluate(`(() => ({
    expanded: document.querySelector('.menu-toggle').getAttribute('aria-expanded'),
    scrollRestored: getComputedStyle(document.documentElement).overflow !== 'hidden',
    focusReturned: document.activeElement === document.querySelector('.menu-toggle'),
    heroButtons: [...document.querySelectorAll('.hero .actions .btn')].map(button => button.textContent.trim()),
  }))()`);

  const screenshotCases = menuOnly ? [] : [
    { path: "/", width: 390, name: "home-390" },
    { path: "/projects", width: 390, name: "projects-390" },
    { path: "/sauli", width: 390, name: "sauli-390" },
    { path: "/expertise", width: 390, name: "expertise-390" },
    { path: "/", width: 1440, name: "home-1440" },
    { path: "/projects", width: 1440, name: "projects-1440" },
  ];
  for (const screenshotCase of screenshotCases) {
    await setViewport(screenshotCase.width);
    await navigate(screenshotCase.path);
    await delay(850);
    const screenshot = await send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
    writeFileSync(join(screenshotDirectory, `${screenshotCase.name}.png`), Buffer.from(screenshot.data, "base64"));
  }
  await setViewport(390);
  await navigate("/");
  await evaluate("document.querySelector('.menu-toggle').focus(); document.querySelector('.menu-toggle').click()");
  await delay(450);
  const menuScreenshot = await send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
  writeFileSync(join(screenshotDirectory, "menu-390.png"), Buffer.from(menuScreenshot.data, "base64"));

  await navigate("/projects");
  const testMotion = async (selector, screenshotName) => {
    const encodedSelector = JSON.stringify(selector);
    await evaluate(`document.querySelector(${encodedSelector})?.scrollIntoView({ block: 'center' })`);
    await delay(280);
    const sample = () => evaluate(`(() => {
      const node = document.querySelector(${encodedSelector});
      if (!node) return null;
      const style = getComputedStyle(node);
      return {
        translate: style.translate,
        rotate: style.rotate,
        scale: style.scale,
        animationName: style.animationName,
        animationPlayState: style.animationPlayState,
      };
    })()`);
    const before = await sample();
    await delay(1200);
    const after = await sample();
    const screenshot = await send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
    writeFileSync(join(screenshotDirectory, `${screenshotName}.png`), Buffer.from(screenshot.data, "base64"));
    return { before, after, moved: JSON.stringify(before) !== JSON.stringify(after) };
  };
  const motion = {
    uiCollage: await testMotion(".project-card-visual--bloo-pop .project-thumbnail-track", "motion-ui-390"),
    hardware: await testMotion(".project-card-visual--automatic-weight-sorting-system .project-thumbnail-layer", "motion-hardware-390"),
    rivora: await testMotion(".project-card-visual--living-render:not(.project-card-visual--automatic-weight-sorting-system) .project-cover-image", "motion-rivora-390"),
  };
  await setViewport(1440);
  await navigate("/projects");
  await evaluate("document.querySelector('.project-card-visual--bloo-pop')?.scrollIntoView({ block: 'center' })");
  await delay(650);
  const desktopCollageScreenshot = await send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
  writeFileSync(join(screenshotDirectory, "motion-ui-1440.png"), Buffer.from(desktopCollageScreenshot.data, "base64"));

  const overflowFailures = results.filter(result => result.overflow);
  const arrowFailures = results.filter(result => result.arrowText.length > 0);
  const imageFailures = results.filter(result => result.brokenImages.length > 0);
  const report = {
    auditedPages: results.length,
    requestedWidths: widths,
    overflowFailures,
    arrowFailures,
    imageFailures,
    menuOpen,
    menuClosed,
    motion,
    screenshotDirectory,
  };
  console.log(JSON.stringify(report, null, 2));
  socket.close();
  if (overflowFailures.length || arrowFailures.length || imageFailures.length) process.exitCode = 1;
} finally {
  if (process.platform === "win32" && chrome.pid) {
    spawnSync("taskkill", ["/PID", String(chrome.pid), "/T", "/F"], { stdio: "ignore", windowsHide: true });
  } else {
    chrome.kill();
  }
  await delay(350);
  const resolvedProfile = resolve(profilePath);
  if (resolvedProfile.startsWith(resolve(profileRoot))) {
    try { rmSync(resolvedProfile, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }); } catch {}
  }
}
