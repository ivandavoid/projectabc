import * as THREE from 'three';

/**
 * Procedural PBR texture generator and high-DPI 3D museum signage/plaque CanvasTexture factory.
 * Generates seamless tileable diffuse + bump/roughness maps so surfaces feel architectural and tactile,
 * plus crisp Vietnamese in-world museum text boards and graceful fallback archival frames.
 */
export class TextureFactory {
  constructor() {
    this.cache = new Map();
    this.maxAnisotropy = 4;
  }

  setAnisotropy(max) {
    this.maxAnisotropy = Math.min(max || 4, 8);
  }

  _wrap(tex, repeatX = 1, repeatY = 1, isColor = true) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = this.maxAnisotropy;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Subtle procedural plaster bump & roughness texture shared by museum walls.
   */
  getWallPlasterMaps(repeatX = 4, repeatY = 2) {
    const key = `plaster_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(size, size);
    const data = img.data;
    // Deterministic pseudo-random plaster grain
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < data.length; i += 4) {
      const n = 195 + Math.floor((rand() - 0.5) * 28);
      data[i] = n;
      data[i + 1] = n;
      data[i + 2] = n;
      data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    // Faint vertical plaster trowel lines
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    for (let x = 0; x < size; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (rand() - 0.5) * 6, size);
      ctx.stroke();
    }

    const bumpMap = this._wrap(new THREE.CanvasTexture(canvas), repeatX, repeatY, false);
    const result = { bumpMap, roughnessMap: bumpMap };
    this.cache.set(key, result);
    return result;
  }

  /**
   * Generate themed floor PBR material (diffuse + bump + roughness) for each exhibition hall.
   */
  getFloorMaterial(style, repeatX = 6, repeatY = 6) {
    const key = `floor_${style}_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    const b = document.createElement('canvas');
    b.width = size;
    b.height = size;
    const bctx = b.getContext('2d');

    let roughness = 0.42;
    let metalness = 0.06;

    if (style === 'marble_grand') {
      // Grand ivory & obsidian geometric marble tiles with antique bronze inlay
      ctx.fillStyle = '#ddd4c4';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#c8c8c8';
      bctx.fillRect(0, 0, size, size);

      // Marble veining
      ctx.strokeStyle = 'rgba(130, 118, 102, 0.18)';
      for (let i = 0; i < 24; i++) {
        ctx.lineWidth = 1 + (i % 3);
        ctx.beginPath();
        ctx.moveTo((i * 47) % size, 0);
        ctx.bezierCurveTo((i * 83) % size, size * 0.35, (i * 29) % size, size * 0.7, (i * 61 + 80) % size, size);
        ctx.stroke();
      }
      // Tile seams + bronze corner diamonds
      ctx.strokeStyle = '#9c8b70';
      ctx.lineWidth = 3;
      bctx.strokeStyle = '#555555';
      bctx.lineWidth = 4;
      for (let i = 0; i <= size; i += 256) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
        bctx.beginPath(); bctx.moveTo(i, 0); bctx.lineTo(i, size); bctx.stroke();
        bctx.beginPath(); bctx.moveTo(0, i); bctx.lineTo(size, i); bctx.stroke();
      }
      // Corner obsidian accents
      ctx.fillStyle = '#2c2521';
      for (const cx of [0, 256, 512]) {
        for (const cy of [0, 256, 512]) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-16, -16, 32, 32);
          ctx.strokeStyle = '#c69c47';
          ctx.lineWidth = 2;
          ctx.strokeRect(-16, -16, 32, 32);
          ctx.restore();
        }
      }
      roughness = 0.28;
      metalness = 0.08;
    } else if (style === 'timber_herringbone') {
      // Warm museum parquet for 1945 August Revolution hall
      ctx.fillStyle = '#5c3c28';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#b0b0b0';
      bctx.fillRect(0, 0, size, size);

      const plankW = 64;
      const plankH = 256;
      const shades = ['#62412c', '#583926', '#6b4730', '#513421', '#66432d'];
      for (let x = 0; x < size; x += plankW) {
        for (let y = 0; y < size; y += plankH) {
          const idx = ((x / plankW) * 3 + (y / plankH)) % shades.length;
          ctx.fillStyle = shades[idx];
          ctx.fillRect(x + 1, y + 1, plankW - 2, plankH - 2);
          // Wood grain lines
          ctx.strokeStyle = 'rgba(30, 16, 8, 0.22)';
          ctx.lineWidth = 1;
          for (let g = 6; g < plankW - 4; g += 8) {
            ctx.beginPath();
            ctx.moveTo(x + g, y);
            ctx.lineTo(x + g + ((g % 3) - 1) * 2, y + plankH);
            ctx.stroke();
          }
          bctx.strokeStyle = '#404040';
          bctx.lineWidth = 2;
          bctx.strokeRect(x, y, plankW, plankH);
        }
      }
      roughness = 0.44;
    } else if (style === 'slate_stone') {
      // Mountain fortress slate for Anti-French Resistance hall
      ctx.fillStyle = '#33312e';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#999999';
      bctx.fillRect(0, 0, size, size);

      const shades = ['#383531', '#2e2c29', '#3d3934', '#312f2c'];
      const step = 128;
      for (let y = 0; y < size; y += step) {
        const off = (y / step) % 2 === 0 ? 0 : 64;
        for (let x = -64; x < size; x += step) {
          ctx.fillStyle = shades[Math.abs((x + y) / 64) % shades.length];
          ctx.fillRect(x + off + 2, y + 2, step - 4, step - 4);
          bctx.strokeStyle = '#383838';
          bctx.lineWidth = 3;
          bctx.strokeRect(x + off + 1, y + 1, step - 2, step - 2);
        }
      }
      // Subtle mineral flecks
      ctx.fillStyle = 'rgba(210,195,175,0.06)';
      for (let i = 0; i < 420; i++) {
        ctx.fillRect((i * 73) % size, (i * 139) % size, 3, 2);
      }
      roughness = 0.68;
    } else if (style === 'basalt_dark') {
      // Honed dark architectural basalt concrete for Anti-US Resistance hall
      ctx.fillStyle = '#242523';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#a8a8a8';
      bctx.fillRect(0, 0, size, size);

      const step = 256;
      for (let x = 0; x < size; x += step) {
        for (let y = 0; y < size; y += step) {
          ctx.fillStyle = (x + y) % 512 === 0 ? '#272926' : '#222421';
          ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
          ctx.strokeStyle = '#3a3833';
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 1, y + 1, step - 2, step - 2);
          bctx.strokeStyle = '#444444';
          bctx.lineWidth = 3;
          bctx.strokeRect(x + 1, y + 1, step - 2, step - 2);
        }
      }
      roughness = 0.45;
    } else if (style === 'granite_memorial') {
      // Solemn blue-grey speckled memorial granite for Post-1975 Defense hall
      ctx.fillStyle = '#2c333c';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#b4b4b4';
      bctx.fillRect(0, 0, size, size);

      for (let i = 0; i < 900; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(200,215,235,0.09)' : 'rgba(12,16,22,0.16)';
        ctx.fillRect((i * 53) % size, (i * 97) % size, 3, 3);
      }
      ctx.strokeStyle = '#1b2128';
      ctx.lineWidth = 3;
      for (let i = 0; i <= size; i += 256) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
      }
      roughness = 0.34;
    } else if (style === 'travertine_modern') {
      // Bright contemporary warm travertine for 1986-Present Doi Moi hall
      ctx.fillStyle = '#e5dfd2';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#cccccc';
      bctx.fillRect(0, 0, size, size);

      ctx.strokeStyle = 'rgba(175, 162, 140, 0.22)';
      for (let y = 0; y < size; y += 9) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(size, y + ((y % 5) - 2));
        ctx.stroke();
      }
      ctx.strokeStyle = '#c5ba9f';
      ctx.lineWidth = 2;
      for (let i = 0; i <= size; i += 256) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
      }
      roughness = 0.3;
    } else if (style === 'forest_clearing') {
      // Natural earthy mountain forest floor with fallen leaves & moss for Tran Hung Dao 1944
      ctx.fillStyle = '#3b3326';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#909090';
      bctx.fillRect(0, 0, size, size);
      let s = 4412;
      const rnd = () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
      for (let i = 0; i < 1600; i++) {
        const rx = rnd() * size;
        const ry = rnd() * size;
        const r = 2 + rnd() * 7;
        const pick = i % 5;
        ctx.fillStyle =
          pick === 0
            ? 'rgba(54, 72, 40, 0.45)'
            : pick === 1
              ? 'rgba(84, 68, 46, 0.42)'
              : pick === 2
                ? 'rgba(98, 76, 44, 0.36)'
                : 'rgba(34, 28, 20, 0.35)';
        ctx.beginPath();
        ctx.ellipse(rx, ry, r, r * 0.55, rnd() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
        bctx.fillStyle = i % 2 === 0 ? '#a8a8a8' : '#6e6e6e';
        bctx.fillRect(rx, ry, 4, 4);
      }
      roughness = 0.92;
      metalness = 0.0;
    } else if (style === 'hanoi_street_1946') {
      // Aged 1946 Hanoi Old Quarter cobblestone & weathered asphalt street surface
      ctx.fillStyle = '#363432';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#929292';
      bctx.fillRect(0, 0, size, size);
      const step = 64;
      for (let y = 0; y < size; y += step) {
        const off = ((y / step) % 2) * 32;
        for (let x = -32; x < size; x += step) {
          const shade = ((x + y) / 32) % 3 === 0 ? '#3d3a37' : ((x + y) / 32) % 3 === 1 ? '#32302d' : '#433f3b';
          ctx.fillStyle = shade;
          ctx.fillRect(x + off + 2, y + 2, step - 4, step - 4);
          bctx.strokeStyle = '#3b3b3b';
          bctx.lineWidth = 3;
          bctx.strokeRect(x + off + 1, y + 1, step - 2, step - 2);
        }
      }
      // Dusty brick rubble flecks & damp sheen variation
      ctx.fillStyle = 'rgba(138, 92, 68, 0.14)';
      for (let i = 0; i < 450; i++) {
        ctx.fillRect((i * 89) % size, (i * 151) % size, 5, 3);
      }
      roughness = 0.78;
      metalness = 0.04;
    } else {
      // Corridor polished dark stone with subtle sheen
      ctx.fillStyle = '#252220';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#b8b8b8';
      bctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = '#3c3630';
      ctx.lineWidth = 2;
      ctx.strokeRect(2, 2, size - 4, size - 4);
      roughness = 0.38;
    }

    const map = this._wrap(new THREE.CanvasTexture(c), repeatX, repeatY, true);
    const bumpMap = this._wrap(new THREE.CanvasTexture(b), repeatX, repeatY, false);

    const mat = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.015,
      roughness,
      metalness,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /**
   * Render a crisp, museum-grade Vietnamese Introduction Wall Panel directly as a CanvasTexture.
   */
  createIntroPanelTexture(zone) {
    const w = 1024;
    const h = 768;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    // Deep obsidian-crimson museum backing
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#181412');
    grad.addColorStop(1, '#100d0c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Double antique bronze border
    ctx.strokeStyle = '#c69c47';
    ctx.lineWidth = 6;
    ctx.strokeRect(22, 22, w - 44, h - 44);
    ctx.strokeStyle = 'rgba(198,156,71,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(34, 34, w - 68, h - 68);

    // Crimson header accent bar
    ctx.fillStyle = '#7a1419';
    ctx.fillRect(58, 60, 12, 118);

    // Era label
    ctx.fillStyle = '#d4af5a';
    ctx.font = '600 26px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(`${zone.roman}  ·  ${zone.period.toUpperCase()}`, 90, 96);

    // Main title
    ctx.fillStyle = '#f6f0e4';
    ctx.font = '700 40px "Playfair Display", Georgia, serif';
    this._drawWrappedText(ctx, zone.title, 90, 148, w - 160, 50);

    // Divider line
    ctx.fillStyle = '#c69c47';
    ctx.fillRect(58, 226, w - 116, 2);

    // Body paragraphs
    ctx.fillStyle = '#e8e0d0';
    ctx.font = '400 28px "Be Vietnam Pro", "Segoe UI", sans-serif';
    let y = 282;
    for (const para of zone.introBody || []) {
      y = this._drawWrappedText(ctx, para, 64, y, w - 128, 42);
      y += 28;
    }

    // Bottom emblem strip
    ctx.fillStyle = 'rgba(198,156,71,0.16)';
    ctx.fillRect(58, h - 98, w - 116, 44);
    ctx.fillStyle = '#d4af5a';
    ctx.font = '500 22px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText('Đến gần hiện vật và nhấn [E] hoặc chạm biểu tượng để xem chi tiết & thuyết minh', 80, h - 69);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    return tex;
  }

  /**
   * Render a crisp 3D Chronological Milestone Board mounted inside each zone.
   */
  createMilestonePanelTexture(zone) {
    const w = 1024;
    const h = 768;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#151210';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#c69c47';
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    // Header
    ctx.fillStyle = '#d4af5a';
    ctx.font = '600 24px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(`BIÊN NIÊN LỊCH SỬ · ${zone.roman}`, 64, 82);

    ctx.fillStyle = '#f6f0e4';
    ctx.font = '700 36px "Playfair Display", Georgia, serif';
    ctx.fillText('Các Mốc Thời Gian Tiêu Biểu', 64, 130);

    ctx.fillStyle = '#7a1419';
    ctx.fillRect(64, 152, 220, 4);

    // Vertical timeline spine
    const spineX = 250;
    ctx.strokeStyle = 'rgba(198,156,71,0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(spineX, 192);
    ctx.lineTo(spineX, h - 70);
    ctx.stroke();

    const items = zone.milestones || [];
    const step = Math.min(82, (h - 240) / Math.max(items.length, 1));
    items.forEach((m, idx) => {
      const cy = 212 + idx * step;
      // Dot
      ctx.fillStyle = '#c69c47';
      ctx.beginPath();
      ctx.arc(spineX, cy - 7, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7a1419';
      ctx.beginPath();
      ctx.arc(spineX, cy - 7, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Date
      ctx.fillStyle = '#e0bc68';
      ctx.font = '700 23px "Be Vietnam Pro", "Segoe UI", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(m.date, spineX - 24, cy);

      // Text
      ctx.textAlign = 'left';
      ctx.fillStyle = '#eee7d9';
      ctx.font = '400 23px "Be Vietnam Pro", "Segoe UI", sans-serif';
      this._drawWrappedText(ctx, m.text, spineX + 26, cy, w - spineX - 88, 30);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    return tex;
  }

  /**
   * Render the monumental title banner for Sảnh chính's focal north wall.
   */
  createMainHallBannerTexture() {
    const w = 1536;
    const h = 640;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#5a0e13');
    grad.addColorStop(0.5, '#741318');
    grad.addColorStop(1, '#4a0b0f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle concentric bronze Dong Son inspired rings in background
    ctx.strokeStyle = 'rgba(212, 175, 90, 0.08)';
    ctx.lineWidth = 3;
    for (let r = 110; r <= 480; r += 55) {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Ornate double border
    ctx.strokeStyle = '#d4af5a';
    ctx.lineWidth = 8;
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.strokeStyle = 'rgba(212,175,90,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, w - 80, h - 80);

    // Five-pointed golden star at top center
    this._drawStar(ctx, w / 2, 118, 5, 42, 17, '#f2c94c');

    // Subtitle
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e8ca78';
    ctx.font = '600 26px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText('BẢO TÀNG LỊCH SỬ ẢO 3D · TRƯNG BÀY CHUYÊN ĐỀ', w / 2, 206);

    // Main title
    ctx.fillStyle = '#fbf7ef';
    ctx.font = '700 46px "Playfair Display", Georgia, serif';
    ctx.fillText('CÁCH MẠNG THÁNG TÁM NĂM 1945,', w / 2, 276);
    ctx.fillText('CHIẾN TRANH GIẢI PHÓNG DÂN TỘC', w / 2, 336);
    ctx.fillText('VÀ CHIẾN TRANH BẢO VỆ TỔ QUỐC', w / 2, 396);

    // Divider
    ctx.fillStyle = '#d4af5a';
    ctx.fillRect(w / 2 - 220, 430, 440, 3);

    // Date range
    ctx.fillStyle = '#f2d88b';
    ctx.font = '600 32px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText('TRONG LỊCH SỬ VIỆT NAM (TỪ THÁNG 8 NĂM 1945 ĐẾN NAY)', w / 2, 488);

    // Directional guide line at bottom
    ctx.fillStyle = '#e7dcc8';
    ctx.font = '500 24px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText('◄  BẮT ĐẦU HÀNH TRÌNH LỊCH SỬ: KHU I (1945)  ·  KHU II  ·  KHU III  ·  KHU IV  ·  KHU V (1986–NAY)', w / 2, 558);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    return tex;
  }

  /**
   * Render Sảnh chính's wall-mounted Museum Floorplan Guide board.
   */
  createDirectoryBoardTexture(zones) {
    const w = 1024;
    const h = 768;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#151210';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c69c47';
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.fillStyle = '#d4af5a';
    ctx.font = '600 24px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText('SƠ ĐỒ & CHỈ DẪN THAM QUAN', 60, 78);

    ctx.fillStyle = '#f6f0e4';
    ctx.font = '700 36px "Playfair Display", Georgia, serif';
    ctx.fillText('5 Khu Trưng Bày Chuyên Đề', 60, 126);

    ctx.fillStyle = '#7a1419';
    ctx.fillRect(60, 146, 260, 4);

    const list = zones.filter((z) => z.id !== 'hall' && !z.isDiorama && z.id !== 'zone4b');
    list.forEach((z, i) => {
      const y = 192 + i * 94;
      ctx.fillStyle = z.theme.mapColor;
      ctx.fillRect(60, y - 22, 14, 68);

      ctx.fillStyle = '#e0bc68';
      ctx.font = '700 23px "Be Vietnam Pro", "Segoe UI", sans-serif';
      ctx.fillText(`${z.roman}  (${z.period})`, 92, y + 2);

      ctx.fillStyle = '#f4eee2';
      ctx.font = '600 25px "Be Vietnam Pro", "Segoe UI", sans-serif';
      ctx.fillText(z.title, 92, y + 35);
    });

    ctx.fillStyle = '#d4af5a';
    ctx.font = '600 20px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText('+ Không gian tái hiện 1:1: Rừng Trần Hưng Đạo (1944), 60 Ngày Đêm Hà Nội (1946), Phòng Campuchia.', 60, h - 42);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    return tex;
  }

  /**
   * Render embossed gold relief texture for the monumental Ho Chi Minh quote in Sảnh chính.
   * Paired with 3D extruded bevel geometry and dedicated gallery spotlights.
   */
  createQuoteMonumentTexture() {
    const w = 2048;
    const h = 420;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#420a0d');
    grad.addColorStop(0.5, '#641015');
    grad.addColorStop(1, '#34070a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle radial spotlight glow behind lettering
    const rad = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.45);
    rad.addColorStop(0, 'rgba(242, 201, 76, 0.22)');
    rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);

    // Engraved double bronze borders
    ctx.strokeStyle = '#e5bd60';
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.strokeStyle = 'rgba(229, 189, 96, 0.48)';
    ctx.lineWidth = 3;
    ctx.strokeRect(34, 34, w - 68, h - 68);

    // Raised 3D gold embossing effect (drop shadow + beveled metallic fill)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const quote = '“KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP TỰ DO”';
    ctx.font = '700 84px "Playfair Display", Georgia, serif';

    // Deep relief extrusion shadow layers
    for (let d = 7; d >= 1; d--) {
      ctx.fillStyle = d > 3 ? '#260708' : '#7b5518';
      ctx.fillText(quote, w / 2 + d, 168 + d);
    }
    const goldGrad = ctx.createLinearGradient(0, 110, 0, 225);
    goldGrad.addColorStop(0, '#fff4cc');
    goldGrad.addColorStop(0.45, '#f2c94c');
    goldGrad.addColorStop(1, '#b8862b');
    ctx.fillStyle = goldGrad;
    ctx.fillText(quote, w / 2, 168);

    // Decorative gold divider under motto
    ctx.fillStyle = '#e5bd60';
    ctx.fillRect(w / 2 - 210, 248, 420, 3);

    // Attribution: — HỒ CHÍ MINH
    const author = '— HỒ CHÍ MINH';
    ctx.font = '700 48px "Be Vietnam Pro", "Segoe UI", sans-serif';
    for (let d = 4; d >= 1; d--) {
      ctx.fillStyle = '#240708';
      ctx.fillText(author, w / 2 + d, 318 + d);
    }
    ctx.fillStyle = '#f8e6b4';
    ctx.fillText(author, w / 2, 318);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    return tex;
  }

  /**
   * Render interactive touchscreen UI texture for the physical 3D Learning Center Kiosks.
   */
  createKioskScreenTexture(kioskCfg) {
    const w = 768;
    const h = 512;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#141922');
    grad.addColorStop(1, '#0d1118');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Crisp gold-crimson UI border
    ctx.strokeStyle = '#e2b656';
    ctx.lineWidth = 8;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    // Header bar
    ctx.fillStyle = '#7a1419';
    ctx.fillRect(26, 26, w - 52, 74);
    ctx.fillStyle = '#f5d47a';
    ctx.font = '700 26px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TRẠM ÔN TẬP & TRẮC NGHIỆM KIẾN THỨC', w / 2, 72);

    // Zone emblem & title
    ctx.fillStyle = '#e5bd60';
    ctx.font = '700 28px "Be Vietnam Pro", sans-serif';
    ctx.fillText(kioskCfg.badge, w / 2, 160);

    ctx.fillStyle = '#f8f2e6';
    ctx.font = '700 36px "Playfair Display", Georgia, serif';
    this._drawWrappedText(ctx, kioskCfg.title, w / 2, 224, w - 110, 44, 2);

    ctx.fillStyle = '#c8bca6';
    ctx.font = '400 22px "Be Vietnam Pro", sans-serif';
    this._drawWrappedText(ctx, kioskCfg.subtitle, w / 2, 326, w - 120, 32, 2);

    // Interactive prompt button visual on screen
    ctx.fillStyle = '#8d1a20';
    ctx.fillRect(w / 2 - 220, h - 98, 440, 56);
    ctx.strokeStyle = '#f2c94c';
    ctx.lineWidth = 3;
    ctx.strokeRect(w / 2 - 220, h - 98, 440, 56);
    ctx.fillStyle = '#fff8e6';
    ctx.font = '700 24px "Be Vietnam Pro", sans-serif';
    ctx.fillText('NHẤN [E] ĐỂ MỞ BÀI TRẮC NGHIỆM', w / 2, h - 62);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    return tex;
  }

  /**
   * Render a crisp archway/corridor lintel directional sign.
   */
  createSignTexture(text, subtext = '') {
    const w = 1024;
    const h = 192;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#141110';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c69c47';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    ctx.fillStyle = '#7a1419';
    ctx.fillRect(16, 16, 18, h - 32);
    ctx.fillRect(w - 34, 16, 18, h - 32);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5eedf';
    ctx.font = '700 36px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(text, w / 2, subtext ? 88 : 110);

    if (subtext) {
      ctx.fillStyle = '#d9b562';
      ctx.font = '500 24px "Be Vietnam Pro", "Segoe UI", sans-serif';
      ctx.fillText(subtext, w / 2, 142);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    return tex;
  }

  /**
   * Render a bronze exhibit caption plaque mounted directly beneath each frame or on each pedestal.
   */
  createPlaqueTexture(exhibit) {
    const w = 768;
    const h = 256;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#191513';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c69c47';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    // Authenticity badge
    const isModel = exhibit.kind === 'model3d';
    ctx.fillStyle = isModel ? '#8c6623' : '#7a1419';
    ctx.fillRect(26, 24, 330, 34);
    ctx.fillStyle = '#faf5ea';
    ctx.font = '600 18px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(exhibit.authenticity.toUpperCase(), 38, 47);

    // Title
    ctx.fillStyle = '#f8f2e6';
    ctx.font = '700 26px "Be Vietnam Pro", "Segoe UI", sans-serif';
    this._drawWrappedText(ctx, exhibit.title, 26, 94, w - 52, 34, 2);

    // Date & Origin
    ctx.fillStyle = '#d4af5a';
    ctx.font = '500 20px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(`Niên đại: ${exhibit.date}`, 26, 186);

    ctx.fillStyle = '#bfb4a2';
    ctx.font = '400 18px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(`[E] Xem tư liệu chi tiết · ${exhibit.license}`, 26, 222);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    return tex;
  }

  /**
   * Graceful archival fallback texture when an image fails to load.
   */
  createFallbackImageTexture(exhibit) {
    const w = 640;
    const h = 480;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#241e1a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c69c47';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#d4af5a';
    ctx.font = '600 22px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText('TƯ LIỆU LƯU TRỮ LỊCH SỬ', w / 2, 160);

    ctx.fillStyle = '#f3ece0';
    ctx.font = '700 26px "Playfair Display", Georgia, serif';
    this._drawWrappedText(ctx, exhibit.title, w / 2, 220, w - 100, 36, 3);

    ctx.fillStyle = '#b5a894';
    ctx.font = '400 18px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText('Không thể tải ảnh — Nhấn [E] để đọc đầy đủ nội dung tư liệu', w / 2, 390);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /**
   * High-contrast archival loading placeholder before zone textures stream in.
   */
  createPlaceholderTexture() {
    if (this.cache.has('loading_placeholder')) return this.cache.get('loading_placeholder');
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#201c19';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(198,156,71,0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(16, 16, 224, 224);
    ctx.fillStyle = '#c69c47';
    ctx.font = '500 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Đang tải tư liệu...', 128, 134);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.cache.set('loading_placeholder', tex);
    return tex;
  }

  _drawStar(ctx, cx, cy, spikes, outerR, innerR, color) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  _drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 12) {
    const words = text.split(' ');
    let line = '';
    let curY = y;
    let count = 0;

    for (let n = 0; n < words.length; n++) {
      const testLine = line ? `${line} ${words[n]}` : words[n];
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && line) {
        count++;
        if (count >= maxLines) {
          ctx.fillText(`${line}...`, x, curY);
          return curY + lineHeight;
        }
        ctx.fillText(line, x, curY);
        line = words[n];
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, curY);
      curY += lineHeight;
    }
    return curY;
  }
}
