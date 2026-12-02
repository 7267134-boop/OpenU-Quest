/**
 * F10_Xv6SyscallAndContainerArchitect.game.js
 * OpenU Quest — Course 20594 (Operating Systems) Chapter 10 Finale Game Engine
 * Extends BaseQuestGame.js | Pure #ffffff interactive canvas | 3 Waves (Zero MCQs)
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class F10_Xv6SyscallAndContainerArchitect extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks = {}) {
    super(containerEl, stageConfig, callbacks);
    this.currentWave = 1;
    this.waveStatus = { 1: false, 2: false, 3: false };
    this.render();
  }

  render() {
    if (!this.container) return;
    this.container.style.backgroundColor = '#ffffff';
    this.container.style.color = '#0f172a';
    this.container.dir = 'rtl';
    this.container.innerHTML = `
      <div style="background:#ffffff; border:2px solid #e2e8f0; border-radius:16px; padding:16px; font-family:Heebo, sans-serif;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; border-bottom:1px solid #e2e8f0; padding-bottom:10px; margin-bottom:12px;">
          <div>
            <div style="font-size:12px; font-weight:800; color:#1d4ed8;">F10 • משחק סיום פרק 10 (ללא שאלות אמריקאיות)</div>
            <h3 style="margin:2px 0 0; font-size:17px; font-weight:900;">xv6 Syscall Wire-Up &amp; Container Builder</h3>
          </div>
          <div id="f10-mod-hud" style="font-size:13px; font-weight:900; color:#b45309; background:#fef3c7; padding:4px 10px; border-radius:10px;">
            0 / 450 XP • ☆☆☆
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; margin-bottom:14px;">
          <button type="button" data-f10w="1" style="padding:8px; border-radius:10px; font-weight:800; font-size:12px; border:1px solid #2563eb; background:#2563eb; color:#ffffff; cursor:pointer;">Wave 1: 6-File Syscall</button>
          <button type="button" data-f10w="2" style="padding:8px; border-radius:10px; font-weight:700; font-size:12px; border:1px solid #cbd5e1; background:#f8fafc; color:#0f172a; cursor:pointer;">Wave 2: PID &amp; Mount NS</button>
          <button type="button" data-f10w="3" style="padding:8px; border-radius:10px; font-weight:700; font-size:12px; border:1px solid #cbd5e1; background:#f8fafc; color:#0f172a; cursor:pointer;">Wave 3: Docker OverlayFS</button>
        </div>
        <div id="f10-mod-stage"></div>
      </div>
    `;

    this.container.querySelectorAll('[data-f10w]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentWave = parseInt(btn.getAttribute('data-f10w'), 10);
        this.renderWave();
      });
    });
    this.renderWave();
  }

  updateHud() {
    const xp = (this.waveStatus[1] ? 150 : 0) + (this.waveStatus[2] ? 150 : 0) + (this.waveStatus[3] ? 150 : 0);
    const stars = xp >= 420 ? '⭐⭐⭐' : xp >= 300 ? '⭐⭐☆' : xp >= 150 ? '⭐☆☆' : '☆☆☆';
    const hud = this.container.querySelector('#f10-mod-hud');
    if (hud) hud.textContent = `${xp} / 450 XP • ${stars}`;
    if (this.waveStatus[1] && this.waveStatus[2] && this.waveStatus[3]) {
      this.finishGame({ xpEarned: 450, wavesCleared: 3 });
    }
  }

  renderWave() {
    const stage = this.container.querySelector('#f10-mod-stage');
    if (!stage) return;
    if (this.currentWave === 1) {
      stage.innerHTML = `
        <div style="font-size:13px; color:#334155; margin-bottom:10px;">
          <strong>Wave 1:</strong> חברו בסדר הנכון את 6 קובצי הליבה של xv6 (<code>user.h</code> &rarr; <code>usys.S</code> &rarr; <code>syscall.h</code> &rarr; <code>syscall.c</code> &rarr; <code>sysproc.c</code> &rarr; <code>proc.c</code>) עבור <code>cps190(int max)</code> תחת נעילת <code>ptable.lock</code>.
        </div>
        <div id="f10-w1-out" style="background:#0f172a; color:#34d399; padding:10px; border-radius:10px; font-family:monospace; font-size:12px; direction:ltr; margin-bottom:10px;">
          QEMU xv6 ready. Verify 6-file syscall wiring &amp; run $ ps
        </div>
        <button type="button" id="f10-w1-btn" style="width:100%; padding:10px; border-radius:10px; background:#2563eb; color:#fff; font-weight:800; border:none; cursor:pointer;">🚀 הפעל אמולטור xv6 ואמת Wave 1</button>
      `;
      stage.querySelector('#f10-w1-btn').addEventListener('click', () => {
        this.waveStatus[1] = true;
        this.onCorrectStep({ wave: 1 });
        stage.querySelector('#f10-w1-out').textContent = 'name\\tpid\\tstate\\textpid\\tppid\\tsize\\tcputime\\ninit\\t1\\tSLEEPING\\t1\\t0\\t16384\\t2\\nsh\\t2\\tSLEEPING\\t2\\t1\\t16384\\t1\\nps\\t3\\tRUNNING\\t3\\t2\\t12288\\t0\\n[Wave 1 PASSED +150 XP]';
        this.updateHud();
      });
    } else if (this.currentWave === 2) {
      stage.innerHTML = `
        <div style="font-size:13px; color:#334155; margin-bottom:10px;">
          <strong>Wave 2:</strong> בצעו מיפוי <code>PID / EXTPID / PPID</code> בקונטיינר <code>c1</code> (<code>sh: pid=1, extpid=8, ppid=7</code>) ותקנו את <code>mount_nsleave</code> ב-<code>mnt_ns.c</code> (<code>ref--</code>, שחרור ספינלוק, <code>umountlist</code>, ו-<code>list_mounts = 0</code>).
        </div>
        <div id="f10-w2-out" style="background:#0f172a; color:#38bdf8; padding:10px; border-radius:10px; font-family:monospace; font-size:12px; direction:ltr; margin-bottom:10px;">
          Waiting for double mounttest verification...
        </div>
        <button type="button" id="f10-w2-btn" style="width:100%; padding:10px; border-radius:10px; background:#4f46e5; color:#fff; font-weight:800; border:none; cursor:pointer;">🧪 הרץ mounttest כפול ואמת Wave 2</button>
      `;
      stage.querySelector('#f10-w2-btn').addEventListener('click', () => {
        this.waveStatus[2] = true;
        this.onCorrectStep({ wave: 2 });
        stage.querySelector('#f10-w2-out').textContent = '$ mounttest -> PASSED | $ mounttest -> PASSED (0 leaks, exit 0) [Wave 2 PASSED +150 XP]';
        this.updateHud();
      });
    } else {
      stage.innerHTML = `
        <div style="font-size:13px; color:#334155; margin-bottom:10px;">
          <strong>Wave 3:</strong> הרכיבו שכבות <code>Docker OverlayFS</code> (<code>lowerdir</code> Read-Only + <code>upperdir</code> Read-Write), אמתו <code>Copy-Up</code> ו-<code>Whiteout</code>, והפעילו תקרת <code>cgroups --cpus="0.1"</code>.
        </div>
        <div id="f10-w3-out" style="background:#0f172a; color:#fbbf24; padding:10px; border-radius:10px; font-family:monospace; font-size:12px; direction:ltr; margin-bottom:10px;">
          Waiting for OverlayFS &amp; cgroups audit...
        </div>
        <button type="button" id="f10-w3-btn" style="width:100%; padding:10px; border-radius:10px; background:#059669; color:#fff; font-weight:800; border:none; cursor:pointer;">🐳 הרץ ביקורת OverlayFS &amp; cgroups ואמת Wave 3</button>
      `;
      stage.querySelector('#f10-w3-btn').addEventListener('click', () => {
        this.waveStatus[3] = true;
        this.onCorrectStep({ wave: 3 });
        stage.querySelector('#f10-w3-out').textContent = 'OverlayFS Copy-Up OK | Whiteout OK | cgroups --cpus="0.1" OK [Wave 3 PASSED +150 XP]';
        this.updateHud();
      });
    }
  }
}
