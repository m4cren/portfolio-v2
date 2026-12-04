// Portfolio images are served from public/images/.
export const assets = {
  "compartment-pcb": {
    "src": "/images/compartment-pcb.png",
    "replacement": "/images/compartment-pcb.png",
    "width": 1112,
    "height": 851,
    "title": "Compartment controller PCB"
  },
  "mechanical-cad": {
    "src": "/images/mechanical-cad.png",
    "replacement": "/images/mechanical-cad.png",
    "width": 1017,
    "height": 920,
    "title": "Mechanical CAD model"
  },
  "software-code": {
    "src": "/images/software-code.png",
    "replacement": "/images/software-code.png",
    "width": 1493,
    "height": 1023,
    "title": "Python backend source code"
  },
  "sauli-cabinet": {
    "src": "/images/sauli-cabinet.png",
    "replacement": "/images/sauli-cabinet.png",
    "width": 1448,
    "height": 1086,
    "title": "SAULI cabinet render"
  },
  "mechanical-assembly": {
    "src": "/images/mechanical-assembly.png",
    "replacement": "/images/mechanical-assembly.png",
    "width": 1417,
    "height": 1077,
    "title": "Mechanical and electronics assembly"
  },
  "main-pcb": {
    "src": "/images/main-pcb.png",
    "replacement": "/images/main-pcb.png",
    "width": 806,
    "height": 597,
    "title": "Main control board PCB"
  }
} as const;

export type AssetKey = keyof typeof assets;
