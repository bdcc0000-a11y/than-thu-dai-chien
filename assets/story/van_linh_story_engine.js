// Vạn Linh Giới — Story, 36-NPC Dialogue, Companion Combat & Enemy Boss Engine
(function (global) {
  'use strict';

  const NPC_IMG_CACHE = {};
  function getNpcImg(npc) {
    const src = `assets/tamers/${npc.skin || 'moc'}_s${npc.skinStage || 2}.webp`;
    if (!NPC_IMG_CACHE[src]) {
      const im = new Image();
      im.src = src;
      NPC_IMG_CACHE[src] = im;
    }
    return NPC_IMG_CACHE[src];
  }

  // Pet mượn: dùng 5 phút từ lúc mượn, hết giờ tự về; hồi 1 giờ mới mượn lại.
  const BORROW_MS = 5 * 60 * 1000;
  const BORROW_CD_MS = 60 * 60 * 1000;
  function fmtClock(ms) {
    const t = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), sec = t % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(sec).padStart(2, '0');
  }
  function borrowStatus(now) {
    const st = ensureStoryState();
    const t = now || Date.now();
    if (!st) return { state: 'none', leftMs: 0, clock: '0:00' };
    if (st.borrowed) {
      const left = Math.max(0, (st.borrowed.expiresAt || t) - t);
      return { state: 'active', npcId: st.borrowed.npcId, leftMs: left, clock: fmtClock(left) };
    }
    const cd = Math.max(0, (st.borrowCooldownUntil || 0) - t);
    if (cd > 0) return { state: 'cooldown', leftMs: cd, clock: fmtClock(cd) };
    return { state: 'ready', leftMs: 0, clock: '0:00' };
  }

  function ensureStoryState() {
    if (!global.S) return null;
    if (!global.S.story) {
      global.S.story = {
        chapter: 1, dongTam: 50, recruited: [], activeAllies: [], borrowed: null, borrowCooldownUntil: 0,
        defeated: [], talked: [], choices: {}, completedChapters: [], ending: null,
      };
    }
    const st = global.S.story;
    st.chapter = Math.max(1, Math.min(12, st.chapter || 1));
    if (!Array.isArray(st.recruited)) st.recruited = [];
    if (!Array.isArray(st.activeAllies)) st.activeAllies = [];
    if (!Array.isArray(st.defeated)) st.defeated = [];
    if (!Array.isArray(st.relics)) st.relics = [];
    (st.completedChapters || []).forEach((c) => { if (!st.relics.includes(c)) st.relics.push(c); });
    if (!Array.isArray(st.talked)) st.talked = [];
    if (!st.choices) st.choices = {};
    if (!Array.isArray(st.completedChapters)) {
      // Save cũ: các chương trước chương hiện tại coi như đã qua, không khóa ngược.
      st.completedChapters = [];
      for (let c = 1; c < st.chapter; c++) st.completedChapters.push(c);
    }
    if (!st.borrowCooldownUntil) st.borrowCooldownUntil = 0;
    // Di trú save cũ: đồng hành vĩnh viễn -> pet mượn của đúng đoạn hiện tại (nếu còn hợp lệ).
    if (st.borrowed === undefined) st.borrowed = null;
    // Save cũ đang mượn dở: cấp đủ 5 phút từ lúc vào bản mới, không phạt ngược.
    if (st.borrowed && !st.borrowed.expiresAt) st.borrowed.expiresAt = Date.now() + BORROW_MS;
    if (!st.borrowed && st.activeAllies.length) {
      const keepId = st.activeAllies.find((id) => isSupportSegment(getNpcById(id), st.chapter));
      if (keepId) {
        st.borrowed = { npcId: keepId, chapter: st.chapter, region: segmentRegion(getNpcById(keepId), st.chapter), expiresAt: Date.now() + BORROW_MS };
      }
      const gone = st.activeAllies.filter((id) => id !== keepId);
      if (gone.length && !st.pendingFarewell) {
        const npc = getNpcById(gone[0]);
        if (npc) st.pendingFarewell = { npcId: npc.id, chapter: st.chapter, line: farewellLine(npc, st.chapter) };
      }
      st.activeAllies = [];
    }
    if (st.borrowed && !isSupportSegment(getNpcById(st.borrowed.npcId), st.chapter)) {
      const npc = getNpcById(st.borrowed.npcId);
      if (npc && !st.pendingFarewell) {
        st.pendingFarewell = { npcId: npc.id, chapter: st.borrowed.chapter, line: farewellLine(npc, st.borrowed.chapter) };
      }
      st.borrowed = null;
    }
    st.activeAllies = st.borrowed ? [st.borrowed.npcId] : [];
    return st;
  }

  function getStoryData() {
    return global.VAN_LINH_STORY || { chapters: [], npcs: [], endings: [], pet_lore_hooks: [] };
  }

  function getNpcById(id) {
    return getStoryData().npcs.find((n) => n.id === id) || null;
  }

  // NPC chỉ cho mượn Linh Thú trong đúng đoạn cốt truyện liên quan tới họ.
  // Hết chương/đoạn đó pet mượn tự trở về với NPC, không đi suốt hành trình.
  const SUPPORT_WINDOWS = {
    npc_01_xich_diem: [1, 9, 12],
    npc_02_lam_tich: [2, 10, 12],
    npc_03_thanh_diep: [3, 11, 12],
    npc_04_tu_dien: [4, 12],
    npc_06_kim_ly: [7, 12],
    npc_07_thiet_cuong: [1, 5, 9],
    npc_08_ba_muc_thao: [1, 3],
    npc_09_hai_yen: [2, 10],
    npc_10_huyen_minh: [2, 10],
    npc_11_moc_lan: [3, 11],
    npc_12_loi_hai: [4, 10],
    npc_13_sa_phi: [5],
    npc_14_mac_van: [5, 6, 8],
    npc_15_luc_truc: [6],
    npc_16_nguyet_anh: [8, 12],
    npc_17_viem_lao: [9, 12],
    npc_18_co_khi_su: [9, 10, 11, 12],
  };
  // Boss phải phá Ấn để qua từng chương (đánh lại không nhảy chương).
  const CHAPTER_BOSS = {
    1: 'npc_31_loi_hoang_ho', 2: 'npc_21_viem_khoc', 3: 'npc_22_xich_nha',
    4: 'npc_28_thien_loi_gia', 5: 'npc_24_thiet_cot', 6: 'npc_32_ngoc_ngac_vuong',
    7: 'npc_25_huyen_ta', 8: 'npc_29_vong_ky', 9: 'npc_25_huyen_ta',
    10: 'npc_26_hac_trieu', 11: 'npc_22_xich_nha', 12: 'npc_19_vo_hon_de',
  };
  // Nhân vật chủ lực chỉ lộ diện ở đoạn của mình, không đứng ở mọi chương.
  const APPEARANCE = {
    npc_01_xich_diem: [1, 9, 12], npc_02_lam_tich: [2, 10, 12],
    npc_03_thanh_diep: [3, 11, 12], npc_04_tu_dien: [4, 12],
    npc_06_kim_ly: [7, 12],
  };
  function appearanceChapters(npc) {
    return (npc && (APPEARANCE[npc.id] || npc.chapters)) || [];
  }
  const CHOICE_CHAPTER = { savedForestCh3: 3, forgaveXichNha: 11, finalChoice: 12 };
  // Cấp khuyến nghị từng chương — Boss chương = khuyến nghị +1, đội đúng tiến trình
  // không cần pet mượn vẫn thắng được; pet mượn chỉ là hỗ trợ.
  const CHAPTER_REC = [5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35, 38];
  // Bảo vật chương: thắng Boss nhận Ấn chương, đủ Ấn mới qua màn/chương kế.
  const CHAPTER_RELICS = [
    { icon: '⚡', name: 'Lôi Ấn Đền Sấm' }, { icon: '💧', name: 'Ấn Thác Trời' },
    { icon: '🌸', name: 'Ấn Anh Đào Lụa' }, { icon: '🔦', name: 'Ấn Hải Đăng Bão' },
    { icon: '🏜️', name: 'Ấn Kim Tự Tháp Bão Cát' }, { icon: '🌿', name: 'Ấn Đền Cổ Rêu Ngọc' },
    { icon: '🐉', name: 'Ấn Thác Hóa Rồng' }, { icon: '🌙', name: 'Ấn Đỉnh Trăng Khuyết' },
    { icon: '🔥', name: 'Ấn Long Vực Hỏa' }, { icon: '🌊', name: 'Ấn Long Vực Thủy' },
    { icon: '🌳', name: 'Ấn Long Vực Mộc' }, { icon: '🌑', name: 'Ấn Hư Không Chi Đỉnh' },
  ];
  function chapterRelic(ch) { return CHAPTER_RELICS[Math.max(1, Math.min(12, ch || 1)) - 1]; }
  // Sào huyệt Boss chương: nơi bí hiểm xa Kinh Thành (di tích/thánh vực ở
  // rìa bản đồ 400x400), người chơi tự lần theo manh mối — không nút đi auto.
  const CHAPTER_LAIR = {
    1:  { tx: 352, ty: 52,  place: 'Đền Sấm Cổ', dir: 'đông bắc', clue: 'Đi về phía đông bắc xa Kinh Thành, nơi sấm tím giăng trên đỉnh đền cổ. Pet Lôi mạnh canh đường, càng gần đền trời càng nổi giông.' },
    2:  { tx: 338, ty: 188, place: 'Đảo Bay Thác Trời', dir: 'phía đông', clue: 'Lần về phía đông tới vùng thác đổ xuống từ đảo bay. Nghe tiếng nước gầm và thấy bọt trắng giữa trời là sắp tới sào huyệt.' },
    3:  { tx: 62,  ty: 188, place: 'Rừng Anh Đào Lụa', dir: 'phía tây', clue: 'Vào sâu rừng phía tây, nơi cánh anh đào bay ngược gió. Lối mòn biến mất dưới tán lụa hồng — cứ theo mùi hoa cháy.' },
    4:  { tx: 200, ty: 63,  place: 'Hải Đăng Bão', dir: 'cực bắc', clue: 'Đi thẳng lên cực bắc, tìm ngọn hải đăng chớp tắt trong bão. Ánh đèn quét tới đâu, pet canh giữ lẩn khuất tới đó.' },
    5:  { tx: 352, ty: 352, place: 'Kim Tự Tháp Bão Cát', dir: 'đông nam tận cùng', clue: 'Xuôi xuống góc đông nam tận cùng giữa bão cát, bóng kim tự tháp chỉ hiện khi gió lặng. Pet Nham canh quanh chân tháp rất dữ.' },
    6:  { tx: 200, ty: 63,  place: 'Đền Cổ Rêu Ngọc', dir: 'cực bắc', clue: 'Lên cực bắc tìm đền cổ phủ rêu ngọc giữa rừng già. Tượng đá không đầu xếp thành vòng là dấu hiệu đã gần.' },
    7:  { tx: 352, ty: 352, place: 'Thác Hóa Rồng', dir: 'đông nam', clue: 'Tới góc đông nam tận cùng, nơi thác đổ ngược lên trời. Cá chép vàng nhảy ngược dòng chỉ đường cho kẻ kiên nhẫn.' },
    8:  { tx: 188, ty: 338, place: 'Đỉnh Trăng Khuyết', dir: 'cực nam', clue: 'Xuống cực nam, leo tới đỉnh núi luôn khuyết một góc trăng. Bóng tối ở đó nuốt cả tiếng bước chân.' },
    9:  { tx: 338, ty: 212, place: 'Long Vực Hỏa', dir: 'phía đông', clue: 'Đi về phía đông tới vực dung nham đỏ rực. Hơi nóng phả ngược gió và tro bay thành hình rồng là đã gần Long Vực.' },
    10: { tx: 352, ty: 52,  place: 'Long Vực Thủy', dir: 'đông bắc', clue: 'Tới góc đông bắc tận cùng, nơi xoáy nước khổng lồ nuốt cả ánh sáng. Sóng ở đó đánh ngược chiều gió.' },
    11: { tx: 52,  ty: 352, place: 'Long Vực Mộc', dir: 'tây nam', clue: 'Tới góc tây nam tận cùng, nơi rễ cây cổ thụ đan thành cổng. Hoa nở giữa đêm và hương thơm dẫn lối vào Long Vực.' },
    12: { tx: 352, ty: 352, place: 'Hư Không Chi Đỉnh', dir: 'đông nam tận cùng', clue: 'Góc đông nam tận cùng của đại lục — nơi bầu trời nứt ra, sao rơi ngược lên. Không còn đường mòn, chỉ còn ý chí.' },
  };
  function bossLair(ch) { return CHAPTER_LAIR[Math.max(1, Math.min(12, ch || 1))]; }
  function chapterRec(ch) { return CHAPTER_REC[Math.max(1, Math.min(12, ch || 1)) - 1]; }
  function bossLevelFor(npc) {
    const st = ensureStoryState();
    const ch = st ? st.chapter : 1;
    const avgLv = Math.max(3, Math.round((global.S.team || []).reduce((a, id) => a + (global.owned ? global.owned(id).lv : 5), 0) / Math.max(1, (global.S.team || []).length)));
    // Boss neo theo chương; đội luyện vượt cấp thì Boss nhích theo nhưng không vượt đội +1
    // để grind vẫn có ý nghĩa, không còn tường phụ thuộc pet mượn.
    return Math.max(chapterRec(ch) + 1, Math.min(avgLv + 1, chapterRec(ch) + 4));
  }
  const FAREWELLS = {
    npc_01_xich_diem: 'Đoạn này xong rồi. Viêm Nham Thần Vương về với ta — khi Long Vực Hỏa gọi tên, ta sẽ lại đứng cạnh ngươi!',
    npc_02_lam_tich: 'Sóng đoạn này đã lặng. Hải Thần Thủy Long trở về biển của nó, hẹn gặp ngươi khi sóng thần ập tới.',
    npc_03_thanh_diep: 'Rừng đoạn này đã yên. Thánh Ngọc Bích Long về giữ rừng cùng ta, đừng quên tiếng khóc của anh đào.',
    npc_04_tu_dien: 'Hết đoạn của ta rồi. Hư Không Thiên Long Mã theo ta, lưng ngươi tạm tự giữ lấy nhé!',
    npc_06_kim_ly: 'Dòng thác đoạn này đã qua. Ta về với sông của mình — khi Hư Không mở cửa, hãy gọi tên ta.',
  };

  function chapterData(ch) {
    return getStoryData().chapters.find((c) => c.ch === ch) || null;
  }
  function supportChapters(npc) {
    return (npc && SUPPORT_WINDOWS[npc.id]) || [];
  }
  function isSupportSegment(npc, ch) {
    const cur = ch || (global.S && global.S.story && global.S.story.chapter) || 1;
    return !!npc && supportChapters(npc).includes(cur);
  }
  function segmentRegion(npc, ch) {
    const c = chapterData(ch);
    return c ? c.region : (npc && npc.region);
  }
  function borrowedNpc(st) {
    return st && st.borrowed ? getNpcById(st.borrowed.npcId) : null;
  }
  function farewellLine(npc, ch) {
    return FAREWELLS[npc.id] || `Đoạn Chương ${ch} của ta tới đây thôi. ${npc.partner} trở về bên ta — khi cốt truyện lại gọi, ta sẽ hỗ trợ tiếp!`;
  }
  // Trả pet mượn khi hết đoạn. Trả về câu chia tay (hoặc null nếu không có pet mượn).
  function expireBorrowed(reason, regionId) {
    const st = ensureStoryState();
    if (!st || !st.borrowed) return null;
    const b = st.borrowed;
    const npc = getNpcById(b.npcId);
    const timedOut = b.expiresAt && Date.now() >= b.expiresAt;
    const valid = npc && b.chapter === st.chapter && isSupportSegment(npc, b.chapter)
      && (!regionId || b.region === regionId) && !timedOut;
    if (valid && reason !== 'manual' && reason !== 'replace' && reason !== 'timer') return null;
    st.borrowed = null;
    // Mọi lần pet về (hết 5 phút/trả tay/hết đoạn/qua chương) đều hồi 1 giờ.
    st.borrowCooldownUntil = Date.now() + BORROW_CD_MS;
    st.activeAllies = [];
    if (global.EX) { global.EX.allies = []; global.EX.storyBuffs = { atkMul: 1, defMul: 1, spdMul: 1, regen: 0 }; }
    if (!npc) return null;
    const line = (reason === 'timer' || timedOut)
      ? `Hết 5 phút rồi, ${npc.partner} phải về với ${npc.name}. Hồi 1 giờ mới mượn lại được nhé!`
      : farewellLine(npc, b.chapter);
    st.pendingFarewell = { npcId: npc.id, chapter: b.chapter, line };
    if (global.save) global.save();
    return line;
  }

  // Đồng hồ pet mượn chạy cả khi ở menu/thoại: hết 5 phút tự về + báo rõ,
  // đồng hồ đếm ngược trong thoại/sổ truyện tự cập nhật mỗi giây.
  function tickBorrow() {
    const st = global.S && global.S.story;
    if (!st) return;
    if (st.borrowed && st.borrowed.expiresAt && Date.now() >= st.borrowed.expiresAt) {
      const line = expireBorrowed('timer');
      if (line) {
        if (global.toast) global.toast('⏰ ' + line);
        if (global.EX) { global.EX.banner = '⏰ ' + line; global.EX.bannerT = 4.5; }
      }
    }
    if (typeof document !== 'undefined') {
      const bs = borrowStatus();
      document.querySelectorAll('.borrowClock').forEach((el) => { el.textContent = bs.clock; });
    }
  }
  if (typeof setInterval !== 'undefined') setInterval(tickBorrow, 1000);

  // NPC chỉ xuất hiện đúng chương/vùng của họ: đoạn hiện tại ở vùng của chương,
  // đã gặp rồi thì ở vùng nhà để nói chuyện/gợi ý, chưa tới chương thì không lộ diện.
  function initRegionStory(EX, regionId) {
    const st = ensureStoryState();
    const data = getStoryData();
    const T = global.EX_TILE || 64;
    EX.npcs = [];
    EX.allies = [];
    EX.storyBuffs = { atkMul: 1, defMul: 1, spdMul: 1, regen: 0 };
    const farewell = expireBorrowed('region', regionId);
    if (farewell) { EX.banner = '👋 ' + farewell; EX.bannerT = 4; }

    const cur = chapterData(st.chapter);
    data.npcs.forEach((n) => {
      const chapters = appearanceChapters(n);
      const introduced = chapters.length && Math.min(...chapters) <= st.chapter;
      if (!introduced) return; // chưa tới đoạn của NPC này
      const inCurrentChapter = chapters.includes(st.chapter) && cur && cur.region === regionId;
      // NPC của đúng chương này mới xuất hiện (Boss, người cho mượn pet, NPC
      // lựa chọn, nhân vật phụ của đoạn) — hết NPC đứng đông vô dụng, cũng hết
      // NPC truyện không bao giờ gặp được. Chương cuối cả dàn đồng minh tụ hội.
      const bossDone = CHAPTER_BOSS[st.chapter] === n.id
        && (st.completedChapters.includes(st.chapter) || st.pendingReport === st.chapter);
      if (bossDone) return; // Boss chương đã phá Ấn: biến mất, không đánh lại vòng vòng
      if (!inCurrentChapter) return;
      let tx = n.pos[0], ty = n.pos[1];
      // NPC hỗ trợ Chương 1 quanh Kinh Thành để người chơi gặp ngay;
      // riêng Boss chương KHÔNG ở trung tâm — ẩn ở sào huyệt bí hiểm xa xôi.
      if (st.chapter === 1 && regionId === 'dien') {
        const town = {
          npc_01_xich_diem: [196, 198], npc_07_thiet_cuong: [205, 198],
          npc_08_ba_muc_thao: [192, 200],
        };
        if (town[n.id]) { tx = town[n.id][0]; ty = town[n.id][1]; }
      }
      const isChapterBoss = CHAPTER_BOSS[st.chapter] === n.id;
      const lair = isChapterBoss ? bossLair(st.chapter) : null;
      if (lair) { tx = lair.tx; ty = lair.ty; }
      else if (n.region !== regionId || Math.hypot(tx - 200, ty - 206) < 13) {
        // NPC từ vùng khác tới đoạn này / tọa độ gốc đè trung tâm: xếp vòng
        // quanh Kinh Thành (phe ta) hoặc vòng ngoài sào huyệt (địch/cổ), không chồng nhau.
        const idx = parseInt(n.id.slice(4, 6), 10) || 1;
        const allySide = n.faction === 'ally_core' || n.faction === 'ally_support';
        const c = allySide ? { x: 200, y: 206 } : bossLair(st.chapter);
        const ang = idx * 2.39996; // góc vàng: rải đều, không trùng
        const rad = allySide ? 15 + (idx % 3) * 4 : 20 + (idx % 3) * 5;
        tx = Math.max(12, Math.min(388, Math.round((c.x || c.tx) + Math.cos(ang) * rad)));
        ty = Math.max(12, Math.min(388, Math.round((c.y || c.ty) + Math.sin(ang) * rad)));
      }
      EX.npcs.push({ ...n, tx, ty, x: (tx + 0.5) * T, y: (ty + 0.5) * T,
        animT: Math.random() * 4, isChapterBoss, lair });
    });
    spawnBossGuards(EX, regionId);

    spawnActiveAllies(EX);
  }

  // Pet hoang mạnh canh đường vào sào huyệt Boss chương.
  function spawnBossGuards(EX, regionId) {
    if (!EX || !Array.isArray(EX.wilds)) return;
    EX.wilds = EX.wilds.filter((w) => !w.bossGuard);
    const st = ensureStoryState();
    const cur = chapterData(st.chapter);
    if (!cur || cur.region !== regionId) return;
    if (st.completedChapters.includes(st.chapter) || st.pendingReport === st.chapter) return;
    if (typeof global.exMakeUnit !== 'function' || !global.PETS) return;
    const lair = bossLair(st.chapter);
    const T = global.EX_TILE || 64;
    const elem = { dien: 'Lôi', nuoc: 'Thủy', cay: 'Mộc', tho: 'Nham', bang: 'Băng', am: 'Ám', hoa: 'Hỏa' }[regionId];
    const rng = seededRand('guard:ch' + st.chapter + ':' + regionId);
    const count = st.chapter <= 2 ? 4 : 6;
    for (let i = 0; i < count; i++) {
      const rar = i < 2 ? 'SR' : (rng() < .5 ? 'R' : 'SR');
      let pool = global.PETS.filter((x) => x._elem === elem && x._rar === rar);
      if (!pool.length) pool = global.PETS.filter((x) => x._elem === elem);
      if (!pool.length) pool = global.PETS;
      const pet = pool[Math.floor(rng() * pool.length)];
      const ang = (i / count) * Math.PI * 2 + rng() * .7;
      const dist = (7 + rng() * 9) * T; // vòng canh quanh sào huyệt
      const gx = (lair.tx + .5) * T + Math.cos(ang) * dist;
      const gy = (lair.ty + .5) * T + Math.sin(ang) * dist;
      const lv = Math.max(3, chapterRec(st.chapter) + (i < 2 ? 1 : 0));
      const stage = Math.min(pet.stages.length - 1, lv >= 21 ? 3 : lv >= 13 ? 2 : lv >= 6 ? 1 : 0);
      const u = global.exMakeUnit('enemy', pet.id, lv, stage, i < 2 ? 1 : 0, gx, gy, false);
      u.bossGuard = true; u.isRare = rar === 'SR'; u.pack = [u];
      u.homeX = gx; u.homeY = gy;
      EX.wilds.push(u);
    }
  }

  // Chỉ pet mượn của đúng đoạn cốt truyện hiện tại mới ra trận cùng người chơi.
  function spawnActiveAllies(EX) {
    const st = ensureStoryState();
    if (!EX || !st) return;
    EX.allies = [];
    EX.storyBuffs = { atkMul: 1, defMul: 1, spdMul: 1, regen: 0 };

    expireBorrowed('segment', EX.region && EX.region.id);
    const activeIds = st.borrowed ? [st.borrowed.npcId] : [];
    const avgLv = Math.max(
      4,
      Math.round((global.S.team || []).reduce((a, id) => a + (global.owned ? global.owned(id).lv : 5), 0) / Math.max(1, (global.S.team || []).length))
    );

    activeIds.forEach((nid, idx) => {
      const npc = getNpcById(nid);
      if (!npc || typeof global.exMakeUnit !== 'function') return;
      const petObj = (global.PET_BY_ID && global.PET_BY_ID[npc.petId]) || (global.PETS && global.PETS[0]);
      if (!petObj) return;
      const lv = avgLv + 1; // pet mượn chỉ hỗ trợ, không gánh trận thay đội người chơi
      const stage = Math.min(petObj.stages.length - 1, Math.max(1, (npc.skinStage || 2) - 1));
      const star = npc.skinStage >= 4 ? 3 : npc.skinStage >= 3 ? 2 : 1;
      const u = global.exMakeUnit('player', petObj.id, lv, stage, star, EX.x + (idx === 0 ? 72 : -72), EX.y + 42, false);
      u.isAllyNpc = true;
      u.npc = npc;
      u.allyLabel = `🤝 ${npc.name}`;
      u.maxHp = Math.round(u.maxHp * 1.15);
      u.hp = u.maxHp;
      u.atk = Math.round(u.atk * 0.92);
      EX.allies.push(u);

      // Apply authentic story companion passives!
      if (npc.id === 'npc_01_xich_diem') EX.storyBuffs.atkMul += 0.08;
      else if (npc.id === 'npc_02_lam_tich') EX.storyBuffs.defMul += 0.08;
      else if (npc.id === 'npc_03_thanh_diep') EX.storyBuffs.regen += 0.012;
      else if (npc.id === 'npc_04_tu_dien') EX.storyBuffs.spdMul += 0.08;
      else if (npc.id === 'npc_06_kim_ly') { EX.storyBuffs.atkMul += 0.06; EX.storyBuffs.defMul += 0.06; }
      else EX.storyBuffs.atkMul += 0.05;
    });
  }

  function updateStoryLoop(EX, dt) {
    tickBorrow();
    if (!EX) return;
    if (EX.bossBattle) updateBossBattle(EX, dt);
    // Animate NPCs
    if (EX.npcs) EX.npcs.forEach((n) => { n.animT += dt; });

    // Update Active Ally Companions — they truly follow AND fight alongside the player!
    if (EX.allies && EX.allies.length && typeof global.exUpdateFighter === 'function') {
      const foes = (EX.engagedPack || []).filter((w) => !w.dead);
      EX.allies.forEach((ally, idx) => {
        if (ally.dead) {
          ally.deathT += dt;
          if (ally.deathT > 8) { ally.dead = false; ally.hp = Math.round(ally.maxHp * 0.6); ally.deathT = 0; }
          return;
        }
        ally.engaged = foes.length > 0;
        const offsetAngle = idx === 0 ? -0.9 : 0.9;
        const anchor = {
          x: EX.x - Math.cos(offsetAngle) * 78 * EX.face,
          y: EX.y + (idx === 0 ? -36 : 48),
        };
        global.exUpdateFighter(ally, dt, foes, anchor);
      });
    }

    // Gentle Thanh Diệp / Support HP regen when traveling
    if (EX.storyBuffs && EX.storyBuffs.regen > 0 && Math.floor(EX.time) !== Math.floor(EX.time - dt)) {
      EX.pets.forEach((p) => {
        if (!p.dead && p.hp < p.maxHp) p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * EX.storyBuffs.regen));
      });
    }
  }

  function findNearNpc(EX) {
    if (!EX || EX.cave || !EX.npcs) return null;
    let best = null, bestD = 128;
    EX.npcs.forEach((n) => {
      const d = Math.hypot(n.x - EX.x, n.y - EX.y);
      if (d < bestD) { bestD = d; best = n; }
    });
    return best;
  }

  // Cấp hiển thị khớp chương đang chơi (Boss lặp chương như Xích Nha Ch3/Ch11
  // không còn hiện Lv tĩnh của chương cuối ngay từ chương đầu).
  function displayLevel(npc) {
    const st = ensureStoryState();
    const ch = st ? st.chapter : 1;
    if (!npc) return 1;
    if (CHAPTER_BOSS[ch] === npc.id) return bossLevelFor(npc);
    if (npc.faction === 'ally_core' || npc.faction === 'ally_support') {
      return isSupportSegment(npc, ch) ? chapterRec(ch) + 1 : npc.level;
    }
    return appearanceChapters(npc).includes(ch) ? Math.max(3, chapterRec(ch) - 1) : npc.level;
  }

  function drawNpcEntity(ctx, n, time) {
    const st = ensureStoryState();
    const isEnemy = n.faction === 'enemy';
    const isNeutral = n.faction === 'neutral';
    const defeated = st && st.defeated.includes(n.id);
    const recruited = st && st.recruited.includes(n.id);
    const active = !!(st && st.borrowed && st.borrowed.npcId === n.id);
    const supportNow = isSupportSegment(n, st && st.chapter);

    const size = 86;
    const groundY = n.y + 28;
    const img = getNpcImg(n);
    const bob = Math.sin(time * 3 + n.tx) * 2.5;
    const topY = groundY - size * 0.88 + bob;

    ctx.save();
    const ringCol = n.town ? '#ffd34d' : isEnemy
      ? (defeated ? '#94a3b8' : '#ef4444')
      : isNeutral ? '#facc15'
      : active ? '#38bdf8' : '#22c55e';

    // Ground shadow & faction aura ring
    ctx.fillStyle = 'rgba(0,0,0,.38)';
    ctx.beginPath(); ctx.ellipse(n.x, groundY, 24, 8, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = ringCol; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(n.x, groundY, 28, 10, 0, 0, 7); ctx.stroke();

    if (img.complete && img.naturalWidth) {
      ctx.imageSmoothingEnabled = false;
      const frame = Math.floor(time * 6 + n.tx) % 8;
      ctx.drawImage(img, frame * 64, 0, 64, 64, n.x - size / 2, topY, size, size);
    } else {
      ctx.fillStyle = ringCol;
      ctx.beginPath(); ctx.arc(n.x, groundY - 26, 18, 0, 7); ctx.fill();
    }

    // Floating quest / status badge
    const badge = n.town ? n.roleLabel : isEnemy
      ? (defeated ? '✅ Đã phá Ấn' : '⚔️ PHE ĐỊCH')
      : isNeutral ? '🌟 THỦ HỘ'
      : active ? '⭐ PET MƯỢN' : supportNow ? '🤝 HỖ TRỢ' : recruited ? '💬 Đã gặp' : '❗ CỐT TRUYỆN';

    ctx.textAlign = 'center';
    ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(0,0,0,.88)';
    ctx.font = '900 15px system-ui';
    ctx.strokeText(badge, Math.max((global.EX ? global.EX.cam.x : 0) + 110, Math.min((global.EX ? global.EX.cam.x : 0) + ((global.EX && global.EX.W && global.EX.zoom) ? global.EX.W / global.EX.zoom : 750) - 110, n.x)), topY - 16);
    ctx.fillStyle = n.town ? '#ffd34d' : isEnemy ? '#fda4af' : isNeutral ? '#fde047' : '#86efac';
    ctx.fillText(badge, Math.max((global.EX ? global.EX.cam.x : 0) + 110, Math.min((global.EX ? global.EX.cam.x : 0) + ((global.EX && global.EX.W && global.EX.zoom) ? global.EX.W / global.EX.zoom : 750) - 110, n.x)), topY - 16);

    ctx.font = '1000 17px system-ui';
    const shortName=n.name.replace(/\s*\([^)]*\)/,'');
    const _vw = (global.EX && global.EX.W && global.EX.zoom) ? global.EX.W / global.EX.zoom : 750;
    const _lx = Math.max((global.EX ? global.EX.cam.x : 0) + 110, Math.min((global.EX ? global.EX.cam.x : 0) + _vw - 110, n.x));
    ctx.strokeText(n.town ? shortName : `${shortName} (Lv.${displayLevel(n)})`, _lx, topY - 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(n.town ? shortName : `${shortName} (Lv.${displayLevel(n)})`, _lx, topY - 3);
    ctx.restore();
  }

  function drawAllyNpcUnit(ctx, ally, time) {
    if (ally.dead) return;
    if (typeof global.drawExUnit === 'function') global.drawExUnit(ctx, ally, time);
    // Draw small companion name banner above partner beast!
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '1000 15px system-ui';
    ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(0,0,0,.85)';
    const bs = borrowStatus();
    const allyText = (ally.allyLabel || '🤝 Đồng hành') + (bs.state === 'active' ? ' ⏱' + bs.clock : '');
    ctx.strokeText(allyText, ally.x, ally.y - 78);
    ctx.fillStyle = '#67e8f9';
    ctx.fillText(allyText, ally.x, ally.y - 78);
    ctx.restore();
  }


  // Boss chương có đội 5 pet như người chơi: 4 pet đội tung lần lượt,
  // pet chủ lực của Boss ra cuối. Cấp/bậc/phẩm chất tăng theo chương.
  const REGION_ELEM = { dien: 'Lôi', nuoc: 'Thủy', cay: 'Mộc', tho: 'Nham', bang: 'Băng', am: 'Ám', hoa: 'Hỏa' };
  const TIER_NAMES = ['Thường', 'Tinh anh', 'Hoàn hảo', 'Siêu cấp'];
  function seededRand(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
  }
  function bossTeamFor(npc, ch) {
    const chapter = ch || ensureStoryState().chapter;
    // Boss chương đúng cấp chương; tướng địch phụ cùng đoạn nhẹ hơn 2 cấp.
    const bossLv = Math.max(3, bossLevelFor(npc) - (CHAPTER_BOSS[chapter] === npc.id ? 0 : 2));
    const cur = chapterData(chapter);
    const elem = REGION_ELEM[cur && cur.region] || npc.element;
    const rarities = chapter <= 2 ? ['R', 'R', 'R', 'SR']
      : chapter <= 5 ? ['R', 'SR', 'SR', 'SR']
      : chapter <= 8 ? ['SR', 'SR', 'SR', 'SSR'] : ['SR', 'SSR', 'SSR', 'SSR'];
    const lvOff = [-3, -2, -2, -1];
    const tiers = [0, 1, 1, chapter >= 7 ? 2 : 1];
    const rng = seededRand(npc.id + ':ch' + chapter);
    const used = new Set([npc.petId]);
    const team = rarities.map((rar, i) => {
      let pool = (global.PETS || []).filter((x) => x._elem === elem && x._rar === rar && !used.has(x.id));
      if (!pool.length) pool = (global.PETS || []).filter((x) => x._rar === rar && !used.has(x.id));
      if (!pool.length) pool = (global.PETS || []).filter((x) => !used.has(x.id));
      const pet = pool[Math.floor(rng() * pool.length)] || (global.PETS || [])[0];
      used.add(pet.id);
      return { petId: pet.id, name: pet.name, rar: pet._rar, elem: pet._elem,
        lv: Math.max(2, bossLv + lvOff[i]), tier: tiers[i], main: false };
    });
    const mainPet = (global.PET_BY_ID && global.PET_BY_ID[npc.petId]) || {};
    team.push({ petId: npc.petId, name: mainPet.name || npc.partner, rar: mainPet._rar || 'SSR',
      elem: mainPet._elem || npc.element, lv: bossLv,
      tier: chapter >= 10 ? 3 : chapter >= 5 ? 2 : 1, main: true });
    return team;
  }
  function spawnBossTeamPet() {
    const EX = global.EX;
    const b = EX && EX.bossBattle;
    if (!b) return;
    const entry = b.team[b.idx];
    const petObj = (global.PET_BY_ID && global.PET_BY_ID[entry.petId]) || (global.PETS && global.PETS[0]);
    const stCh = b.chapter;
    const stage = Math.min(petObj.stages.length - 1, entry.lv >= 21 ? 3 : entry.lv >= 13 ? 2 : entry.lv >= 6 ? 1 : 0);
    const star = entry.main ? (stCh >= 9 ? 2 : stCh >= 5 ? 1 : 0) : (stCh >= 9 ? 1 : 0);
    const bossX = Math.max(EX.x + 130, Math.min(b.npcX + 70, EX.x + 260));
    const u = global.exMakeUnit('enemy', petObj.id, entry.lv, stage, star, bossX, b.npcY + 18, entry.main);
    const tierMul = [0.92, 1, 1.14, 1.32][entry.tier] || 1;
    u.tier = entry.tier;
    if (entry.main) {
      const hpMul = [0.36, 1.15, 0.85, 1.0, 0.92, 0.90, 0.88, 1.05, 0.74, 0.82, 0.72, 0.78][stCh - 1] || 0.8;
      u.maxHp = Math.round(u.maxHp * hpMul * tierMul);
      u.atk = Math.round(u.atk * (stCh <= 2 ? 0.78 : stCh <= 6 ? 0.85 : 0.92) * tierMul);
      u.isBoss = true; u.isRare = true;
      u.storyNpcId = b.npc.id; u.storyNpcName = b.npc.name;
    } else {
      u.maxHp = Math.round(u.maxHp * (stCh <= 2 ? 0.5 : 0.58) * tierMul);
      u.atk = Math.round(u.atk * 0.68 * tierMul);
      u.isBoss = false; u.isRare = entry.rar === 'SSR';
    }
    u.hp = u.maxHp;
    u.isBossTeamPet = true;
    u.bossTeamIdx = b.idx; u.bossTeamSize = b.team.length;
    u.pack = [u]; u.engaged = true;
    EX.wilds.push(u);
    EX.engagedPack = [u];
    b.current = u; b.spawnT = 0;
    const act = global.exActive && global.exActive();
    if (act) act.engaged = true;
    EX.banner = entry.main
      ? `👑 PET CHỦ LỰC CUỐI (5/5): ${petObj.name} Lv${entry.lv}!`
      : `👑 ${b.npc.name} tung pet ${b.idx + 1}/5: ${petObj.name} Lv${entry.lv} (${entry.rar} • ${TIER_NAMES[entry.tier]})`;
    EX.bannerT = 2.2;
    if (global.updateExButtons) global.updateExButtons();
  }
  function endBossBattle(fled) {
    const EX = global.EX;
    const b = EX && EX.bossBattle;
    if (!b) return;
    if (b.current && !b.current.dead) { b.current.dead = true; b.current.deathT = 2; }
    EX.bossBattle = null;
    EX.engagedPack = null;
    (EX.pets || []).forEach((x) => { x.engaged = false; });
    if (fled) { EX.banner = `💨 Rời trận Boss ${b.npc.name} — quay lại khiêu chiến đội 5 pet sau nhé!`; EX.bannerT = 2.6; }
    if (global.updateExButtons) global.updateExButtons();
  }
  function updateBossBattle(EX, dt) {
    const b = EX.bossBattle;
    if (!b) return;
    if ((EX.pets || []).length && EX.pets.every((x) => x.dead)) { endBossBattle(false); return; }
    if (b.current && b.current.dead) {
      b.current = null; b.idx++; b.spawnT = 0.85;
      if (b.idx >= b.team.length) { EX.bossBattle = null; return; }
    }
    if (!b.current) {
      b.spawnT -= dt;
      if (b.spawnT <= 0) spawnBossTeamPet();
      return;
    }
    if (Math.hypot(EX.x - b.npcX, EX.y - b.npcY) > 860) endBossBattle(true);
  }

  // Trigger a real scaled Boss Duel against an Enemy / Guardian NPC!
  function startNpcDuel(npc) {
    const EX = global.EX;
    if (!EX || !npc || typeof global.exMakeUnit !== 'function') return;
    if (typeof global.closeModal === 'function') global.closeModal();
    // npc từ dữ liệu truyện không có x/y trên map — phải lấy thực thể NPC đang
    // đứng trong vùng. Trước đây Boss sinh ở tọa độ trống (NaN): không thấy
    // Boss, pet mình đuổi theo tọa độ trống rồi mất hút, không có trận nào.
    const entity = (EX.npcs || []).find((n) => n.id === npc.id);
    const npcX = entity && isFinite(entity.x) ? entity.x : EX.x + 150;
    const npcY = entity && isFinite(entity.y) ? entity.y : EX.y;
    // Kéo pet mình + pet mượn về cạnh huấn luyện viên, mặt đối mặt Boss.
    const act0 = global.exActive && global.exActive();
    if (act0 && !act0.dead) { act0.x = EX.x + 62; act0.y = EX.y + 26; }
    (EX.allies || []).forEach((a, i) => { if (!a.dead) { a.x = EX.x - 62 - i * 40; a.y = EX.y + 34; } });
    // Pet hoang xung quanh dời đi, trận Boss sạch không bị chen.
    (EX.wilds || []).forEach((w) => {
      if (w.dead || w.storyNpcId) return;
      const d = Math.hypot(w.x - EX.x, w.y - EX.y);
      if (d < 620) { const a = Math.atan2(w.y - EX.y, w.x - EX.x) || 0; w.x = EX.x + Math.cos(a) * 900; w.y = EX.y + Math.sin(a) * 900; w.engaged = false; }
    });

    const stCh = ensureStoryState().chapter;
    const team = bossTeamFor(npc, stCh);
    EX.bossBattle = { npc, chapter: stCh, team, idx: 0, current: null, spawnT: 0, npcX, npcY };
    spawnBossTeamPet();
    EX.banner = `⚔️ ĐỐI ĐẦU ${npc.name.toUpperCase()} — ĐỘI 5 PET, PHÁ VÔ HỒN ẤN!`;
    EX.bannerT = 2.8;
    const first = EX.bossBattle && EX.bossBattle.current;
    if (first) setTimeout(() => { if (global.EX && global.EX.bossBattle && global.EX.bossBattle.idx === 0) { global.EX.banner = `👑 ${npc.name} tung pet 1/5: ${first.pet.name} Lv${first.lv}!`; global.EX.bannerT = 2; } }, 2900);
    if (global.AudioSys) global.AudioSys.sfx('crit');
    if (global.updateExButtons) global.updateExButtons();
  }

  // Hạ Boss của đúng chương hiện tại mới qua chương; đánh lại/tiểu boss không nhảy chương.
  function onEnemyDefeated(u) {
    if (!u || !u.storyNpcId) return;
    if (global.EX) global.EX.bossBattle = null; // hạ pet chủ lực cuối mới tới đây
    const st = ensureStoryState();
    const npc = getNpcById(u.storyNpcId);
    if (!st || !npc) return;
    const firstDefeat = !st.defeated.includes(npc.id);
    if (firstDefeat) st.defeated.push(npc.id);

    const completedNow = CHAPTER_BOSS[st.chapter] === npc.id && !st.completedChapters.includes(st.chapter);
    const doneChRef = st.chapter;
    if (completedNow) {
      const doneCh = st.chapter;
      st.completedChapters.push(doneCh);
      st.dongTam = Math.min(100, (st.dongTam || 50) + 8);
      if (!Array.isArray(st.relics)) st.relics = [];
      if (!st.relics.includes(doneCh)) st.relics.push(doneCh); // bảo vật/Ấn chương
      st.pendingReport = doneCh; // về báo Người Dẫn Truyện nhận thưởng + mở chương/vùng kế
      if (global.EX && global.EX.npcs) global.EX.npcs = global.EX.npcs.filter((n) => n.id !== npc.id);
      // Hết đoạn: pet mượn của chương này tự trở về với NPC kèm lời chia tay.
      if (st.borrowed && st.borrowed.chapter === doneCh) {
        const line = farewellLine(borrowedNpc(st) || npc, doneCh);
        const lender = borrowedNpc(st);
        st.pendingFarewell = { npcId: lender ? lender.id : npc.id, chapter: doneCh, line };
        st.borrowed = null;
        st.borrowCooldownUntil = Date.now() + BORROW_CD_MS;
        st.activeAllies = [];
        if (global.EX) { global.EX.allies = []; global.EX.storyBuffs = { atkMul: 1, defMul: 1, spdMul: 1, regen: 0 }; }
      }
      if (global.save) global.save();
      if (global.renderRes) global.renderRes();
      if (global.EX) {
        const relic = chapterRelic(doneCh);
        global.EX.banner = `🏆 NHẬN BẢO VẬT: ${relic.icon} ${relic.name}! Về Kinh Thành báo Người Dẫn Truyện để qua Chương ${Math.min(12, doneCh + 1)}!`;
        global.EX.bannerT = 4.5;
      }
      if (global.AudioSys) global.AudioSys.sfx('win');
    } else if (global.EX) {
      global.EX.banner = `🏆 ĐÃ PHÁ ẤN ${npc.name.toUpperCase()}!`;
      global.EX.bannerT = 3;
      if (global.save) global.save();
    }
    setTimeout(() => {
      if (!global.EX) return;
      if (completedNow) showChapterReward(doneChRef, npc);
      else openNpcDialogue(npc, true);
    }, 650);
  }

  function showChapterReward(doneCh, npc) {
    const box = document.getElementById('modalBox');
    const wrap = document.getElementById('modalWrap');
    if (!box || !wrap) return;
    const relic = chapterRelic(doneCh);
    const cur = chapterData(doneCh);
    const next = chapterData(Math.min(12, doneCh + 1));
    const gold = 800 + doneCh * 250;
    box.innerHTML = `
      <div style="text-align:center;padding:6px 2px">
        <div style="font-size:54px;line-height:1.1">${relic.icon}</div>
        <h3 style="margin:4px 0;color:#ffd34d;font-size:19px">🏆 NHẬN BẢO VẬT CHƯƠNG ${doneCh}</h3>
        <div style="font-size:16px;font-weight:900;color:#fff">${relic.name}</div>
        <p style="font-size:12.5px;color:#cbd5e1;line-height:1.55;margin:8px 0">
          Đã hạ hết đội 5 pet của <b>${npc.name}</b>, phá Vô Hồn Ấn${cur ? ' — ' + cur.title : ''}.<br>
          Boss chương này đã biến mất, <b>không phải đánh lại nữa</b>.<br>
          ${doneCh < 12 ? `Về Kinh Thành gặp 🧭 <b>Người Dẫn Truyện</b> báo cáo để nhận <b>🪙 ${gold} gold</b> và mở <b>Chương ${doneCh + 1}${next ? ' — ' + next.title : ''}</b> cùng vùng kế.` : 'Về Kinh Thành gặp 🧭 Người Dẫn Truyện để nhận Đại Kết Cục!'}
        </p>
        <button class="btn pink" style="width:100%" onclick="G.warpTownNpc('guide')">🧭 Về Kinh Thành báo cáo — qua màn!</button>
        <button class="btn ghost" style="width:100%;margin-top:6px" onclick="closeModal()">Ở lại khám phá, báo cáo sau</button>
      </div>`;
    wrap.classList.add('on');
  }

  function makeStoryChoice(npcId, optIdx) {
    const st = ensureStoryState();
    const npc = getNpcById(npcId);
    if (!st || !npc || !npc.storyChoice) return;
    const opt = npc.storyChoice.options[optIdx];
    if (!opt) return;
    // Lựa chọn chỉ mở ở đúng chương của nó và chỉ chọn một lần.
    if (CHOICE_CHAPTER[npc.storyChoice.flag] !== st.chapter) return;
    if (st.choices[npc.storyChoice.flag] !== undefined) return;

    st.choices[npc.storyChoice.flag] = opt.val;
    st.dongTam = Math.max(0, Math.min(100, (st.dongTam || 50) + (opt.dongTam || 0)));
    if (opt.gold && global.grantRewards) global.grantRewards({ gold: opt.gold });
    if (npc.storyChoice.flag === 'finalChoice') {
      st.ending = opt.val;
      st.chapter = 12;
    }
    if (global.save) global.save();
    if (global.renderRes) global.renderRes();

    const box = document.getElementById('modalBox');
    if (box) {
      box.innerHTML = `
        <h3 style="margin:0 0 8px;color:#ffd34d">✨ Quyết Định Cốt Truyện Đã Lưu!</h3>
        <p style="font-size:13px;line-height:1.55;margin:0 0 10px;color:#e2e8f0">${opt.reply}</p>
        <div style="padding:8px 10px;border-radius:10px;background:rgba(255,211,77,.12);border:1px solid rgba(255,211,77,.35);font-size:12px;margin-bottom:12px">
          💞 Điểm Đồng Tâm hiện tại: <b style="color:#ffd34d">${st.dongTam}/100</b>
          ${st.ending ? `<br>🏆 Đã mở khóa Kết Thúc: <b style="color:#67e8f9">${st.ending === 'true' ? 'THIÊN KHẾ VƯƠNG (TRUE)' : st.ending === 'secret' ? 'NGƯỜI GÁC MỚI (SECRET)' : 'BÁ CHỦ VẠN LINH (BAD)'}</b>` : ''}
        </div>
        <button class="btn" style="width:100%" onclick="closeModal()">Tiếp tục hành trình</button>
      `;
    }
  }

  // Mượn pet hỗ trợ đúng đoạn hiện tại: dùng 5 phút, hồi 1 giờ, không mượn chồng.
  function borrowPet(npcId) {
    tickBorrow();
    const st = ensureStoryState();
    const npc = getNpcById(npcId);
    if (!st || !npc) return false;
    if (st.borrowed) {
      const cur = borrowedNpc(st);
      if (global.toast) global.toast(`🤝 Đang mượn ${cur ? cur.partner + ' của ' + cur.name : 'pet'} (còn ⏱${borrowStatus().clock}) — không mượn chồng được. Trả pet đó trước, rồi chờ hồi 1 giờ.`);
      return false;
    }
    const cdLeft = (st.borrowCooldownUntil || 0) - Date.now();
    if (cdLeft > 0) {
      if (global.toast) global.toast(`⏳ Pet mượn đang hồi — còn ${fmtClock(cdLeft)} nữa mới mượn lại được.`);
      return false;
    }
    if (!isSupportSegment(npc, st.chapter)) {
      if (global.toast) global.toast(`💬 ${npc.name} chỉ hỗ trợ ở đoạn Chương ${supportChapters(npc).join(', ') || '—'}, giờ chỉ gợi ý thôi.`);
      return false;
    }
    const region = segmentRegion(npc, st.chapter);
    if (global.EX && global.EX.region && global.EX.region.id !== region) {
      if (global.toast) global.toast('🧭 Pet mượn chỉ theo trong vùng của đoạn cốt truyện này.');
      return false;
    }
    st.borrowed = { npcId, chapter: st.chapter, region, expiresAt: Date.now() + BORROW_MS };
    st.activeAllies = [npcId];
    if (!st.recruited.includes(npcId)) st.recruited.push(npcId);
    if (global.toast) global.toast(`🤝 ${npc.name} cho mượn ${npc.partner} trong 5 phút (⏱5:00). Hết giờ pet tự về, hồi 1 giờ mới mượn lại!`);
    if (global.save) global.save();
    if (global.EX) spawnActiveAllies(global.EX);
    return true;
  }
  function returnPet() {
    const line = expireBorrowed('manual');
    if (line && global.toast) global.toast('👋 ' + line + ' ⏳ Hồi 1 giờ mới mượn lại được.');
    if (global.EX) spawnActiveAllies(global.EX);
    return !!line;
  }
  function toggleCompanion(npcId) {
    const st = ensureStoryState();
    if (st && st.borrowed && st.borrowed.npcId === npcId) return returnPet();
    return borrowPet(npcId);
  }

  function openNpcDialogue(npc, postDefeat = false) {
    tickBorrow();
    const st = ensureStoryState();
    const box = document.getElementById('modalBox');
    const wrap = document.getElementById('modalWrap');
    if (!box || !wrap || !npc) return;

    if (!st.talked.includes(npc.id)) {
      st.talked.push(npc.id);
      if (global.save) global.save();
    }

    const isEnemy = npc.faction === 'enemy';
    const isAlly = npc.faction === 'ally_core' || npc.faction === 'ally_support';
    const defeated = st.defeated.includes(npc.id);
    const recruited = st.recruited.includes(npc.id);
    const active = !!(st.borrowed && st.borrowed.npcId === npc.id);
    const supportNow = isSupportSegment(npc, st.chapter);
    const inChapter = appearanceChapters(npc).includes(st.chapter);
    const chapterDone = st.completedChapters.includes(st.chapter);
    const farewell = st.pendingFarewell && st.pendingFarewell.npcId === npc.id ? st.pendingFarewell : null;
    if (farewell) { st.pendingFarewell = null; if (global.save) global.save(); }

    const factionBadge = isEnemy
      ? '<span style="background:#dc2626;color:#fff;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:900">⚔️ PHE ĐỊCH · ĐẾ QUỐC VÔ HỒN</span>'
      : isAlly
      ? '<span style="background:#059669;color:#fff;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:900">🛡️ PHE TA · ĐỒNG MINH</span>'
      : '<span style="background:#d97706;color:#fff;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:900">🌟 THỦ HỘ CỔ ĐẠI · TRUNG LẬP</span>';

    const d = npc.dialogues || {};
    let line = d.intro || 'Chào người mang Thiên Khế.';
    if (farewell) line = farewell.line;
    else if (postDefeat) line = d.defeat || d.freed || d.climax || line;
    else if (!inChapter && Math.min(...(appearanceChapters(npc).length ? appearanceChapters(npc) : [99])) < st.chapter) {
      // Đoạn của NPC đã qua: chỉ nhắc lại/gợi ý, không nói như đang ở chương của họ.
      const cur = chapterData(st.chapter);
      line = d.camp || `Đoạn của ta đã qua rồi. Giờ hãy lo Chương ${st.chapter}${cur ? ' — ' + cur.title : ''}: phá Ấn ${cur ? cur.boss : ''}. Khi cốt truyện lại cần, ta sẽ hỗ trợ tiếp.`;
    } else if (active && (d.battle || d.join)) line = d.battle || d.join;
    else if (supportNow && recruited && d.join) line = d.join;

    let actionHtml = '';
    if (npc.storyChoice && CHOICE_CHAPTER[npc.storyChoice.flag] === st.chapter
        && st.choices[npc.storyChoice.flag] === undefined && (!isEnemy || defeated || postDefeat)) {
      const ch = npc.storyChoice;
      actionHtml += `<div style="margin:10px 0;padding:10px;border-radius:10px;background:rgba(168,85,247,.14);border:1px solid rgba(192,132,252,.45)">
        <div style="font-size:12px;font-weight:900;color:#e9d5ff;margin-bottom:6px">${ch.prompt}</div>
        ${ch.options.map((o, idx) => `<button class="btn" style="width:100%;margin-top:5px;text-align:left;font-size:11.5px" onclick="StorySys.makeChoice('${npc.id}',${idx})">${o.label}</button>`).join('')}
      </div>`;
    }

    const bossHere = CHAPTER_BOSS[st.chapter] === npc.id;
    const bossChapterDone = bossHere && (st.completedChapters.includes(st.chapter) || st.pendingReport === st.chapter);
    let bossTeamHtml = '';
    if ((isEnemy || bossHere) && global.PETS && !bossChapterDone) {
      const team = bossTeamFor(npc, st.chapter);
      bossTeamHtml = `<div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(220,38,38,.1);border:1px solid rgba(248,113,113,.4);font-size:11.5px;line-height:1.55;color:#fecaca">
        👑 <b>Đội 5 pet của ${bossHere ? 'Boss' : 'đối thủ'}</b> (tung lần lượt, chủ lực ra cuối${bossHere ? ' — hạ hết 5 mới qua chương' : ''}):<br>
        ${team.map((t, i) => `${i + 1}. ${t.main ? '👑 ' : ''}${t.name} Lv${t.lv} (${t.rar} • phẩm chất ${TIER_NAMES[t.tier]})`).join('<br>')}
        <br>🍐 Pet của Boss <b>không bắt được bằng hồ lô</b>. Hạ mỗi pet, đội bạn hồi 12% máu.
      </div>`;
    }
    const cameoOnly = (npc.id === 'npc_20_hac_khoi' || npc.id === 'npc_19_vo_hon_de') && st.chapter < 12;
    const repeatBossLater = (npc.id === 'npc_22_xich_nha' || npc.id === 'npc_25_huyen_ta') && !inChapter;
    const canDuel = !cameoOnly && !repeatBossLater && !bossChapterDone && npc.id !== 'npc_35_tu_dai_co_long'
      && npc.id !== 'npc_36_han_linh' && npc.id !== 'npc_34_ho_ly_bac' && (bossHere || inChapter);
    if (isEnemy || (!isAlly && bossHere)) {
      if (canDuel) {
        actionHtml += `<button class="btn pink" style="width:100%;margin-top:6px" onclick="StorySys.duel('${npc.id}')">⚔️ ${bossHere ? 'Đối đầu Boss Chương ' + st.chapter + ' — Phá Vô Hồn Ấn!' : defeated ? 'Tái đấu Phá Ấn' : 'Khiêu chiến đoạn này'}</button>`;
      } else if (bossChapterDone) {
        const relic = chapterRelic(st.chapter);
        actionHtml += `<div style="margin-top:6px;font-size:12px;color:#86efac">✅ Đã phá Ấn Chương ${st.chapter}, nhận bảo vật ${relic.icon} <b>${relic.name}</b>. Về Kinh Thành gặp 🧭 Người Dẫn Truyện báo cáo để mở chương/vùng kế — không đánh lại Boss này nữa.</div>
        <button class="btn pink" style="width:100%;margin-top:6px" onclick="G.warpTownNpc('guide')">🧭 Về Kinh Thành báo cáo</button>`;
      } else {
        actionHtml += `<div style="margin-top:6px;font-size:11.5px;color:#fda4af">👁️ Hắn chỉ lộ diện ở đoạn này, chưa tới lúc đối đầu. Hãy lo Boss Chương ${st.chapter} trước.</div>`;
      }
    } else if (isAlly) {
      if (supportNow) {
        const bs = borrowStatus();
        const otherBorrowed = bs.state === 'active' && !active;
        const borrowBtn = active
          ? `<button class="btn" onclick="StorySys.toggleCompanion('${npc.id}');closeModal()">👋 Trả pet ⏱<span class="borrowClock">${bs.clock}</span></button>`
          : otherBorrowed
          ? `<button class="btn ghost" onclick="StorySys.borrowPet('${npc.id}')">🤝 Đang mượn pet khác (⏱<span class="borrowClock">${bs.clock}</span>)</button>`
          : bs.state === 'cooldown'
          ? `<button class="btn ghost" onclick="StorySys.borrowPet('${npc.id}')">⏳ Đang hồi — còn <span class="borrowClock">${bs.clock}</span></button>`
          : `<button class="btn" onclick="StorySys.toggleCompanion('${npc.id}');closeModal()">🤝 Mượn pet 5 phút</button>`;
        actionHtml += `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px">
          ${borrowBtn}
          <button class="btn ghost" onclick="StorySys.supportHeal('${npc.id}')">💚 Nhờ hỗ trợ hồi đội</button>
        </div>
        <div style="font-size:11px;color:#86efac;margin-top:5px">⏱ Pet mượn dùng <b>5 phút</b> từ lúc mượn, hết giờ tự về với ${npc.name}; <b>hồi 1 giờ</b> mới mượn lại, không mượn chồng. ${active ? 'Đang còn <b class="borrowClock">' + bs.clock + '</b>.' : bs.state === 'cooldown' ? 'Đang hồi, còn <b class="borrowClock">' + bs.clock + '</b>.' : 'Cân nhắc mượn khi sắp tới sào huyệt Boss!'}</div>`;
      } else if (supportChapters(npc).length) {
        actionHtml += `<div style="margin-top:6px;font-size:11.5px;color:#94a3b8">💬 Ngoài đoạn của mình, ${npc.name} chỉ gợi ý — hỗ trợ mượn pet (5 phút, hồi 1 giờ) ở Chương ${supportChapters(npc).join(', ')}.</div>`;
      } else {
        actionHtml += `<div style="margin-top:6px;font-size:11.5px;color:#94a3b8">🧭 ${npc.name} trấn giữ Thiên Trụ, chỉ đường và nhắc mục tiêu Chương ${st.chapter} — phá Ấn Boss rồi về Kinh Thành báo Người Dẫn Truyện.</div>`;
      }
    } else if (npc.id === 'npc_34_ho_ly_bac') {
      actionHtml += `<div style="margin-top:6px;font-size:11.5px;color:#fde047">🦊 Hồ Ly Bạc chỉ buôn tin và cổ vật — bán nguyên liệu/cổ vật lấy gold thì gặp 💰 Thương Nhân ở Kinh Thành.</div>`;
    } else if (canDuel) {
      actionHtml += `<button class="btn" style="width:100%;margin-top:6px" onclick="StorySys.duel('${npc.id}')">⚔️ Thử thách danh dự</button>`;
    }

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <div>
          ${factionBadge}
          <h3 style="margin:5px 0 2px;font-size:16px;color:#fff">${npc.name}</h3>
          <div style="font-size:11px;color:#94a3b8">${npc.role} • Bậc ${npc.tier} • Lv.${displayLevel(npc)}${bossHere ? ' • Boss Chương ' + st.chapter : ''}</div>
        </div>
        <button class="ctlBtn" onclick="closeModal()">✕</button>
      </div>
      <div style="padding:10px 12px;border-radius:10px;background:rgba(15,23,42,.85);border-left:3px solid ${isEnemy ? '#ef4444' : isAlly ? '#22c55e' : '#facc15'};font-size:13px;line-height:1.55;color:#f1f5f9;margin-bottom:10px">
        “${line}”
      </div>
      <div style="font-size:11.5px;color:#cbd5e1;background:rgba(255,255,255,.05);padding:8px 10px;border-radius:8px;line-height:1.5">
        🐾 <b>Linh Thú:</b> ${npc.partner} (${npc.element})<br>
        ${npc.passive ? `✨ <b>Hỗ trợ đoạn liên quan:</b> ${npc.passive}<br>` : ''}
        ${npc.skill ? `⚡ <b>Kỹ năng:</b> ${npc.skill}` : ''}
        ${npc.mechanic ? `🔥 <b>Cơ chế Boss:</b> ${npc.mechanic}` : ''}
      </div>
      ${bossTeamHtml}
      ${actionHtml}
      <button class="btn ghost" style="width:100%;margin-top:6px" onclick="closeModal()">Đóng</button>
    `;
    wrap.classList.add('on');
  }

  function supportHeal(npcId) {
    const npc = getNpcById(npcId);
    if (!isSupportSegment(npc)) {
      if (global.toast) global.toast('💬 Ngoài đoạn cốt truyện của mình, NPC chỉ gợi ý thôi.');
      return;
    }
    if (global.EX) {
      global.EX.pets.forEach((p) => { p.dead = false; p.hp = p.maxHp; p.shield = Math.round(p.maxHp * 0.25); });
      global.EX.energy = Math.min(100, (global.EX.energy || 0) + 35);
      if (global.renderExPets) global.renderExPets();
      if (global.toast) global.toast(`💚 ${npc ? npc.name : 'Đồng minh'} đã hồi 100% Máu + Khiên + 35 Năng lượng!`);
    }
    if (global.closeModal) global.closeModal();
  }

  // Không còn đi auto tới Boss/NPC: chỉ nhắc manh mối để người chơi tự mò đường.
  async function warpToNpc(npcId) {
    const npc = getNpcById(npcId);
    const st = ensureStoryState();
    if (!npc || !st) return;
    if (global.closeModal) global.closeModal();
    if (CHAPTER_BOSS[st.chapter] === npcId) {
      const lair = bossLair(st.chapter);
      if (global.toast) global.toast(`🧭 Manh mối: ${lair.clue} (minimap chỉ khoanh vùng mơ hồ ${lair.dir} — tự lần đường tới ${lair.place} nhé!)`);
    } else if (global.toast) {
      global.toast(`🧭 ${npc.name} đang ở đâu đó trong vùng của đoạn này — tự khám phá tìm gặp nhé!`);
    }
  }

  function openStoryJournal(tab = 'chapters') {
    const st = ensureStoryState();
    const data = getStoryData();
    const box = document.getElementById('modalBox');
    const wrap = document.getElementById('modalWrap');
    if (!box || !wrap) return;

    const allies = data.npcs.filter((n) => n.faction === 'ally_core' || n.faction === 'ally_support');
    const others = data.npcs.filter((n) => n.faction === 'enemy' || n.faction === 'neutral');

    let body = '';
    if (tab === 'chapters') {
      body = `
        <div style="padding:8px 10px;border-radius:10px;background:rgba(255,211,77,.1);border:1px solid rgba(255,211,77,.3);font-size:12px;margin-bottom:8px">
          💞 <b>Đồng Tâm:</b> <span style="color:#ffd34d">${st.dongTam}/100</span> ·
          ⚔️ <b>Tướng Địch Đã Phá Ấn:</b> ${st.defeated.length}/12 ·
          🤝 <b>Pet mượn:</b> ${st.borrowed ? (getNpcById(st.borrowed.npcId) || {}).partner + ' của ' + (getNpcById(st.borrowed.npcId) || {}).name + ' — còn ⏱<span class="borrowClock">' + borrowStatus().clock + '</span>/5:00' : borrowStatus().state === 'cooldown' ? '⏳ Đang hồi, còn <span class="borrowClock">' + borrowStatus().clock + '</span>' : 'Chưa mượn (5 phút/lần, hồi 1 giờ)'}
        </div>
        <div style="max-height:310px;overflow-y:auto;display:flex;flex-direction:column;gap:6px">
          ${data.chapters.map((c) => {
            const done = st.completedChapters.includes(c.ch);
            const cur = c.ch === st.chapter && !done;
            const locked = c.ch > st.chapter;
            const chNpc = getNpcById(CHAPTER_BOSS[c.ch]);
            return `<div style="padding:8px 10px;border-radius:9px;background:${cur ? 'rgba(56,189,248,.14)' : 'rgba(255,255,255,.04)'};border:1px solid ${cur ? '#38bdf8' : 'rgba(255,255,255,.08)'};font-size:11.5px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <b style="color:${done ? '#4ade80' : cur ? '#ffd34d' : '#64748b'}">${done ? '✅' : cur ? '🔥' : '🔒'} Ch.${c.ch}: ${c.title}</b>
                ${locked ? '<span style="font-size:10px;color:#64748b">Qua Ch.' + (c.ch - 1) + ' để mở</span>' : cur ? '<span style="font-size:10px;color:#fda4af">🧭 Sào huyệt: ' + bossLair(c.ch).place + ' (' + bossLair(c.ch).dir + ') — tự lần theo manh mối</span>' : ''}
              </div>
              <div style="color:#94a3b8;margin-top:3px">Boss: ${c.boss} • Khuyến nghị đội Lv${chapterRec(c.ch)}+ (Boss Lv${chapterRec(c.ch) + 1}) • ${c.mechanic}<br>${done ? '🏆 Bảo vật đã nhận: ' + chapterRelic(c.ch).icon + ' <b style="color:#ffd34d">' + chapterRelic(c.ch).name + '</b>' : '🎁 Thắng Boss nhận bảo vật: ' + chapterRelic(c.ch).icon + ' ' + chapterRelic(c.ch).name}</div>
            </div>`;
          }).join('')}
        </div>`;
    } else if (tab === 'allies') {
      body = `<div style="max-height:340px;overflow-y:auto;display:flex;flex-direction:column;gap:6px">
        ${allies.map((n) => {
          const active = !!(st.borrowed && st.borrowed.npcId === n.id);
          const supportNow = isSupportSegment(n, st.chapter);
          const introduced = Math.min(...(appearanceChapters(n).length ? appearanceChapters(n) : [99])) <= st.chapter;
          return `<div style="padding:8px 10px;border-radius:9px;background:${active ? 'rgba(34,197,94,.14)' : 'rgba(255,255,255,.04)'};border:1px solid ${active ? '#22c55e' : 'rgba(255,255,255,.08)'};font-size:11.5px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <div><b style="color:${introduced ? '#fff' : '#64748b'}">${introduced ? n.name : '🔒 Chưa gặp'}</b> <span style="color:#86efac;font-size:10px">${introduced ? 'Bậc ' + n.tier + ' • Lv.' + displayLevel(n) : 'Chương ' + Math.min(...(appearanceChapters(n).length ? appearanceChapters(n) : [99]))}</span></div>
              <div style="display:flex;gap:4px">
                ${supportNow ? `<button class="btn" style="padding:3px 7px;font-size:10px" onclick="StorySys.toggleCompanion('${n.id}');StorySys.openJournal('allies')">${active ? '👋 Trả pet ⏱<span class="borrowClock">' + borrowStatus().clock + '</span>' : borrowStatus().state === 'cooldown' ? '⏳ Hồi <span class="borrowClock">' + borrowStatus().clock + '</span>' : borrowStatus().state === 'active' ? '🤝 Đang mượn pet khác' : '🤝 Mượn 5 phút'}</button>` : ''}

              </div>
            </div>
            <div style="color:#94a3b8;margin-top:2px">${introduced ? '🐾 ' + n.partner + ' • Hỗ trợ mượn pet 5 phút (hồi 1 giờ): Chương ' + (supportChapters(n).join(', ') || 'chỉ gợi ý') : 'Chưa tới đoạn của NPC này.'}</div>
          </div>`;
        }).join('')}
      </div>`;
    } else {
      body = `<div style="max-height:340px;overflow-y:auto;display:flex;flex-direction:column;gap:6px">
        ${others.map((n) => {
          const def = st.defeated.includes(n.id);
          const isE = n.faction === 'enemy';
          const introduced = Math.min(...(appearanceChapters(n).length ? appearanceChapters(n) : [99])) <= st.chapter;
          return `<div style="padding:8px 10px;border-radius:9px;background:rgba(255,255,255,.04);border:1px solid ${isE ? 'rgba(239,68,68,.35)' : 'rgba(250,204,21,.35)'};font-size:11.5px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <div><b style="color:${introduced ? (isE ? '#fda4af' : '#fde047') : '#64748b'}">${introduced ? (isE ? '⚔️' : '🌟') + ' ' + n.name : '🔒 Chưa lộ diện'}</b> <span style="color:#cbd5e1;font-size:10px">${introduced ? 'Lv.' + displayLevel(n) + (def ? ' ✅' : '') : 'Chương ' + Math.min(...(appearanceChapters(n).length ? appearanceChapters(n) : [99]))}</span></div>
              ${introduced && CHAPTER_BOSS[st.chapter] === n.id ? '<span style="font-size:10px;color:#fda4af">🧭 ' + bossLair(st.chapter).place + ' — ' + bossLair(st.chapter).dir + '</span>' : ''}
            </div>
            <div style="color:#94a3b8;margin-top:2px">${introduced ? n.role + ' • 🐾 ' + n.partner : 'Chưa tới đoạn của NPC này.'}</div>
          </div>`;
        }).join('')}
      </div>`;
    }

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <h3 style="margin:0;color:#ffd34d">📖 VẠN LINH GIỚI — CỐT TRUYỆN & 36 NPC</h3>
        <button class="ctlBtn" onclick="closeModal()">✕</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px">
        <button class="btn ${tab === 'chapters' ? '' : 'ghost'}" style="font-size:11px;padding:6px" onclick="StorySys.openJournal('chapters')">📜 12 Chương</button>
        <button class="btn ${tab === 'allies' ? '' : 'ghost'}" style="font-size:11px;padding:6px" onclick="StorySys.openJournal('allies')">🛡️ Phe Ta (18)</button>
        <button class="btn ${tab === 'enemies' ? '' : 'ghost'}" style="font-size:11px;padding:6px" onclick="StorySys.openJournal('enemies')">⚔️ Địch & Cổ (18)</button>
      </div>
      ${body}
    `;
    wrap.classList.add('on');
  }

  global.StorySys = {
    initRegion: initRegionStory,
    update: updateStoryLoop,
    findNearNpc,
    drawNpc: drawNpcEntity,
    drawAlly: drawAllyNpcUnit,
    talk: (npc) => openNpcDialogue(npc || findNearNpc(global.EX), false),
    duel: (id) => startNpcDuel((global.EX && (global.EX.npcs || []).find((n) => n.id === id)) || getNpcById(id)),
    onEnemyDefeated,
    makeChoice: makeStoryChoice,
    toggleCompanion,
    borrowPet,
    returnPet,
    borrowStatus,
    tickBorrow,
    displayLevel: (id) => displayLevel(getNpcById(id)),
    BORROW_MS,
    BORROW_CD_MS,
    supportHeal,
    supportChapters: (id) => supportChapters(getNpcById(id)),
    chapterBoss: () => CHAPTER_BOSS[ensureStoryState().chapter],
    bossId: (ch) => CHAPTER_BOSS[ch],
    chapterData: (ch) => chapterData(ch || ensureStoryState().chapter),
    chapterRec: (ch) => chapterRec(ch || ensureStoryState().chapter),
    npcById: (id) => getNpcById(id),
    bossTeamFor: (id, ch) => bossTeamFor(getNpcById(id), ch),
    chapterRelic: (ch) => chapterRelic(ch || ensureStoryState().chapter),
    bossLair: (ch) => bossLair(ch || ensureStoryState().chapter),
    supportNpcs: (ch) => getStoryData().npcs.filter((n) => isSupportSegment(n, ch || ensureStoryState().chapter)),
    warp: warpToNpc,
    openJournal: openStoryJournal,
  };
})(window);
