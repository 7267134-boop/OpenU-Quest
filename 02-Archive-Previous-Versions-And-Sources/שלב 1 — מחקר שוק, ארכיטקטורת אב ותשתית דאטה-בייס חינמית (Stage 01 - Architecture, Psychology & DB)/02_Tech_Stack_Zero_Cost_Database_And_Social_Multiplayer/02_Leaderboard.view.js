/**
 * OpenU Quest — Folder 02: Social Leagues, Study Buddies & 9-Chapter Mastery Heatmap View
 * קובץ: src/ui/Leaderboard.view.js
 *
 * תפקיד:
 * מרנדר את מסך הקהילה, הליגות השבועיות (Bronze -> Kernel Master),
 * ניהול חברים לפי קוד חבר (YAIR-20594), שליחת דחיפות עידוד (Nudge),
 * והשוואת מפת שליטה ב-9 פרקי הקורס מערכות הפעלה (20594) מול חברים לקורס.
 */

export class LeaderboardView {
  constructor(containerEl, { onStartDuel, onAddFriend, onSendNudge }) {
    this.container = containerEl;
    this.onStartDuel = onStartDuel;
    this.onAddFriend = onAddFriend;
    this.onSendNudge = onSendNudge;
  }

  render({ profile, leaderboardRows, selectedFriend, courseChapters }) {
    if (!this.container) return;

    const rowsHtml = leaderboardRows
      .map((row, idx) => {
        const rank = idx + 1;
        const isPromotion = rank <= 5;
        const isMe = row.friend_code === profile.friendCode;
        return `
          <tr class="border-b border-slate-100 transition hover:bg-sky-50/60 ${isMe ? 'bg-sky-50 font-bold' : ''}">
            <td class="py-3 px-3 text-center">
              <span class="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold ${
                rank === 1
                  ? 'bg-amber-400 text-slate-950'
                  : rank === 2
                  ? 'bg-slate-300 text-slate-900'
                  : rank === 3
                  ? 'bg-amber-600 text-white'
                  : isPromotion
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-600'
              }">${rank}</span>
            </td>
            <td class="py-3 px-3">
              <div class="flex items-center gap-2">
                <span class="text-slate-900">${row.username}</span>
                <span class="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600" dir="ltr">${row.friend_code}</span>
              </div>
            </td>
            <td class="py-3 px-3 text-center">
              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-50 text-orange-700 border border-orange-200">
                🔥 ${row.streak_days} ימים
              </span>
            </td>
            <td class="py-3 px-3 text-center font-mono font-bold text-sky-700" dir="ltr">
              ${row.weekly_xp.toLocaleString()} XP
            </td>
            <td class="py-3 px-3 text-left">
              ${
                !isMe
                  ? `<div class="inline-flex gap-1.5">
                       <button data-duel-friend="${row.friend_code}" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700">⚔️ דו-קרב</button>
                       <button data-nudge-friend="${row.friend_code}" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 hover:bg-amber-200">👋 עידוד</button>
                     </div>`
                  : `<span class="text-xs font-bold text-emerald-700">אתה (מחובר)</span>`
              }
            </td>
          </tr>
        `;
      })
      .join('');

    this.container.innerHTML = `
      <div class="space-y-6" dir="rtl">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h3 class="text-lg font-extrabold text-slate-900">ליגת הקורס השבועית — מערכות הפעלה (20594)</h3>
              <p class="text-sm text-slate-600">5 הראשונים עולים לליגת העל (Kernel Master Ring 0) בסוף השבוע</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-slate-500">הקוד האישי שלך:</span>
              <code class="px-3 py-1 rounded-lg bg-sky-50 border border-sky-200 text-sky-800 font-mono font-bold" dir="ltr">${profile.friendCode}</code>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-right">
              <thead class="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                <tr>
                  <th class="py-2.5 px-3 text-center">דירוג</th>
                  <th class="py-2.5 px-3">סטודנט וקוד חבר</th>
                  <th class="py-2.5 px-3 text-center">רצף יומי</th>
                  <th class="py-2.5 px-3 text-center">XP שבועי</th>
                  <th class="py-2.5 px-3 text-left">פעולות חברתיות</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }
}
