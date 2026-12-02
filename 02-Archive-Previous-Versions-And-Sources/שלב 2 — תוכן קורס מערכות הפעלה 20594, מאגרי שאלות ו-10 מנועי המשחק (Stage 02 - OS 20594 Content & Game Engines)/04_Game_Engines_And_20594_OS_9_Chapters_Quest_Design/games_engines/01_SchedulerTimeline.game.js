/**
 * 01_SchedulerTimeline.game.js (G01)
 * מתזמן הציר — תזמון מעבד (FCFS, SJF, SRTF, Round Robin) ותזמון זרוע דיסק (SSTF, SCAN, C-SCAN)
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class SchedulerTimelineGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.selectedIds = [];
    this.render();
  }

  render() {
    const tasks = this.config.tasks || [];
    const selectedTasks = this.selectedIds.map(id => tasks.find(t => t.id === id)).filter(Boolean);
    const remainingTasks = tasks.filter(t => !this.selectedIds.includes(t.id));

    let curTime = 0;
    let totalWait = 0;
    const timelineHtml = selectedTasks.map(t => {
      const start = curTime;
      const end = curTime + t.burst;
      totalWait += start;
      curTime = end;
      return `<div class="px-3 py-2 rounded-xl text-white font-bold text-xs shadow-sm flex flex-col items-center" style="background:${t.color || '#0284c7'}; min-width:80px;">
        <span>${t.name}</span>
        <span class="font-mono text-[11px] opacity-90" dir="ltr">[${start}..${end}]</span>
      </div>`;
    }).join('');

    const avgWait = selectedTasks.length ? (totalWait / selectedTasks.length).toFixed(1) : '0.0';

    this.container.innerHTML = `
      <div class="space-y-4">
        <div class="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-slate-800 text-sm">${this.config.description || ''}</div>
        <div class="p-4 rounded-xl bg-white border-2 border-dashed border-slate-300 min-h-[84px] flex flex-wrap items-center gap-2">
          ${timelineHtml || '<span class="text-slate-400 text-sm">לחץ על התהליכים/הצילינדרים למטה לפי סדר התזמון האופטימלי...</span>'}
        </div>
        <div class="flex items-center justify-between text-xs font-bold text-slate-600 bg-slate-100 px-3 py-2 rounded-lg">
          <span>נבחרו: ${selectedTasks.length} / ${tasks.length}</span>
          <span dir="ltr">Avg Wait / Seek Metric: ${avgWait}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${remainingTasks.map(t => `
            <button data-task-id="${t.id}" class="sched-pick-btn p-3 rounded-xl border border-slate-200 bg-white hover:bg-sky-50 hover:border-sky-300 text-right transition flex items-center justify-between shadow-sm">
              <span class="font-bold text-slate-800 text-sm">${t.name}</span>
              <span class="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700" dir="ltr">Cost: ${t.burst}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    this.container.querySelectorAll('.sched-pick-btn').forEach(btn => {
      btn.addEventListener('click', () => this.pickTask(btn.getAttribute('data-task-id')));
    });
  }

  pickTask(taskId) {
    const expectedId = (this.config.optimalOrder || [])[this.selectedIds.length];
    if (expectedId && taskId !== expectedId) {
      this.mistakesCount++;
      this.onMistake({ reason: 'סדר תזמון לא אופטימלי בשלב זה — בדוק את עלות הריצה/המרחק הקצר ביותר!' });
      return;
    }
    this.selectedIds.push(taskId);
    this.onCorrectStep();
    this.render();
    if (this.selectedIds.length === (this.config.tasks || []).length) {
      this.finishGame({ explanation: this.config.explanation });
    }
  }
}
