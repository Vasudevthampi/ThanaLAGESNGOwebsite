import fs from 'fs';
import zlib from 'zlib';

function crc32(buf) {
  let table = [];
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c;
  }
  let c = 0 ^ (-1);
  for (let i = 0; i < buf.length; i++) {
    c = (c >>> 8) ^ table[(c ^ buf[i]) & 0xff];
  }
  return (c ^ (-1)) >>> 0;
}

function createChunk(type, data) {
  const len = data.length;
  const chunk = Buffer.alloc(12 + len);
  chunk.writeUInt32BE(len, 0);
  chunk.write(type, 4, 4, 'ascii');
  data.copy(chunk, 8);
  const typeAndData = chunk.slice(4, 8 + len);
  const crc = crc32(typeAndData);
  chunk.writeUInt32BE(crc, 8 + len);
  return chunk;
}

function encodePNG(width, height, rgbaBuffer) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData.writeUInt8(8, 8); // 8-bit
  ihdrData.writeUInt8(6, 9); // RGBA
  ihdrData.writeUInt8(0, 10);
  ihdrData.writeUInt8(0, 11);
  ihdrData.writeUInt8(0, 12);
  const ihdrChunk = createChunk('IHDR', ihdrData);

  // Scanlines with filter 0 (none)
  const scanlineLength = 1 + width * 4;
  const uncompressed = Buffer.alloc(height * scanlineLength);
  for (let y = 0; y < height; y++) {
    const rowOffset = y * scanlineLength;
    uncompressed[rowOffset] = 0; // Filter 0
    rgbaBuffer.copy(uncompressed, rowOffset + 1, y * width * 4, (y + 1) * width * 4);
  }

  const compressed = zlib.deflateSync(uncompressed);
  const idatChunk = createChunk('IDAT', compressed);
  const iendChunk = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function unfilterPNG(buffer) {
  let offset = 8;
  const chunks = [];
  let width = 0, height = 0;
  while (offset < buffer.length) {
    const len = buffer.readUInt32BE(offset);
    const type = buffer.slice(offset + 4, offset + 8).toString('ascii');
    const data = buffer.slice(offset + 8, offset + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
    } else if (type === 'IDAT') chunks.push(data);
    offset += 12 + len;
  }
  const decompressed = zlib.inflateSync(Buffer.concat(chunks));
  const bpp = 4;
  const raw = Buffer.alloc(width * height * 4);
  const scanlineLen = 1 + width * bpp;

  for (let y = 0; y < height; y++) {
    const filter = decompressed[y * scanlineLen];
    const lineStart = y * scanlineLen + 1;
    const priorLineStart = (y - 1) * width * 4;
    const currentLineStart = y * width * 4;

    for (let x = 0; x < width * bpp; x++) {
      const filt = decompressed[lineStart + x];
      const a = x >= bpp ? raw[currentLineStart + x - bpp] : 0;
      const b = y > 0 ? raw[priorLineStart + x] : 0;
      const c = (x >= bpp && y > 0) ? raw[priorLineStart + x - bpp] : 0;

      let val = filt;
      if (filter === 0) val = filt;
      else if (filter === 1) val = (filt + a) & 0xff;
      else if (filter === 2) val = (filt + b) & 0xff;
      else if (filter === 3) val = (filt + Math.floor((a + b) / 2)) & 0xff;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        const pr = (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
        val = (filt + pr) & 0xff;
      }
      raw[currentLineStart + x] = val;
    }
  }
  return { width, height, raw };
}

// Read the uploaded image
const srcBuf = fs.readFileSync('public/assets/aistudio/image_3ed8ae5e.png');
const { width, height, raw } = unfilterPNG(srcBuf);

// Crop 1: The Clean Logo (Tree + "Thanal" + tagline)
// From inspection: x: 26 to 215, y: 38 to 118
function crop(x1, y1, x2, y2, makeWhiteTransparent = true) {
  const cropW = x2 - x1;
  const cropH = y2 - y1;
  const cropRaw = Buffer.alloc(cropW * cropH * 4);

  for (let cy = 0; cy < cropH; cy++) {
    for (let cx = 0; cx < cropW; cx++) {
      const srcIdx = ((y1 + cy) * width + (x1 + cx)) * 4;
      const dstIdx = (cy * cropW + cx) * 4;

      const r = raw[srcIdx];
      const g = raw[srcIdx + 1];
      const b = raw[srcIdx + 2];
      let a = raw[srcIdx + 3];

      if (makeWhiteTransparent) {
        // Soft transparency on white/near-white background
        const brightness = (r + g + b) / 3;
        if (brightness > 248) {
          a = 0;
        } else if (brightness > 235) {
          const t = (brightness - 235) / 13;
          a = Math.round(a * (1 - t));
        }
      }

      cropRaw[dstIdx] = r;
      cropRaw[dstIdx + 1] = g;
      cropRaw[dstIdx + 2] = b;
      cropRaw[dstIdx + 3] = a;
    }
  }

  return encodePNG(cropW, cropH, cropRaw);
}

// 1. Logo without white background
const logoPng = crop(28, 38, 214, 118, true);
fs.writeFileSync('public/assets/aistudio/thanal_logo_transparent.png', logoPng);

// 2. Logo with crisp white background
const logoWhitePng = crop(28, 38, 214, 118, false);
fs.writeFileSync('public/assets/aistudio/thanal_logo.png', logoWhitePng);

// 3. Tree icon only (x: 28 to 96, y: 38 to 110)
const treeIconPng = crop(28, 38, 98, 112, true);
fs.writeFileSync('public/assets/aistudio/thanal_tree_symbol.png', treeIconPng);

// 4. Clean Letterhead Banner (crop off dark screenshot outer frame, keeping white card)
// Card bounds: x: 12 to 657, y: 30 to 168
const letterheadPng = crop(12, 30, 657, 168, false);
fs.writeFileSync('public/assets/aistudio/thanal_official_letterhead.png', letterheadPng);

console.log('Successfully generated:');
console.log('1. thanal_logo_transparent.png');
console.log('2. thanal_logo.png');
console.log('3. thanal_tree_symbol.png');
console.log('4. thanal_official_letterhead.png');
