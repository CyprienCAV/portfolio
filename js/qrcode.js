/**
 * ============================================================================
 * GÉNÉRATEUR QR CODE SVG 100 % LOCAL (Zéro dépendance externe)
 * ============================================================================
 * Implémentation conforme ISO/IEC 18004 (Byte Mode, Correction d'erreur M,
 * Versions 1 à 6) permettant de générer un QR Code vectoriel parfaitement
 * scannable par tous les smartphones sans aucun appel API tiers.
 */

// Galois Field GF(256) with primitive polynomial 0x11d
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(data.length + ecCount);
  res.set(data);
  for (let i = 0; i < data.length; i += 1) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 1; j < gen.length; j += 1) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

// Level M specifications for Versions 1 to 6:
// [version, size, totalDataCodewords, ecPerBlock, blocks, alignmentCenters]
const VERSION_SPECS_M = [
  { v: 1, size: 21, dataBytes: 16, ecPerBlock: 10, blocks: 1, align: [] },
  { v: 2, size: 25, dataBytes: 28, ecPerBlock: 16, blocks: 1, align: [6, 18] },
  { v: 3, size: 29, dataBytes: 44, ecPerBlock: 26, blocks: 1, align: [6, 22] },
  { v: 4, size: 33, dataBytes: 64, ecPerBlock: 18, blocks: 2, align: [6, 26] },
  { v: 5, size: 37, dataBytes: 86, ecPerBlock: 24, blocks: 2, align: [6, 30] },
  { v: 6, size: 41, dataBytes: 108, ecPerBlock: 16, blocks: 4, align: [6, 34] },
];

// Format info bits for Error Correction Level M (00) and Mask 0..7 (pre-masked with 0x5412)
const FORMAT_INFO_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];

function buildCodewords(text) {
  const utf8 = new TextEncoder().encode(text);
  // Byte mode overhead: 4 bits mode (0100) + 8 bits length + 4 bits terminator
  const spec = VERSION_SPECS_M.find((s) => utf8.length + 2 <= s.dataBytes);
  if (!spec) throw new Error('Text too long for QR V1–V6');

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i -= 1) bits.push((val >>> i) & 1);
  };

  // Mode indicator 0100 (Byte), byte count (8 bits for V1-V9)
  pushBits(0b0100, 4);
  pushBits(utf8.length, 8);
  for (const byte of utf8) pushBits(byte, 8);

  // Terminator up to 4 zero bits
  const maxDataBits = spec.dataBytes * 8;
  for (let i = 0; i < 4 && bits.length < maxDataBits; i += 1) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const data = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j += 1) b = (b << 1) | bits[i + j];
    data.push(b);
  }

  // Pad bytes 0xEC, 0x11
  let padIdx = 0;
  while (data.length < spec.dataBytes) {
    data.push(padIdx % 2 === 0 ? 0xec : 0x11);
    padIdx += 1;
  }

  // Split into blocks & interleave data + Reed-Solomon EC codewords
  const blockSize = spec.dataBytes / spec.blocks;
  const dataBlocks = [];
  const ecBlocks = [];
  for (let b = 0; b < spec.blocks; b += 1) {
    const slice = Uint8Array.from(data.slice(b * blockSize, (b + 1) * blockSize));
    dataBlocks.push(slice);
    ecBlocks.push(rsEncode(slice, spec.ecPerBlock));
  }

  const finalBytes = [];
  for (let i = 0; i < blockSize; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) finalBytes.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < spec.ecPerBlock; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) finalBytes.push(ecBlocks[b][i]);
  }

  return { spec, codewords: finalBytes };
}

function createMatrix(spec) {
  const n = spec.size;
  const modules = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
  const isFunc = Array.from({ length: n }, () => new Uint8Array(n));

  const setFunc = (r, c, dark) => {
    if (r < 0 || c < 0 || r >= n || c >= n) return;
    modules[r][c] = dark ? 1 : 0;
    isFunc[r][c] = 1;
  };

  // Finder patterns + separators
  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r < 0 || c < 0 || r >= n || c >= n) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const border = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFunc(r, c, inOuter && (border || inner));
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);

  // Timing patterns
  for (let i = 8; i < n - 8; i += 1) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Alignment patterns
  const centers = spec.align;
  for (const r of centers) {
    for (const c of centers) {
      if ((r === 6 && c === 6) || (r === 6 && c === n - 7) || (r === n - 7 && c === 6)) continue;
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(r + dr, c + dc, dist !== 1);
        }
      }
    }
  }

  // Reserve format info zones + dark module
  for (let i = 0; i <= 8; i += 1) {
    if (i !== 6) {
      setFunc(8, i, false);
      setFunc(i, 8, false);
    }
  }
  for (let i = n - 8; i < n; i += 1) {
    setFunc(8, i, false);
    setFunc(i, 8, false);
  }
  setFunc(n - 8, 8, true);

  return { modules, isFunc };
}

function placeData(modules, isFunc, codewords) {
  const n = modules.length;
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let upward = true;

  for (let col = n - 1; col >= 1; col -= 2) {
    if (col === 6) col -= 1; // skip vertical timing column
    for (let i = 0; i < n; i += 1) {
      const row = upward ? n - 1 - i : i;
      for (let offset = 0; offset < 2; offset += 1) {
        const c = col - offset;
        if (isFunc[row][c]) continue;
        let bit = 0;
        if (bitIdx < totalBits) {
          bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
          bitIdx += 1;
        }
        modules[row][c] = bit;
      }
    }
    upward = !upward;
  }
}

function applyMaskAndFormat(baseModules, isFunc, maskId) {
  const n = baseModules.length;
  const m = baseModules.map((row) => Int8Array.from(row));

  const maskFn = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ][maskId];

  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (!isFunc[r][c] && maskFn(r, c)) {
        m[r][c] ^= 1;
      }
    }
  }

  // Write format info bits (MSB bit 14 -> LSB bit 0)
  const fmt = FORMAT_INFO_M[maskId];
  const bitAt = (i) => (fmt >>> i) & 1;

  // Around top-left
  const coords1 = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];
  for (let i = 0; i < 15; i += 1) {
    const [r, c] = coords1[i];
    m[r][c] = bitAt(14 - i);
  }

  // Bottom-left + top-right
  for (let i = 0; i < 7; i += 1) m[n - 1 - i][8] = bitAt(14 - i);
  for (let i = 0; i < 8; i += 1) m[8][n - 8 + i] = bitAt(7 - i);

  return m;
}

function penaltyScore(m) {
  const n = m.length;
  let score = 0;
  // Rule 1: runs of 5+ same color in rows/cols
  for (let r = 0; r < n; r += 1) {
    let run = 1;
    for (let c = 1; c < n; c += 1) {
      if (m[r][c] === m[r][c - 1]) {
        run += 1;
        if (run === 5) score += 3;
        else if (run > 5) score += 1;
      } else {
        run = 1;
      }
    }
  }
  for (let c = 0; c < n; c += 1) {
    let run = 1;
    for (let r = 1; r < n; r += 1) {
      if (m[r][c] === m[r - 1][c]) {
        run += 1;
        if (run === 5) score += 3;
        else if (run > 5) score += 1;
      } else {
        run = 1;
      }
    }
  }
  // Rule 2: 2x2 blocks
  for (let r = 0; r < n - 1; r += 1) {
    for (let c = 0; c < n - 1; c += 1) {
      const v = m[r][c];
      if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) score += 3;
    }
  }
  return score;
}

export function generateQrMatrix(text) {
  const { spec, codewords } = buildCodewords(text);
  const { modules, isFunc } = createMatrix(spec);
  placeData(modules, isFunc, codewords);

  let best = null;
  let bestScore = Infinity;
  for (let mask = 0; mask < 8; mask += 1) {
    const candidate = applyMaskAndFormat(modules, isFunc, mask);
    const sc = penaltyScore(candidate);
    if (sc < bestScore) {
      bestScore = sc;
      best = candidate;
    }
  }
  return best;
}

/**
 * Retourne un SVG haute netteté avec zone de calme (4 modules) scannable sur tout écran.
 */
export function renderQrSvg(text, { fg = '#09090b', bg = '#ffffff', size = 224 } = {}) {
  const matrix = generateQrMatrix(text);
  const n = matrix.length;
  const quiet = 4;
  const dim = n + quiet * 2;

  let path = '';
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (matrix[r][c] === 1) {
        path += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${size}" height="${size}" role="img" aria-label="QR Code ${text}" shape-rendering="crispEdges">
    <rect width="${dim}" height="${dim}" rx="1.6" fill="${bg}"/>
    <path d="${path}" fill="${fg}"/>
  </svg>`;
}
