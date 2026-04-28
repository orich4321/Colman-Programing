// ── State ──────────────────────────────────────────────────
let progress = {};
let allWeeks = [];

// ── Boot ───────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', async () => {
  progress = await fetch('/api/progress').then(r => r.json());

  const page = location.pathname.endsWith('week.html') ? 'week' : 'dashboard';
  if (page === 'dashboard') {
    await loadDashboard();
  } else {
    const params = new URLSearchParams(location.search);
    const w = parseInt(params.get('w'));
    const t = params.get('t');
    await loadWeekPage(w, t);
  }
});

// ── Progress helpers ────────────────────────────────────────
async function saveProgress() {
  await fetch('/api/progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(progress)
  });
}

function getTopicProgress(weekNum, topicId) {
  const key = `week_${weekNum}`;
  return progress[key]?.[topicId] || { read: false, quiz: false, exercise: false };
}

async function markTopicStep(weekNum, topicId, step) {
  const key = `week_${weekNum}`;
  if (!progress[key]) progress[key] = {};
  if (!progress[key][topicId]) progress[key][topicId] = { read: false, quiz: false, exercise: false };
  progress[key][topicId][step] = true;
  await saveProgress();
}

function weekStats(weekData, weekNum) {
  let done = 0, total = 0;
  for (const topic of weekData.topics) {
    const p = getTopicProgress(weekNum, topic.id);
    if (p.read) done++;
    if (p.quiz) done++;
    if (p.exercise) done++;
    total += 3;
  }
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

// ── Dashboard ───────────────────────────────────────────────
async function loadDashboard() {
  const weekNums = Array.from({ length: 13 }, (_, i) => i + 1);
  allWeeks = await Promise.all(weekNums.map(n =>
    fetch(`/content/week${n}.json`).then(r => r.json()).catch(() => null)
  ));

  let totalDone = 0, totalAll = 0;
  document.getElementById('total-topics').textContent =
    allWeeks.reduce((s, w) => s + (w?.topics?.length || 0), 0);

  const grid = document.getElementById('weeks-grid');
  grid.innerHTML = '';

  allWeeks.forEach((week, i) => {
    if (!week) return;
    const n = i + 1;
    const stats = weekStats(week, n);
    totalDone += stats.done;
    totalAll += stats.total;

    let badgeClass = 'badge-todo', badgeText = 'לא התחלתי';
    if (stats.pct === 100) { badgeClass = 'badge-done'; badgeText = 'הושלם ✓'; }
    else if (stats.pct > 0) { badgeClass = 'badge-progress'; badgeText = 'בתהליך'; }

    const card = document.createElement('div');
    card.className = `card ${stats.pct === 100 ? 'done' : stats.pct > 0 ? 'in-progress' : ''}`;
    card.innerHTML = `
      <div class="flex align-center justify-between">
        <span class="card-title">שבוע ${n} — ${week.title}</span>
        <span class="badge ${badgeClass}">${badgeText}</span>
      </div>
      <div class="card-meta">${week.topics.length} נושאים</div>
      <div class="progress-wrap">
        <div class="progress-fill" style="width:${stats.pct}%"></div>
      </div>
      <div class="text-muted" style="font-size:12px;margin-top:4px;">${stats.pct}%</div>
    `;
    card.onclick = () => location.href = `week.html?w=${n}`;
    grid.appendChild(card);
  });

  const overallPct = totalAll ? Math.round((totalDone / totalAll) * 100) : 0;
  document.getElementById('overall-pct').textContent = overallPct + '%';
  document.getElementById('overall-bar').style.width = overallPct + '%';

  document.getElementById('btn-continue').onclick = () => {
    for (let i = 0; i < allWeeks.length; i++) {
      const w = allWeeks[i];
      if (!w) continue;
      const n = i + 1;
      for (const topic of w.topics) {
        const p = getTopicProgress(n, topic.id);
        if (!p.read || !p.quiz || !p.exercise) {
          location.href = `week.html?w=${n}&t=${topic.id}`;
          return;
        }
      }
    }
    alert('כל הכבוד! השלמת את כל הנושאים 🎉');
  };
}

// ── Week Page ───────────────────────────────────────────────
async function loadWeekPage(weekNum, topicId) {
  const week = await fetch(`/content/week${weekNum}.json`).then(r => r.json());
  document.title = `שבוע ${weekNum} — ${week.title}`;
  document.getElementById('btn-print').style.display = 'inline-block';

  const weekView = document.getElementById('week-view');
  weekView.innerHTML = `
    <h1>שבוע ${weekNum} — ${week.title}</h1>
    <p class="text-muted mb-16">${week.description || ''}</p>
    <div id="topics-list"></div>
  `;

  const list = document.getElementById('topics-list');
  for (const topic of week.topics) {
    const p = getTopicProgress(weekNum, topic.id);
    const checks = `
      <div class="check-row">
        <span class="check-item ${p.read ? 'done' : ''}">📖 קריאה</span>
        <span class="check-item ${p.quiz ? 'done' : ''}">❓ חידון</span>
        <span class="check-item ${p.exercise ? 'done' : ''}">💪 תרגיל</span>
      </div>`;
    const card = document.createElement('div');
    card.className = `card ${p.read && p.quiz && p.exercise ? 'done' : ''}`;
    card.innerHTML = `<div class="card-title">${topic.id} — ${topic.title}</div>${checks}`;
    card.onclick = () => loadTopic(weekNum, week, topic);
    list.appendChild(card);
  }

  if (topicId) {
    const topic = week.topics.find(t => t.id === topicId);
    if (topic) loadTopic(weekNum, week, topic);
  }
}

// ── Topic View ──────────────────────────────────────────────
async function loadTopic(weekNum, week, topic) {
  const topicView = document.getElementById('topic-view');
  topicView.innerHTML = '';

  // Header
  const header = document.createElement('div');
  header.innerHTML = `<h2 style="margin-top:24px;margin-bottom:4px;">${topic.id} — ${topic.title}</h2><hr style="border-color:#3e3e3e;margin-bottom:16px;">`;
  topicView.appendChild(header);

  // 1. Explanation
  const expBlock = document.createElement('div');
  expBlock.className = 'section-block';
  expBlock.innerHTML = `<div class="section-label">📖 הסבר</div><div>${topic.explanation}</div>`;
  if (topic.code) {
    expBlock.innerHTML += `<div class="code-block"><pre><code class="language-cpp">${escapeHtml(topic.code)}</code></pre></div>`;
  }
  const readBtn = document.createElement('button');
  readBtn.className = 'btn btn-success mt-16';
  readBtn.textContent = '✓ סימנתי כקרוא';
  readBtn.onclick = async () => {
    await markTopicStep(weekNum, topic.id, 'read');
    expBlock.classList.add('done-block');
    readBtn.disabled = true;
    readBtn.textContent = '✓ קרוא';
    refreshTopicCard(weekNum, topic.id);
  };
  const p = getTopicProgress(weekNum, topic.id);
  if (p.read) { readBtn.disabled = true; readBtn.textContent = '✓ קרוא'; expBlock.classList.add('done-block'); }
  expBlock.appendChild(readBtn);
  topicView.appendChild(expBlock);

  // 2. Quiz
  if (topic.quiz?.length) {
    const quizBlock = document.createElement('div');
    quizBlock.className = 'section-block quiz-block';
    quizBlock.innerHTML = `<div class="section-label">❓ חידון</div>`;
    let correctCount = 0;
    topic.quiz.forEach((q, qi) => {
      const qDiv = document.createElement('div');
      qDiv.style.marginBottom = '16px';
      qDiv.innerHTML = `<p style="font-weight:bold;">${qi + 1}. ${q.question}</p>`;
      q.options.forEach((opt, oi) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.onclick = () => {
          if (btn.dataset.answered) return;
          qDiv.querySelectorAll('.quiz-option').forEach(b => b.dataset.answered = '1');
          if (oi === q.correct) {
            btn.classList.add('correct');
            correctCount++;
            if (correctCount === topic.quiz.length) {
              markTopicStep(weekNum, topic.id, 'quiz');
              quizBlock.classList.add('done-block');
              refreshTopicCard(weekNum, topic.id);
            }
          } else {
            btn.classList.add('wrong');
            qDiv.querySelectorAll('.quiz-option')[q.correct].classList.add('correct');
          }
        };
        qDiv.appendChild(btn);
      });
      quizBlock.appendChild(qDiv);
    });
    topicView.appendChild(quizBlock);
  }

  // 3. Exercise
  if (topic.exercise) {
    const exBlock = document.createElement('div');
    exBlock.className = 'section-block exercise-block';
    const pEx = getTopicProgress(weekNum, topic.id);
    if (pEx.exercise) exBlock.classList.add('done-block');
    exBlock.innerHTML = `
      <div class="section-label">💪 תרגיל</div>
      <p>${topic.exercise.prompt}</p>
    `;
    if (topic.exercise.solution) {
      exBlock.innerHTML += `
        <button class="btn btn-secondary mt-16" onclick="this.nextElementSibling.classList.toggle('visible');this.textContent=this.textContent.includes('הצג')?'🙈 הסתר פתרון':'👁 הצג פתרון'">👁 הצג פתרון</button>
        <div class="solution">
          <div class="code-block"><pre><code class="language-cpp">${escapeHtml(topic.exercise.solution)}</code></pre></div>
        </div>
      `;
    }
    const doneBtn = document.createElement('button');
    doneBtn.className = 'btn btn-success mt-16';
    doneBtn.textContent = pEx.exercise ? '✓ הושלם' : '✓ סיימתי את התרגיל';
    doneBtn.disabled = pEx.exercise;
    doneBtn.onclick = async () => {
      await markTopicStep(weekNum, topic.id, 'exercise');
      exBlock.classList.add('done-block');
      doneBtn.disabled = true;
      doneBtn.textContent = '✓ הושלם';
      refreshTopicCard(weekNum, topic.id);
    };
    exBlock.appendChild(doneBtn);
    topicView.appendChild(exBlock);
  }

  topicView.scrollIntoView({ behavior: 'smooth' });
  document.querySelectorAll('pre code').forEach(el => hljs.highlightElement(el));
}

function refreshTopicCard(weekNum, topicId) {
  // Re-render progress checks on the topic card in the list
  const p = getTopicProgress(weekNum, topicId);
  document.querySelectorAll('#topics-list .card').forEach(card => {
    if (card.querySelector('.card-title')?.textContent.startsWith(topicId)) {
      card.querySelectorAll('.check-item').forEach((ci, i) => {
        const keys = ['read', 'quiz', 'exercise'];
        ci.classList.toggle('done', p[keys[i]]);
      });
      card.classList.toggle('done', p.read && p.quiz && p.exercise);
    }
  });
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
