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

  function ensureStoryState() {
    if (!global.S) return null;
    if (!global.S.story) {
      global.S.story = {
        chapter: 1,
        dongTam: 50,
        recruited: ['npc_01_xich_diem'],
        activeAllies: ['npc_01_xich_diem'],
        defeated: [],
        talked: [],
        choices: {},
        ending: null,
      };
    }
    const st = global.S.story;
    if (!Array.isArray(st.recruited)) st.recruited = ['npc_01_xich_diem'];
    if (!Array.isArray(st.activeAllies)) st.activeAllies = ['npc_01_xich_diem'];
    if (!Array.isArray(st.defeated)) st.defeated = [];
    if (!Array.isArray(st.talked)) st.talked = [];
    if (!st.choices) st.choices = {};
    return st;
  }

  function getStoryData() {
    return global.VAN_LINH_STORY || { chapters: [], npcs: [], endings: [], pet_lore_hooks: [] };
  }

  function getNpcById(id) {
    return getStoryData().npcs.find((n) => n.id === id) || null;
  }

  // Spawn NPCs belonging to current region onto EX.npcs (plus key hub guides in starting cay town)
  function initRegionStory(EX, regionId) {
    const st = ensureStoryState();
    const data = getStoryData();
    const T = global.EX_TILE || 64;
    EX.npcs = [];
    EX.allies = [];
    EX.storyBuffs = { atkMul: 1, defMul: 1, spdMul: 1, regen: 0 };

    data.npcs.forEach((n) => {
      // Show NPCs whose home region matches current region, OR show core story NPCs in Vùng Cây hub if not recruited yet
      const inRegion = n.region === regionId;
      const isStarterGuide = regionId === 'cay' && (n.id === 'npc_01_xich_diem' || n.id === 'npc_30_loi_thiet');
      if (!inRegion && !isStarterGuide) return;
      let tx = n.pos[0], ty = n.pos[1];
      // Adjust starter hub positions cleanly around Town (200,206) in Vùng Cây so player meets them immediately!
      if (regionId === 'cay') {
        if (n.id === 'npc_01_xich_diem') { tx = 197; ty = 205; }
        else if (n.id === 'npc_30_loi_thiet') { tx = 213; ty = 206; }
      }
      EX.npcs.push({
        ...n,
        tx, ty,
        x: (tx + 0.5) * T,
        y: (ty + 0.5) * T,
        animT: Math.random() * 4,
      });
    });

    spawnActiveAllies(EX);
  }

  // Spawn up to 2 Active Combat Ally NPCs (with their Partner Beasts & real combat power!)
  function spawnActiveAllies(EX) {
    const st = ensureStoryState();
    if (!EX || !st) return;
    EX.allies = [];
    EX.storyBuffs = { atkMul: 1, defMul: 1, spdMul: 1, regen: 0 };

    const activeIds = st.activeAllies.slice(0, 2);
    const avgLv = Math.max(
      12,
      Math.round((global.S.team || []).reduce((a, id) => a + (global.owned ? global.owned(id).lv : 10), 0) / Math.max(1, (global.S.team || []).length))
    );

    activeIds.forEach((nid, idx) => {
      const npc = getNpcById(nid);
      if (!npc || typeof global.exMakeUnit !== 'function') return;
      const petObj = (global.PET_BY_ID && global.PET_BY_ID[npc.petId]) || (global.PETS && global.PETS[0]);
      if (!petObj) return;
      const lv = Math.max(npc.level || 18, avgLv + 2);
      const stage = Math.min(petObj.stages.length - 1, Math.max(1, (npc.skinStage || 2) - 1));
      const star = npc.skinStage >= 4 ? 3 : npc.skinStage >= 3 ? 2 : 1;
      const u = global.exMakeUnit('player', petObj.id, lv, stage, star, EX.x + (idx === 0 ? 72 : -72), EX.y + 42, false);
      u.isAllyNpc = true;
      u.npc = npc;
      u.allyLabel = `🤝 ${npc.name}`;
      u.maxHp = Math.round(u.maxHp * 1.45);
      u.hp = u.maxHp;
      u.atk = Math.round(u.atk * 1.15);
      EX.allies.push(u);

      // Apply authentic story companion passives!
      if (npc.id === 'npc_01_xich_diem') EX.storyBuffs.atkMul += 0.20;
      else if (npc.id === 'npc_02_lam_tich') EX.storyBuffs.defMul += 0.18;
      else if (npc.id === 'npc_03_thanh_diep') EX.storyBuffs.regen += 0.025;
      else if (npc.id === 'npc_04_tu_dien') EX.storyBuffs.spdMul += 0.20;
      else if (npc.id === 'npc_06_kim_ly') { EX.storyBuffs.atkMul += 0.15; EX.storyBuffs.defMul += 0.15; }
      else EX.storyBuffs.atkMul += 0.10;
    });
  }

  function updateStoryLoop(EX, dt) {
    if (!EX) return;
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

  function drawNpcEntity(ctx, n, time) {
    const st = ensureStoryState();
    const isEnemy = n.faction === 'enemy';
    const isNeutral = n.faction === 'neutral';
    const defeated = st && st.defeated.includes(n.id);
    const recruited = st && st.recruited.includes(n.id);
    const active = st && st.activeAllies.includes(n.id);

    const size = 86;
    const groundY = n.y + 28;
    const img = getNpcImg(n);
    const bob = Math.sin(time * 3 + n.tx) * 2.5;
    const topY = groundY - size * 0.88 + bob;

    ctx.save();
    const ringCol = isEnemy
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
    const badge = isEnemy
      ? (defeated ? '✅ Đã phá Ấn' : '⚔️ PHE ĐỊCH')
      : isNeutral ? '🌟 THỦ HỘ'
      : active ? '⭐ ĐANG RA TRẬN' : recruited ? '🤝 Đồng minh' : '❗ CỐT TRUYỆN';

    ctx.textAlign = 'center';
    ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(0,0,0,.88)';
    ctx.font = '900 10px system-ui';
    ctx.strokeText(badge, n.x, topY - 16);
    ctx.fillStyle = isEnemy ? '#fda4af' : isNeutral ? '#fde047' : '#86efac';
    ctx.fillText(badge, n.x, topY - 16);

    ctx.font = '1000 11.5px system-ui';
    ctx.strokeText(`${n.name} (Lv.${n.level})`, n.x, topY - 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`${n.name} (Lv.${n.level})`, n.x, topY - 3);
    ctx.restore();
  }

  function drawAllyNpcUnit(ctx, ally, time) {
    if (ally.dead) return;
    if (typeof global.drawExUnit === 'function') global.drawExUnit(ctx, ally, time);
    // Draw small companion name banner above partner beast!
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '1000 10px system-ui';
    ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(0,0,0,.85)';
    ctx.strokeText(ally.allyLabel || '🤝 Đồng hành', ally.x, ally.y - 78);
    ctx.fillStyle = '#67e8f9';
    ctx.fillText(ally.allyLabel || '🤝 Đồng hành', ally.x, ally.y - 78);
    ctx.restore();
  }

  // Trigger a real scaled Boss Duel against an Enemy / Guardian NPC!
  function startNpcDuel(npc) {
    const EX = global.EX;
    if (!EX || typeof global.exMakeUnit !== 'function') return;
    if (typeof global.closeModal === 'function') global.closeModal();

    const petObj = (global.PET_BY_ID && global.PET_BY_ID[npc.petId]) || (global.PETS && global.PETS[0]);
    const avgLv = Math.max(10, Math.round((global.S.team || []).reduce((a, id) => a + (global.owned ? global.owned(id).lv : 10), 0) / Math.max(1, (global.S.team || []).length)));
    const bossLv = Math.max(npc.level || 15, avgLv + (npc.tier && String(npc.tier).includes('4') ? 6 : 3));
    const stage = Math.min(petObj.stages.length - 1, Math.max(1, (npc.skinStage || 2) - 1));
    const star = npc.skinStage >= 4 ? 3 : 2;
    const boss = global.exMakeUnit('enemy', petObj.id, bossLv, stage, star, npc.x + 88, npc.y + 18, true);
    boss.isBoss = true;
    boss.isRare = true;
    boss.storyNpcId = npc.id;
    boss.storyNpcName = npc.name;
    boss.pack = [boss];
    EX.wilds.push(boss);
    EX.engagedPack = [boss];
    boss.engaged = true;
    const act = global.exActive && global.exActive();
    if (act) act.engaged = true;

    EX.banner = `⚔️ ĐỐI ĐẦU ${npc.name.toUpperCase()} — PHÁ VÔ HỒN ẤN!`;
    EX.bannerT = 2.8;
    if (global.AudioSys) global.AudioSys.sfx('crit');
    if (global.updateExButtons) global.updateExButtons();
  }

  // Called automatically when any wild/boss enemy dies in exKill!
  function onEnemyDefeated(u) {
    if (!u || !u.storyNpcId) return;
    const st = ensureStoryState();
    const npc = getNpcById(u.storyNpcId);
    if (!st || !npc) return;

    if (!st.defeated.includes(npc.id)) {
      st.defeated.push(npc.id);
      st.dongTam = Math.min(100, (st.dongTam || 50) + 8);
      const maxCh = Math.max(...(npc.chapters || [1]));
      if (maxCh >= st.chapter && st.chapter < 12) st.chapter = Math.min(12, maxCh + 1);
      // Auto-grant chapter ally unlock when beating early chapter bosses
      const unlockByBoss = {
        npc_30_loi_thiet: 'npc_01_xich_diem',
        npc_21_viem_khoc: 'npc_02_lam_tich',
        npc_22_xich_nha: 'npc_03_thanh_diep',
        npc_28_thien_loi_gia: 'npc_04_tu_dien',
        npc_25_huyen_ta: 'npc_06_kim_ly',
      };
      const unlockedAlly = unlockByBoss[npc.id];
      if (unlockedAlly && !st.recruited.includes(unlockedAlly)) st.recruited.push(unlockedAlly);
      if (global.grantRewards) {
        global.grantRewards({ gems: 120, gold: 3000, essence: 45, orbs: 4 });
      }
      if (global.save) global.save();
      if (global.renderRes) global.renderRes();
    }

    if (global.EX) {
      global.EX.banner = `🏆 ĐÃ PHÁ ẤN ${npc.name.toUpperCase()}! (+8 Đồng Tâm)`;
      global.EX.bannerT = 3.2;
    }

    // Show Defeat Dialogue / Story Choice cutscene!
    setTimeout(() => {
      if (global.EX) openNpcDialogue(npc, true);
    }, 650);
  }

  function makeStoryChoice(npcId, optIdx) {
    const st = ensureStoryState();
    const npc = getNpcById(npcId);
    if (!st || !npc || !npc.storyChoice) return;
    const opt = npc.storyChoice.options[optIdx];
    if (!opt) return;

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

  function toggleCompanion(npcId) {
    const st = ensureStoryState();
    const npc = getNpcById(npcId);
    if (!st || !npc) return;
    if (!st.recruited.includes(npcId)) st.recruited.push(npcId);
    const i = st.activeAllies.indexOf(npcId);
    if (i >= 0) {
      st.activeAllies.splice(i, 1);
      if (global.toast) global.toast(`📤 ${npc.name} đã tạm nghỉ tại doanh trại.`);
    } else {
      if (st.activeAllies.length >= 2) st.activeAllies.shift();
      st.activeAllies.push(npcId);
      if (global.toast) global.toast(`🤝 ${npc.name} & ${npc.partner} đã xuất trận sát cánh cùng bạn!`);
    }
    if (global.save) global.save();
    if (global.EX) spawnActiveAllies(global.EX);
  }

  function openNpcDialogue(npc, postDefeat = false) {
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
    const active = st.activeAllies.includes(npc.id);

    const factionBadge = isEnemy
      ? '<span style="background:#dc2626;color:#fff;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:900">⚔️ PHE ĐỊCH · ĐẾ QUỐC VÔ HỒN</span>'
      : isAlly
      ? '<span style="background:#059669;color:#fff;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:900">🛡️ PHE TA · ĐỒNG MINH</span>'
      : '<span style="background:#d97706;color:#fff;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:900">🌟 THỦ HỘ CỔ ĐẠI · TRUNG LẬP</span>';

    const d = npc.dialogues || {};
    let line = d.intro || 'Chào người mang Thiên Khế.';
    if (postDefeat || defeated) line = d.defeat || d.freed || d.climax || line;
    else if (recruited && (d.join || d.camp)) line = d.join || d.camp;

    let actionHtml = '';
    if (npc.storyChoice && (!isEnemy || defeated || postDefeat)) {
      const ch = npc.storyChoice;
      actionHtml += `<div style="margin:10px 0;padding:10px;border-radius:10px;background:rgba(168,85,247,.14);border:1px solid rgba(192,132,252,.45)">
        <div style="font-size:12px;font-weight:900;color:#e9d5ff;margin-bottom:6px">${ch.prompt}</div>
        ${ch.options.map((o, idx) => `<button class="btn" style="width:100%;margin-top:5px;text-align:left;font-size:11.5px" onclick="StorySys.makeChoice('${npc.id}',${idx})">${o.label}</button>`).join('')}
      </div>`;
    }

    if (isEnemy) {
      actionHtml += `<button class="btn pink" style="width:100%;margin-top:6px" onclick="StorySys.duel('${npc.id}')">⚔️ ${defeated ? 'Tái đấu Phá Ấn' : 'Khiêu chiến & Phá Vô Hồn Ấn!'}</button>`;
    } else if (isAlly) {
      actionHtml += `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px">
          <button class="btn" onclick="StorySys.toggleCompanion('${npc.id}');closeModal()">${active ? '📤 Tạm cất đồng hành' : '🤝 Cho ra trận cùng!'}</button>
          <button class="btn ghost" onclick="StorySys.supportHeal('${npc.id}')">💚 Nhờ hỗ trợ hồi đội</button>
        </div>`;
    } else {
      actionHtml += `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px">
          <button class="btn" onclick="StorySys.duel('${npc.id}')">⚔️ Thử thách danh dự</button>
          <button class="btn ghost" onclick="StorySys.toggleCompanion('${npc.id}');closeModal()">${active ? '📤 Rời trận' : '🌟 Mời trợ chiến'}</button>
        </div>`;
    }

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <div>
          ${factionBadge}
          <h3 style="margin:5px 0 2px;font-size:16px;color:#fff">${npc.name}</h3>
          <div style="font-size:11px;color:#94a3b8">${npc.role} • Bậc ${npc.tier} • Lv.${npc.level}</div>
        </div>
        <button class="ctlBtn" onclick="closeModal()">✕</button>
      </div>
      <div style="padding:10px 12px;border-radius:10px;background:rgba(15,23,42,.85);border-left:3px solid ${isEnemy ? '#ef4444' : isAlly ? '#22c55e' : '#facc15'};font-size:13px;line-height:1.55;color:#f1f5f9;margin-bottom:10px">
        “${line}”
      </div>
      <div style="font-size:11.5px;color:#cbd5e1;background:rgba(255,255,255,.05);padding:8px 10px;border-radius:8px;line-height:1.5">
        🐾 <b>Linh Thú:</b> ${npc.partner} (${npc.element})<br>
        ${npc.passive ? `✨ <b>Nội tại đồng hành:</b> ${npc.passive}<br>` : ''}
        ${npc.skill ? `⚡ <b>Kỹ năng:</b> ${npc.skill}` : ''}
        ${npc.mechanic ? `🔥 <b>Cơ chế Boss:</b> ${npc.mechanic}` : ''}
      </div>
      ${actionHtml}
      <button class="btn ghost" style="width:100%;margin-top:6px" onclick="closeModal()">Đóng</button>
    `;
    wrap.classList.add('on');
  }

  function supportHeal(npcId) {
    const npc = getNpcById(npcId);
    if (global.EX) {
      global.EX.pets.forEach((p) => { p.dead = false; p.hp = p.maxHp; p.shield = Math.round(p.maxHp * 0.25); });
      global.EX.energy = Math.min(100, (global.EX.energy || 0) + 35);
      if (global.renderExPets) global.renderExPets();
      if (global.toast) global.toast(`💚 ${npc ? npc.name : 'Đồng minh'} đã hồi 100% Máu + Khiên + 35 Năng lượng!`);
    }
    if (global.closeModal) global.closeModal();
  }

  async function warpToNpc(npcId) {
    const npc = getNpcById(npcId);
    if (!npc || !global.EX) return;
    if (global.closeModal) global.closeModal();
    if (global.EX.region.id !== npc.region && typeof global.startExplore === 'function') {
      await global.startExplore(npc.region, 0);
    }
    const T = global.EX_TILE || 64;
    const found = (global.EX.npcs || []).find((n) => n.id === npcId);
    const tx = found ? found.tx : npc.pos[0];
    const ty = found ? found.ty : npc.pos[1];
    global.EX.cave = null;
    global.EX.x = (tx + 0.5) * T;
    global.EX.y = (ty + 1.4) * T;
    global.EX.engagedPack = null;
    if (global.EX.allies) global.EX.allies.forEach((a, i) => { a.x = global.EX.x + (i ? 60 : -60); a.y = global.EX.y + 30; });
    if (global.toast) global.toast(`🧭 Đã dịch chuyển đến gặp ${npc.name}!`);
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
          🤝 <b>Đang Ra Trận:</b> ${st.activeAllies.map((id) => (getNpcById(id) || {}).name).filter(Boolean).join(', ') || 'Chưa chọn'}
        </div>
        <div style="max-height:310px;overflow-y:auto;display:flex;flex-direction:column;gap:6px">
          ${data.chapters.map((c) => {
            const done = c.ch < st.chapter;
            const cur = c.ch === st.chapter;
            const chNpc = data.npcs.find((n) => (n.chapters || []).includes(c.ch) && n.region === c.region) || data.npcs[0];
            return `<div style="padding:8px 10px;border-radius:9px;background:${cur ? 'rgba(56,189,248,.14)' : 'rgba(255,255,255,.04)'};border:1px solid ${cur ? '#38bdf8' : 'rgba(255,255,255,.08)'};font-size:11.5px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <b style="color:${done ? '#4ade80' : cur ? '#ffd34d' : '#e2e8f0'}">${done ? '✅' : cur ? '🔥' : '📜'} Ch.${c.ch}: ${c.title}</b>
                <button class="btn ghost" style="padding:3px 8px;font-size:10.5px" onclick="StorySys.warp('${chNpc.id}')">🧭 Bay tới</button>
              </div>
              <div style="color:#94a3b8;margin-top:3px">Boss: ${c.boss} • ${c.mechanic}</div>
            </div>`;
          }).join('')}
        </div>`;
    } else if (tab === 'allies') {
      body = `<div style="max-height:340px;overflow-y:auto;display:flex;flex-direction:column;gap:6px">
        ${allies.map((n) => {
          const active = st.activeAllies.includes(n.id);
          return `<div style="padding:8px 10px;border-radius:9px;background:${active ? 'rgba(34,197,94,.14)' : 'rgba(255,255,255,.04)'};border:1px solid ${active ? '#22c55e' : 'rgba(255,255,255,.08)'};font-size:11.5px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <div><b style="color:#fff">${n.name}</b> <span style="color:#86efac;font-size:10px">Bậc ${n.tier} • Lv.${n.level}</span></div>
              <div style="display:flex;gap:4px">
                <button class="btn" style="padding:3px 7px;font-size:10px" onclick="StorySys.toggleCompanion('${n.id}');StorySys.openJournal('allies')">${active ? '⭐ Đang trận' : '🤝 Ra trận'}</button>
                <button class="btn ghost" style="padding:3px 7px;font-size:10px" onclick="StorySys.warp('${n.id}')">🧭</button>
              </div>
            </div>
            <div style="color:#94a3b8;margin-top:2px">🐾 ${n.partner} • ${n.passive || n.role}</div>
          </div>`;
        }).join('')}
      </div>`;
    } else {
      body = `<div style="max-height:340px;overflow-y:auto;display:flex;flex-direction:column;gap:6px">
        ${others.map((n) => {
          const def = st.defeated.includes(n.id);
          const isE = n.faction === 'enemy';
          return `<div style="padding:8px 10px;border-radius:9px;background:rgba(255,255,255,.04);border:1px solid ${isE ? 'rgba(239,68,68,.35)' : 'rgba(250,204,21,.35)'};font-size:11.5px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <div><b style="color:${isE ? '#fda4af' : '#fde047'}">${isE ? '⚔️' : '🌟'} ${n.name}</b> <span style="color:#cbd5e1;font-size:10px">Lv.${n.level} ${def ? '✅' : ''}</span></div>
              <button class="btn ghost" style="padding:3px 8px;font-size:10px" onclick="StorySys.warp('${n.id}')">🧭 Săn tìm</button>
            </div>
            <div style="color:#94a3b8;margin-top:2px">${n.role} • 🐾 ${n.partner}</div>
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
    duel: (id) => startNpcDuel(getNpcById(id)),
    onEnemyDefeated,
    makeChoice: makeStoryChoice,
    toggleCompanion,
    supportHeal,
    warp: warpToNpc,
    openJournal: openStoryJournal,
  };
})(window);
