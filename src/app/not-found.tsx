import Link from "next/link";

export default function NotFound() {
  return <main className="wrap detail-page"><section className="detail-hero"><div className="label">Page not found</div><h1>404<span>.</span></h1><p className="intro">This page is unavailable.</p><div className="actions"><Link href="/" className="btn">Back to portfolio ↗</Link></div></section></main>;
}
