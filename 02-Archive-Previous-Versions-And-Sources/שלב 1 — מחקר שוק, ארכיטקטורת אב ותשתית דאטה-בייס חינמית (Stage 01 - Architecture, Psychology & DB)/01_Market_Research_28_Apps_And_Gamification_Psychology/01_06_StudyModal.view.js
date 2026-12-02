// src/ui/StudyModal.view.js
// ============================================================================
// OpenU Quest — 3-Mode Bite-Sized Concept Card View (4-8 Lines Standard)
// Modes: 'eyelevel' (בגובה העיניים) | 'formal' (פורמלי) | 'exam_tip' (דגש למבחן)
// Includes RemNote-style Deep Link to Yair's chapter_1.html..chapter_10.html
// and Brainscape 1-5 Confidence Rating
// ============================================================================

export class StudyModalView {
  constructor(containerEl, onStartQuestStage, onConfidenceRate) {
    this.container = containerEl;
    this.onStartQuestStage = onStartQuestStage;
    this.onConfidenceRate = onConfidenceRate;
    this.activeMode = 'eyelevel';
  }

  setMode(mode) {
    this.activeMode = mode;
    if (this.currentSubchapter) {
      this.render(this.currentSubchapter);
    }
  }

  render(subchapterData) {
    this.currentSubchapter = subchapterData;
    const card = (subchapterData.studyCards || []).find(c => c.mode === this.activeMode)
              || (subchapterData.studyCards || [])[0]
              || { title: subchapterData.title, content: '' };

    this.container.innerHTML = `
      <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4" dir="rtl">
        <div class="flex items-center justify-between">
          <span class="px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-extrabold">${subchapterData.subchapterId} — ${subchapterData.title}</span>
          <a href="${subchapterData.sourceUrl || '#'}" target="_blank" rel="noopener" class="text-xs font-bold text-sky-600 underline">
            קפוץ לפסקה ב-${subchapterData.sourceHtmlFile || 'אתר הסיכום'}
          </a>
        </div>
        <h3 class="text-base font-black text-slate-900">${card.title || subchapterData.title}</h3>
        <p class="text-sm text-slate-800 leading-relaxed">${card.content}</p>
      </div>
    `;
  }
}
