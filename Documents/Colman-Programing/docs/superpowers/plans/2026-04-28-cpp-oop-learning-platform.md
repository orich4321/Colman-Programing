# C++ OOP Learning Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local interactive learning website for the Colman C++ OOP course with progress tracking, quizzes, exercises, and print summaries.

**Architecture:** Node.js + Express serves static files from `public/` and exposes a `/api/progress` endpoint that reads/writes `progress.json`. The frontend is vanilla HTML/CSS/JS with RTL layout; code blocks use `dir="ltr"` and monospace font to stay clean.

**Tech Stack:** Node.js, Express, highlight.js (CDN), vanilla JS, no build step.

---

## File Map

| File | Responsibility |
|------|---------------|
| `server.js` | Express server: static serving + progress API |
| `package.json` | Dependencies (express only) |
| `progress.json` | Auto-created; stores per-topic completion flags |
| `public/index.html` | Dashboard page |
| `public/week.html` | Week + topic view (dynamic) |
| `public/style.css` | VS Code dark theme + RTL rules |
| `public/app.js` | All frontend logic: routing, rendering, progress sync |
| `content/week1.json` … `content/week13.json` | Educational content per week |

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`
- Create: `server.js`
- Create: `public/.gitkeep`, `content/.gitkeep`

- [ ] **Step 1: Init project**

```bash
cd /Users/ori/Documents/Colman-Programing
npm init -y
npm install express
```

- [ ] **Step 2: Create server.js**

```js
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const PROGRESS_FILE = path.join(__dirname, 'progress.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/content', express.static(path.join(__dirname, 'content')));

app.get('/api/progress', (req, res) => {
  if (!fs.existsSync(PROGRESS_FILE)) {
    fs.writeFileSync(PROGRESS_FILE, JSON.stringify({}));
  }
  res.json(JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf8')));
});

app.post('/api/progress', (req, res) => {
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(req.body, null, 2));
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
```

- [ ] **Step 3: Verify server starts**

```bash
node server.js
# Expected: http://localhost:3000
```

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json server.js
git commit -m "feat: add Express server with progress API"
```

---

## Task 2: CSS — VS Code Dark Theme + RTL

**Files:**
- Create: `public/style.css`

- [ ] **Step 1: Create style.css**

```css
/* === Reset & Base === */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  direction: rtl;
  font-family: 'Segoe UI', 'Arial Hebrew', Arial, sans-serif;
  background: #1e1e1e;
  color: #d4d4d4;
  min-height: 100vh;
  font-size: 16px;
  line-height: 1.7;
}

/* === Layout === */
.container { max-width: 1100px; margin: 0 auto; padding: 24px 16px; }

nav {
  background: #252526;
  border-bottom: 1px solid #3e3e3e;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
nav .logo { color: #4ec9b0; font-weight: bold; font-size: 18px; }
nav a { color: #9cdcfe; text-decoration: none; font-size: 14px; }
nav a:hover { color: #4ec9b0; }

/* === Cards === */
.card {
  background: #252526;
  border: 1px solid #3e3e3e;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: border-color 0.2s;
}
.card:hover { border-color: #569cd6; }
.card.done { border-color: #4ec9b0; }
.card.in-progress { border-color: #dcdcaa; }

.card-title { font-size: 17px; font-weight: bold; color: #d4d4d4; margin-bottom: 6px; }
.card-meta { font-size: 13px; color: #6a9955; }

/* === Progress Bar === */
.progress-wrap { background: #3e3e3e; border-radius: 4px; height: 6px; margin: 8px 0; }
.progress-fill { height: 100%; border-radius: 4px; background: #4ec9b0; transition: width 0.3s; }

/* === Badges === */
.badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
}
.badge-done { background: #1b3a2d; color: #4ec9b0; }
.badge-progress { background: #3a3000; color: #dcdcaa; }
.badge-todo { background: #2a2a2a; color: #888; }

/* === Code Blocks (LTR!) === */
.code-block {
  direction: ltr;
  text-align: left;
  font-family: 'Consolas', 'Courier New', monospace;
  background: #1e1e1e;
  border: 1px solid #3e3e3e;
  border-radius: 6px;
  padding: 16px;
  overflow-x: auto;
  font-size: 14px;
  line-height: 1.6;
  margin: 12px 0;
}

/* === Topic Sections === */
.section-block {
  background: #252526;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
  border-right: 3px solid #569cd6;
}
.section-block.quiz-block { border-right-color: #c586c0; }
.section-block.exercise-block { border-right-color: #dcdcaa; }
.section-block.done-block { border-right-color: #4ec9b0; }

.section-label {
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #569cd6;
  margin-bottom: 10px;
}
.section-block.quiz-block .section-label { color: #c586c0; }
.section-block.exercise-block .section-label { color: #dcdcaa; }

/* === Buttons === */
.btn {
  padding: 8px 20px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-family: inherit;
  font-weight: bold;
  transition: opacity 0.2s;
}
.btn:hover { opacity: 0.85; }
.btn-primary { background: #0e639c; color: white; }
.btn-success { background: #1b3a2d; color: #4ec9b0; border: 1px solid #4ec9b0; }
.btn-secondary { background: #3e3e3e; color: #d4d4d4; }

/* === Quiz === */
.quiz-option {
  display: block;
  padding: 10px 14px;
  margin: 6px 0;
  background: #2d2d2d;
  border: 1px solid #3e3e3e;
  border-radius: 6px;
  cursor: pointer;
  transition: border-color 0.15s;
  text-align: right;
}
.quiz-option:hover { border-color: #569cd6; }
.quiz-option.correct { border-color: #4ec9b0; background: #1b3a2d; color: #4ec9b0; }
.quiz-option.wrong { border-color: #e94560; background: #3a0e0e; color: #e94560; }

/* === Solution Toggle === */
.solution { display: none; margin-top: 12px; }
.solution.visible { display: block; }

/* === Checkmarks === */
.check-row { display: flex; gap: 12px; margin-top: 8px; flex-wrap: wrap; justify-content: flex-end; }
.check-item { font-size: 12px; color: #888; }
.check-item.done { color: #4ec9b0; }

/* === Grid === */
.weeks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 12px;
}

/* === Print === */
@media print {
  nav, .btn, .quiz-option, .check-row { display: none !important; }
  body { background: white; color: black; direction: rtl; }
  .code-block { background: #f5f5f5; border: 1px solid #ccc; color: black; }
  .section-block { border: 1px solid #ccc; }
}

/* === Helpers === */
h1 { font-size: 24px; color: #4ec9b0; margin-bottom: 8px; }
h2 { font-size: 20px; color: #9cdcfe; margin-bottom: 6px; }
h3 { font-size: 16px; color: #dcdcaa; margin-bottom: 4px; }
p { margin-bottom: 10px; }
.text-muted { color: #6a9955; font-size: 13px; }
.mt-16 { margin-top: 16px; }
.mb-16 { margin-bottom: 16px; }
.flex { display: flex; }
.gap-8 { gap: 8px; }
.align-center { align-items: center; }
.justify-between { justify-content: space-between; }
```

- [ ] **Step 2: Commit**

```bash
git add public/style.css
git commit -m "feat: add VS Code dark theme CSS with RTL + LTR code blocks"
```

---

## Task 3: Dashboard (index.html)

**Files:**
- Create: `public/index.html`

- [ ] **Step 1: Create index.html**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>C++ OOP — לוח בקרה</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <nav>
    <span class="logo">⚡ C++ OOP — Colman</span>
    <a href="index.html">דשבורד</a>
  </nav>

  <div class="container">
    <div class="flex align-center justify-between mb-16">
      <div>
        <h1>לוח בקרה</h1>
        <p class="text-muted">13 שבועות · <span id="total-topics">0</span> נושאים</p>
      </div>
      <button class="btn btn-primary" id="btn-continue">המשך מאיפה עצרתי ←</button>
    </div>

    <div class="section-block mb-16">
      <div class="flex align-center justify-between">
        <span class="section-label">התקדמות כללית</span>
        <span id="overall-pct" style="color:#4ec9b0;font-weight:bold;">0%</span>
      </div>
      <div class="progress-wrap mt-16">
        <div class="progress-fill" id="overall-bar" style="width:0%"></div>
      </div>
    </div>

    <div class="weeks-grid" id="weeks-grid"></div>
  </div>

  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add public/index.html
git commit -m "feat: add dashboard HTML shell"
```

---

## Task 4: Week + Topic Page (week.html)

**Files:**
- Create: `public/week.html`

- [ ] **Step 1: Create week.html**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>C++ OOP</title>
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/vs2015.min.css">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/languages/cpp.min.js"></script>
</head>
<body>
  <nav>
    <span class="logo">⚡ C++ OOP</span>
    <div class="flex gap-8">
      <a href="index.html">← דשבורד</a>
      <button class="btn btn-secondary" id="btn-print" onclick="window.print()" style="display:none">🖨️ הדפס שבוע</button>
    </div>
  </nav>

  <div class="container">
    <div id="week-view"></div>
    <div id="topic-view"></div>
  </div>

  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add public/week.html
git commit -m "feat: add week/topic page shell with highlight.js"
```

---

## Task 5: Frontend Logic (app.js)

**Files:**
- Create: `public/app.js`

- [ ] **Step 1: Create app.js**

```js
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
```

- [ ] **Step 2: Verify dashboard loads**

```bash
node server.js
# Open http://localhost:3000 — should show dashboard (weeks will be empty until content added)
```

- [ ] **Step 3: Commit**

```bash
git add public/app.js
git commit -m "feat: add full frontend logic — dashboard, week view, topic view, progress sync"
```

---

## Task 6: Content — שבועות 1–3

**Files:**
- Create: `content/week1.json`, `content/week2.json`, `content/week3.json`

- [ ] **Step 1: Create content/week1.json**

```json
{
  "title": "מבוא לתכנות מונחה עצמים ו-C++",
  "description": "עקרונות OOP, תחביר בסיסי של C++, העברת פרמטרים וה-this pointer",
  "topics": [
    {
      "id": "1.1",
      "title": "Motivation for OOP",
      "explanation": "תכנות מונחה עצמים (OOP) הוא פרדיגמת תכנות שמארגנת קוד סביב <strong>אובייקטים</strong> — יחידות שמשלבות נתונים (fields) והתנהגות (methods).<br><br>יתרונות מרכזיים: <ul><li><strong>Encapsulation</strong> — הסתרת פרטי מימוש</li><li><strong>Inheritance</strong> — שימוש חוזר בקוד</li><li><strong>Polymorphism</strong> — גמישות בזמן ריצה</li></ul>",
      "code": "// Without OOP\nchar student_name[50];\nint student_grade;\n\n// With OOP\nclass Student {\npublic:\n    string name;\n    int grade;\n    void print() { cout << name << \": \" << grade << endl; }\n};",
      "quiz": [
        {
          "question": "מה זה Encapsulation?",
          "options": ["ירושה בין מחלקות", "הסתרת פרטי מימוש", "קריאה לפונקציות וירטואליות", "יצירת אובייקטים"],
          "correct": 1
        },
        {
          "question": "מה ה-keyword ליצירת מחלקה ב-C++?",
          "options": ["object", "struct", "class", "type"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "צור מחלקה בשם Car עם שדות: make (string), year (int) ופונקציה print() שמדפיסה את הפרטים.",
        "solution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Car {\npublic:\n    string make;\n    int year;\n    void print() {\n        cout << make << \" (\" << year << \")\" << endl;\n    }\n};\n\nint main() {\n    Car c;\n    c.make = \"Toyota\";\n    c.year = 2020;\n    c.print(); // Toyota (2020)\n}"
      }
    },
    {
      "id": "1.2",
      "title": "Syntax — מחלקות בסיסיות",
      "explanation": "מחלקה ב-C++ מוגדרת עם <code>class</code>. חברי המחלקה מחולקים ל-<strong>access specifiers</strong>:<br><ul><li><strong>public</strong> — נגיש מכל מקום</li><li><strong>private</strong> — נגיש רק מתוך המחלקה (ברירת מחדל)</li><li><strong>protected</strong> — נגיש למחלקות יורשות</li></ul><br>הגדרת מחלקה מסתיימת ב-<code>;</code>.",
      "code": "class Rectangle {\nprivate:\n    double width, height; // only accessible inside\n\npublic:\n    void setSize(double w, double h) {\n        width = w;\n        height = h;\n    }\n    double area() {\n        return width * height;\n    }\n};\n\nint main() {\n    Rectangle r;\n    r.setSize(4.0, 3.0);\n    cout << r.area(); // 12\n}",
      "quiz": [
        {
          "question": "מה ברירת המחדל של access specifier במחלקה (class)?",
          "options": ["public", "protected", "private", "friend"],
          "correct": 2
        },
        {
          "question": "האם אפשר לגשת לשדה private מחוץ למחלקה?",
          "options": ["כן תמיד", "לא", "רק דרך friend", "רק בירושה"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "הוסף לכיתת Rectangle פונקציה perimeter() שמחזירה את ההיקף.",
        "solution": "double perimeter() {\n    return 2 * (width + height);\n}"
      }
    },
    {
      "id": "1.3.1",
      "title": "Parameter Passing — By Value",
      "explanation": "כשמעבירים פרמטר <strong>by value</strong>, נוצרת <strong>עותק</strong> של המשתנה. שינויים לפרמטר בתוך הפונקציה לא משפיעים על המקור.",
      "code": "void doubleIt(int x) {\n    x = x * 2; // only affects the local copy\n}\n\nint main() {\n    int n = 5;\n    doubleIt(n);\n    cout << n; // still 5!\n}",
      "quiz": [
        {
          "question": "מה יודפס: void f(int x){x=99;} int main(){int a=1;f(a);cout<<a;}",
          "options": ["99", "1", "שגיאת קומפיילציה", "0"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "כתוב פונקציה addTen(int x) שמחזירה x+10. קרא לה עם n=5 ובדוק ש-n נשאר 5.",
        "solution": "int addTen(int x) { return x + 10; }\nint main() {\n    int n = 5;\n    int result = addTen(n);\n    cout << n;      // 5\n    cout << result; // 15\n}"
      }
    },
    {
      "id": "1.3.2",
      "title": "Parameter Passing — By Reference",
      "explanation": "כשמעבירים <strong>by reference</strong> (עם <code>&</code>), הפונקציה מקבלת גישה ישירה למשתנה המקורי. שינויים <strong>כן</strong> משפיעים על המקור.",
      "code": "void doubleIt(int& x) { // & = reference\n    x = x * 2;\n}\n\nvoid swap(int& a, int& b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}\n\nint main() {\n    int n = 5;\n    doubleIt(n);\n    cout << n; // 10\n\n    int x=1, y=2;\n    swap(x, y);\n    cout << x << \" \" << y; // 2 1\n}",
      "quiz": [
        {
          "question": "מה ה-syntax להעברת פרמטר by reference?",
          "options": ["int *x", "int &x", "int x[]", "ref int x"],
          "correct": 1
        },
        {
          "question": "void f(int& x){x=99;} int main(){int a=1;f(a);} — מה ערך a אחרי הקריאה?",
          "options": ["1", "99", "0", "undefined"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "כתוב פונקציה triple(int& x) שמכפילה את x ב-3 in-place.",
        "solution": "void triple(int& x) { x *= 3; }\nint main() {\n    int n = 4;\n    triple(n);\n    cout << n; // 12\n}"
      }
    },
    {
      "id": "1.4",
      "title": "The this Pointer",
      "explanation": "בתוך method של מחלקה, <code>this</code> הוא מצביע למופע הנוכחי (האובייקט עצמו). שימושי כשיש clash בין שם שדה לשם פרמטר.",
      "code": "class Circle {\nprivate:\n    double radius;\npublic:\n    void setRadius(double radius) {\n        this->radius = radius; // this->radius = field, radius = param\n    }\n    Circle& setR(double r) {\n        this->radius = r;\n        return *this; // method chaining!\n    }\n    double area() { return 3.14159 * radius * radius; }\n};\n\nint main() {\n    Circle c;\n    c.setRadius(5.0);\n    cout << c.area();\n}",
      "quiz": [
        {
          "question": "מה זה this?",
          "options": ["שם המחלקה", "מצביע לאובייקט הנוכחי", "ה-constructor", "פונקציה גלובלית"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "כתוב מחלקה Counter עם שדה count. הוסף פונקציה increment() שמשתמשת ב-this כדי להגדיל את count.",
        "solution": "class Counter {\npublic:\n    int count = 0;\n    void increment() { this->count++; }\n    int get() { return this->count; }\n};\nint main() {\n    Counter c;\n    c.increment();\n    c.increment();\n    cout << c.get(); // 2\n}"
      }
    }
  ]
}
```

- [ ] **Step 2: Create content/week2.json**

```json
{
  "title": "בנאים והרסנים",
  "description": "Constructors, initialization list, copy constructor ו-destructor",
  "topics": [
    {
      "id": "2.1",
      "title": "Constructors",
      "explanation": "<strong>Constructor</strong> הוא פונקציה מיוחדת שנקראת אוטומטית כשנוצר אובייקט. שמו זהה לשם המחלקה, אין לו return type.<br><br>סוגים: default (ללא פרמטרים), parameterized (עם פרמטרים), ניתן להגדיר כמה constructors (overloading).",
      "code": "class Student {\nprivate:\n    string name;\n    int grade;\npublic:\n    // Default constructor\n    Student() : name(\"Unknown\"), grade(0) {}\n\n    // Parameterized constructor\n    Student(string n, int g) : name(n), grade(g) {}\n\n    void print() { cout << name << \": \" << grade << endl; }\n};\n\nint main() {\n    Student s1;               // default\n    Student s2(\"Alice\", 90); // parameterized\n    s2.print(); // Alice: 90\n}",
      "quiz": [
        {
          "question": "מה ה-return type של constructor?",
          "options": ["void", "int", "bool", "אין return type"],
          "correct": 3
        },
        {
          "question": "מתי נקרא ה-constructor?",
          "options": ["כשמוחקים אובייקט", "כשיוצרים אובייקט", "ידנית בלבד", "כשקוראים לפונקציה"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "צור מחלקה Point עם שדות x, y. הוסף constructor שמקבל שני doubles ומאתחל אותם.",
        "solution": "class Point {\npublic:\n    double x, y;\n    Point(double x, double y) : x(x), y(y) {}\n    void print() { cout << \"(\" << x << \", \" << y << \")\"; }\n};\nint main() {\n    Point p(3.0, 4.0);\n    p.print(); // (3, 4)\n}"
      }
    },
    {
      "id": "2.2",
      "title": "Initialization List",
      "explanation": "ה-<strong>initialization list</strong> מאתחל שדות לפני כניסה לגוף ה-constructor. הוא הכרחי עבור: <code>const</code> fields, references, ואובייקטים ללא default constructor.<br><br>syntax: <code>Constructor() : field1(val1), field2(val2) { }</code>",
      "code": "class Engine {\npublic:\n    const int cylinders; // must use init list!\n    string brand;\n\n    Engine(int c, string b) : cylinders(c), brand(b) {\n        // cylinders = c; // ERROR — can't assign to const here\n    }\n};\n\nclass Car {\n    Engine engine; // Engine has no default constructor\n    int year;\npublic:\n    Car(int c, string b, int y) : engine(c, b), year(y) {}\n};",
      "quiz": [
        {
          "question": "מה חובה לאתחל דרך initialization list?",
          "options": ["כל השדות", "שדות const בלבד", "שדות const + references + אובייקטים ללא default ctor", "שדות private בלבד"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "הוסף ל-Engine שדה const string serial. אתחל אותו דרך initialization list.",
        "solution": "class Engine {\npublic:\n    const int cylinders;\n    const string serial;\n    Engine(int c, string s) : cylinders(c), serial(s) {}\n};"
      }
    },
    {
      "id": "2.3",
      "title": "Copy Constructor ו-Destructor",
      "explanation": "<strong>Copy Constructor</strong> נקרא כשמעתיקים אובייקט. חתימה: <code>ClassName(const ClassName& other)</code>.<br><br><strong>Destructor</strong> נקרא כשאובייקט נהרס (יוצא מscope או delete). שמו <code>~ClassName()</code>, אין פרמטרים, אין return type. חשוב לשחרור זיכרון דינמי.",
      "code": "class MyArray {\n    int* data;\n    int size;\npublic:\n    MyArray(int n) : size(n) {\n        data = new int[n]; // allocate\n    }\n\n    // Copy Constructor — deep copy!\n    MyArray(const MyArray& other) : size(other.size) {\n        data = new int[size];\n        for (int i = 0; i < size; i++)\n            data[i] = other.data[i];\n    }\n\n    // Destructor\n    ~MyArray() {\n        delete[] data; // free memory\n    }\n};",
      "quiz": [
        {
          "question": "מה חתימת ה-copy constructor?",
          "options": ["ClassName(ClassName other)", "ClassName(const ClassName& other)", "ClassName& copy()", "void copy(ClassName other)"],
          "correct": 1
        },
        {
          "question": "מתי נקרא ה-destructor?",
          "options": ["כשיוצרים אובייקט", "כשמעתיקים אובייקט", "כשהאובייקט נהרס/יוצא מ-scope", "ידנית בלבד"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "צור מחלקה Buffer עם char* data. ממש constructor, copy constructor ו-destructor.",
        "solution": "class Buffer {\n    char* data;\n    int size;\npublic:\n    Buffer(int n) : size(n) { data = new char[n]; }\n    Buffer(const Buffer& o) : size(o.size) {\n        data = new char[size];\n        for(int i=0;i<size;i++) data[i]=o.data[i];\n    }\n    ~Buffer() { delete[] data; }\n};"
      }
    }
  ]
}
```

- [ ] **Step 3: Create content/week3.json**

```json
{
  "title": "נושאים נוספים ב-C++",
  "description": "Error handling, auto-casting, const, static variables, friend",
  "topics": [
    {
      "id": "3.1",
      "title": "Error Handling — Exceptions",
      "explanation": "C++ משתמש ב-<strong>exceptions</strong> לטיפול בשגיאות. <code>throw</code> זורק exception, <code>try/catch</code> תופס אותו.",
      "code": "double divide(double a, double b) {\n    if (b == 0)\n        throw runtime_error(\"Division by zero!\");\n    return a / b;\n}\n\nint main() {\n    try {\n        cout << divide(10, 2);  // 5\n        cout << divide(10, 0);  // throws!\n    } catch (const runtime_error& e) {\n        cout << \"Error: \" << e.what();\n    }\n}",
      "quiz": [
        {
          "question": "איזה keyword זורק exception?",
          "options": ["catch", "error", "throw", "raise"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "כתוב פונקציה sqrt_safe שמקבלת double, זורקת exception אם הערך שלילי, ומחזירה את השורש.",
        "solution": "#include <cmath>\ndouble sqrt_safe(double x) {\n    if (x < 0) throw runtime_error(\"Negative input\");\n    return sqrt(x);\n}"
      }
    },
    {
      "id": "3.2",
      "title": "Object Auto-Casting (Implicit Conversion)",
      "explanation": "C++ יכול להמיר אוטומטית טיפוסים כשיש constructor מתאים עם פרמטר אחד. ניתן למנוע המרה אוטומטית עם <code>explicit</code>.",
      "code": "class Celsius {\npublic:\n    double value;\n    Celsius(double v) : value(v) {} // implicit conversion enabled\n};\n\nvoid printTemp(Celsius t) {\n    cout << t.value << \"°C\" << endl;\n}\n\nint main() {\n    printTemp(36.6);   // double auto-converts to Celsius\n    printTemp(Celsius(100.0)); // explicit also works\n}\n\n// With explicit:\nclass Safe {\npublic:\n    explicit Safe(int x) {}\n};\n// Safe s = 5; // ERROR with explicit",
      "quiz": [
        {
          "question": "מה ה-keyword שמונע implicit conversion?",
          "options": ["private", "const", "explicit", "static"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "צור מחלקה Meter עם double value. הוסף constructor שמאפשר המרה אוטומטית מ-double.",
        "solution": "class Meter {\npublic:\n    double value;\n    Meter(double v) : value(v) {}\n};\nvoid print(Meter m) { cout << m.value << \"m\"; }\nint main() { print(5.0); } // auto-converts"
      }
    },
    {
      "id": "3.3",
      "title": "Const",
      "explanation": "<code>const</code> מונע שינוי. שימושים: <ul><li><strong>const variable</strong> — ערך קבוע</li><li><strong>const parameter</strong> — הפונקציה לא תשנה את הפרמטר</li><li><strong>const method</strong> — ה-method לא משנה את האובייקט (suffix <code>const</code>)</li></ul>",
      "code": "class Circle {\n    double radius;\npublic:\n    Circle(double r) : radius(r) {}\n    double getRadius() const { return radius; } // const method\n    double area() const { return 3.14159 * radius * radius; }\n    // void bad() const { radius = 0; } // ERROR!\n};\n\nvoid printArea(const Circle& c) { // const reference — no copy, no modify\n    cout << c.area();\n}",
      "quiz": [
        {
          "question": "מה מאפשר לקרוא ל-method על אובייקט const?",
          "options": ["ה-method מוגדר כ-public", "ה-method מוגדר כ-const", "ה-method מוגדר כ-static", "לא ניתן"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "הוסף ל-Rectangle (width, height) פונקציה const area() שמחזירה שטח.",
        "solution": "class Rectangle {\n    double width, height;\npublic:\n    Rectangle(double w, double h) : width(w), height(h) {}\n    double area() const { return width * height; }\n};"
      }
    },
    {
      "id": "3.4",
      "title": "Static Variables",
      "explanation": "<strong>static field</strong> — שייך למחלקה, לא לאובייקט ספציפי. כל המופעים חולקים אותו.<br><strong>static method</strong> — ניתן לקרוא לו ללא אובייקט, אין גישה ל-this.",
      "code": "class Counter {\nstatic int count; // shared across all instances\npublic:\n    Counter() { count++; }\n    ~Counter() { count--; }\n    static int getCount() { return count; } // no 'this'\n};\n\nint Counter::count = 0; // must initialize outside!\n\nint main() {\n    Counter a, b;\n    cout << Counter::getCount(); // 2\n    {\n        Counter c;\n        cout << Counter::getCount(); // 3\n    } // c destroyed here\n    cout << Counter::getCount(); // 2\n}",
      "quiz": [
        {
          "question": "איפה מאתחלים static field של מחלקה?",
          "options": ["בתוך ה-constructor", "בתוך המחלקה", "מחוץ למחלקה בקובץ ה-.cpp", "לא צריך אתחול"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "הוסף ל-Student שדה static שסופר את מספר הסטודנטים שנוצרו.",
        "solution": "class Student {\nstatic int total;\npublic:\n    Student() { total++; }\n    static int getTotal() { return total; }\n};\nint Student::total = 0;"
      }
    },
    {
      "id": "3.5",
      "title": "Friend",
      "explanation": "הכרזת <code>friend</code> מאפשרת לפונקציה או מחלקה חיצונית גישה לחברים private/protected. <strong>Friend לא מוריש ואינו סימטרי.</strong>",
      "code": "class BankAccount {\n    double balance; // private\n    friend void audit(const BankAccount& acc); // grant access\npublic:\n    BankAccount(double b) : balance(b) {}\n};\n\nvoid audit(const BankAccount& acc) {\n    cout << \"Balance: \" << acc.balance; // can access private!\n}\n\nint main() {\n    BankAccount acct(1000.0);\n    audit(acct); // Balance: 1000\n}",
      "quiz": [
        {
          "question": "האם friend function היא member של המחלקה?",
          "options": ["כן", "לא", "תלוי בהגדרה", "רק אם מוגדרת בתוך המחלקה"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "צור מחלקה Secret עם שדה private string data. הוסף friend function reveal() שמדפיסה אותו.",
        "solution": "class Secret {\n    string data;\n    friend void reveal(const Secret& s);\npublic:\n    Secret(string d) : data(d) {}\n};\nvoid reveal(const Secret& s) { cout << s.data; }\nint main() { Secret s(\"hello\"); reveal(s); }"
      }
    }
  ]
}
```

- [ ] **Step 4: Commit**

```bash
git add content/week1.json content/week2.json content/week3.json
git commit -m "feat: add educational content for weeks 1-3"
```

---

## Task 7: Content — שבועות 4–6

**Files:**
- Create: `content/week4.json`, `content/week5.json`, `content/week6.json`

- [ ] **Step 1: Create content/week4.json**

```json
{
  "title": "העמסת אופרטורים",
  "description": "Operator overloading ו-move semantics",
  "topics": [
    {
      "id": "4.1",
      "title": "Operator Overloading — מבוא",
      "explanation": "ב-C++ ניתן להגדיר מחדש את התנהגות האופרטורים (<code>+</code>, <code>==</code>, <code>&lt;&lt;</code> ועוד) עבור מחלקות. זה נקרא <strong>operator overloading</strong>. syntax: <code>returnType operator@(params)</code>",
      "code": "class Vector2D {\npublic:\n    double x, y;\n    Vector2D(double x, double y) : x(x), y(y) {}\n\n    // Overload +\n    Vector2D operator+(const Vector2D& other) const {\n        return Vector2D(x + other.x, y + other.y);\n    }\n\n    // Overload ==\n    bool operator==(const Vector2D& other) const {\n        return x == other.x && y == other.y;\n    }\n};\n\nint main() {\n    Vector2D a(1, 2), b(3, 4);\n    Vector2D c = a + b; // calls operator+\n    cout << c.x << \" \" << c.y; // 4 6\n}",
      "quiz": [
        {
          "question": "מה ה-keyword לoperator overloading?",
          "options": ["overload", "define", "operator", "override"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "הוסף ל-Vector2D אופרטור - שמחסר שני וקטורים.",
        "solution": "Vector2D operator-(const Vector2D& o) const {\n    return Vector2D(x - o.x, y - o.y);\n}"
      }
    },
    {
      "id": "4.2",
      "title": "Overloading << (Stream Output)",
      "explanation": "אופרטור <code>&lt;&lt;</code> מוגדר כ-friend function (לא method) כי הצד השמאלי הוא <code>ostream</code>, לא האובייקט שלנו.",
      "code": "class Point {\npublic:\n    int x, y;\n    Point(int x, int y) : x(x), y(y) {}\n\n    friend ostream& operator<<(ostream& os, const Point& p) {\n        os << \"(\" << p.x << \", \" << p.y << \")\";\n        return os; // allows chaining: cout << p1 << p2\n    }\n};\n\nint main() {\n    Point p(3, 4);\n    cout << p << endl; // (3, 4)\n}",
      "quiz": [
        {
          "question": "למה << overload מוגדר כ-friend ולא כ-member?",
          "options": ["כי זה יותר מהיר", "כי הצד השמאלי הוא ostream ולא האובייקט", "כי member לא יכולים לקבל פרמטרים", "בגלל const"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "הוסף << לכיתת Rectangle (width, height) שמדפיסה Rectangle(w x h).",
        "solution": "friend ostream& operator<<(ostream& os, const Rectangle& r) {\n    os << \"Rectangle(\" << r.width << \" x \" << r.height << \")\";\n    return os;\n}"
      }
    },
    {
      "id": "4.3",
      "title": "Overloading = (Assignment Operator)",
      "explanation": "אופרטור <code>=</code> מעתיק אובייקט. כשיש זיכרון דינמי, חייבים לממש deep copy ולטפל ב-self-assignment.",
      "code": "class MyString {\n    char* data;\n    int len;\npublic:\n    MyString(const char* s) : len(strlen(s)) {\n        data = new char[len + 1];\n        strcpy(data, s);\n    }\n    MyString& operator=(const MyString& other) {\n        if (this == &other) return *this; // self-assignment check\n        delete[] data;                    // free old memory\n        len = other.len;\n        data = new char[len + 1];         // deep copy\n        strcpy(data, other.data);\n        return *this;\n    }\n    ~MyString() { delete[] data; }\n};",
      "quiz": [
        {
          "question": "למה בודקים this == &other בתחילת operator=?",
          "options": ["לבדוק גודל", "למנוע self-assignment שישחרר זיכרון שעדיין צריך", "לשפר ביצועים בלבד", "חובת קומפיילר"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "ממש operator= עבור MyArray (int* data, int size) עם deep copy.",
        "solution": "MyArray& operator=(const MyArray& o) {\n    if (this == &o) return *this;\n    delete[] data;\n    size = o.size;\n    data = new int[size];\n    for(int i=0;i<size;i++) data[i]=o.data[i];\n    return *this;\n}"
      }
    },
    {
      "id": "4.4",
      "title": "Overloading ++ / -- ו-[] ",
      "explanation": "<strong>Prefix ++</strong>: <code>T& operator++()</code><br><strong>Postfix ++</strong>: <code>T operator++(int)</code> — ה-int הוא dummy לסימון postfix.<br><strong>[]</strong>: <code>T& operator[](int i)</code>",
      "code": "class Counter {\n    int val;\npublic:\n    Counter(int v=0): val(v) {}\n    Counter& operator++() { ++val; return *this; }  // prefix\n    Counter operator++(int) { Counter tmp=*this; ++val; return tmp; } // postfix\n    int get() const { return val; }\n};\n\nclass SafeArray {\n    int data[10];\npublic:\n    int& operator[](int i) {\n        if(i<0||i>=10) throw out_of_range(\"index\");\n        return data[i];\n    }\n};",
      "quiz": [
        {
          "question": "מה ההבדל בין prefix ל-postfix ++?",
          "options": ["אין הבדל", "postfix מקבל int dummy כפרמטר", "prefix מחזיר void", "postfix לא ניתן להעמסה"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "הוסף לCounter operator-- (prefix ו-postfix).",
        "solution": "Counter& operator--() { --val; return *this; }\nCounter operator--(int) { Counter tmp=*this; --val; return tmp; }"
      }
    },
    {
      "id": "4.5",
      "title": "Overloading () — Functor",
      "explanation": "העמסת <code>()</code> הופכת אובייקט ל-<strong>functor</strong> (function object) — ניתן לקרוא לאובייקט כמו לפונקציה.",
      "code": "class Adder {\n    int amount;\npublic:\n    Adder(int a) : amount(a) {}\n    int operator()(int x) const { return x + amount; }\n};\n\nint main() {\n    Adder add5(5);\n    cout << add5(3);  // 8\n    cout << add5(10); // 15\n}",
      "quiz": [
        {
          "question": "מה נקרא אובייקט שניתן לקרוא לו כמו פונקציה?",
          "options": ["lambda", "functor", "callback", "delegate"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "צור Multiplier שמקבל factor בconstructor ומחזיר x * factor כשקוראים לו.",
        "solution": "class Multiplier {\n    int factor;\npublic:\n    Multiplier(int f) : factor(f) {}\n    int operator()(int x) const { return x * factor; }\n};\nint main() {\n    Multiplier triple(3);\n    cout << triple(4); // 12\n}"
      }
    },
    {
      "id": "4.6",
      "title": "Move Semantics",
      "explanation": "<strong>Move semantics</strong> מאפשר להעביר בעלות על משאבים (זיכרון) במקום להעתיק — הרבה יותר יעיל.<br><ul><li><strong>Rvalue reference</strong>: <code>T&&</code></li><li><strong>Move constructor</strong>: גונב את המשאבים ומשאיר את המקור ריק</li><li><strong>std::move</strong>: מאלץ move semantics</li></ul>",
      "code": "class Buffer {\n    int* data;\n    int size;\npublic:\n    Buffer(int n) : size(n), data(new int[n]) {}\n\n    // Move constructor\n    Buffer(Buffer&& other) : size(other.size), data(other.data) {\n        other.data = nullptr; // leave source empty\n        other.size = 0;\n    }\n\n    // Move assignment\n    Buffer& operator=(Buffer&& other) {\n        if(this != &other) {\n            delete[] data;\n            data = other.data;\n            size = other.size;\n            other.data = nullptr;\n            other.size = 0;\n        }\n        return *this;\n    }\n    ~Buffer() { delete[] data; }\n};\n\nint main() {\n    Buffer a(100);\n    Buffer b = std::move(a); // move, not copy\n}",
      "quiz": [
        {
          "question": "מה ה-syntax של rvalue reference?",
          "options": ["T*", "T&", "T&&", "T[]"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "הסבר במשפט אחד: למה move constructor משאיר את other.data = nullptr?",
        "solution": "// כדי שה-destructor של other לא ישחרר זיכרון שכבר הועבר לאובייקט החדש\n// (מניעת double-free)"
      }
    }
  ]
}
```

- [ ] **Step 2: Create content/week5.json**

```json
{
  "title": "ירושה",
  "description": "מושגי ירושה, constructors בירושה, Stack example, assignment operator",
  "topics": [
    {
      "id": "5.1",
      "title": "Inheritance — מבוא",
      "explanation": "<strong>ירושה</strong> מאפשרת למחלקה (derived) לרשת שדות ופונקציות ממחלקה אחרת (base). syntax: <code>class Derived : public Base</code>",
      "code": "class Animal {\npublic:\n    string name;\n    Animal(string n) : name(n) {}\n    void breathe() { cout << name << \" breathes\" << endl; }\n};\n\nclass Dog : public Animal {\npublic:\n    string breed;\n    Dog(string n, string b) : Animal(n), breed(b) {}\n    void bark() { cout << name << \" barks!\" << endl; }\n};\n\nint main() {\n    Dog d(\"Rex\", \"Labrador\");\n    d.breathe(); // inherited\n    d.bark();    // own method\n}",
      "quiz": [
        {
          "question": "מה ה-syntax לירושה פומבית?",
          "options": ["class D extends B", "class D : public B", "class D inherits B", "class D(B)"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "צור Vehicle עם שדה speed. הורש ממנו Car עם שדה brand ופונקציה describe().",
        "solution": "class Vehicle {\npublic:\n    int speed;\n    Vehicle(int s) : speed(s) {}\n};\nclass Car : public Vehicle {\npublic:\n    string brand;\n    Car(string b, int s) : Vehicle(s), brand(b) {}\n    void describe() { cout << brand << \" at \" << speed << \"km/h\"; }\n};"
      }
    },
    {
      "id": "5.2",
      "title": "Inheritance vs Composition",
      "explanation": "<strong>Inheritance</strong> (is-a): Dog is-a Animal.<br><strong>Composition</strong> (has-a): Car has-a Engine.<br><br>כלל אצבע: עדיף composition על ירושה כשאין קשר is-a ברור.",
      "code": "// Inheritance (is-a)\nclass Shape {};\nclass Circle : public Shape {}; // Circle IS-A Shape ✓\n\n// Composition (has-a)\nclass Engine {\npublic:\n    void start() { cout << \"Vroom!\"; }\n};\n\nclass Car {\n    Engine engine; // Car HAS-A Engine ✓\npublic:\n    void start() { engine.start(); }\n};",
      "quiz": [
        {
          "question": "Car has Engine — זה דוגמה של?",
          "options": ["Inheritance", "Polymorphism", "Composition", "Encapsulation"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "כתוב Person עם Address (composition). Person יכיל Address כשדה.",
        "solution": "class Address { public: string city, street; };\nclass Person {\npublic:\n    string name;\n    Address addr;\n    Person(string n, string city) : name(n) { addr.city = city; }\n};"
      }
    },
    {
      "id": "5.3",
      "title": "Inheritance Concepts — Overriding",
      "explanation": "Derived class יכולה <strong>לדרוס (override)</strong> פונקציות של Base. בלי <code>virtual</code>, זה <strong>hiding</strong> — הגרסה הנקראת נקבעת לפי טיפוס המשתנה (static binding).",
      "code": "class Base {\npublic:\n    void show() { cout << \"Base\"; }\n};\n\nclass Derived : public Base {\npublic:\n    void show() { cout << \"Derived\"; } // hides Base::show\n};\n\nint main() {\n    Derived d;\n    d.show();     // Derived\n    Base* p = &d;\n    p->show();    // Base! (static binding without virtual)\n}",
      "quiz": [
        {
          "question": "ללא virtual, מה קובע איזה show() ייקרא דרך Base*?",
          "options": ["טיפוס האובייקט בפועל", "טיפוס המצביע", "שם הפונקציה", "סדר ההגדרה"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "צור Base עם greet() שמדפיסה 'Hello from Base'. צור Derived שדורסת ל-'Hello from Derived'. קרא דרך Base* וראה מה קורה.",
        "solution": "class Base { public: void greet(){cout<<\"Base\";} };\nclass Derived:public Base { public: void greet(){cout<<\"Derived\";} };\nint main() {\n    Derived d;\n    Base* p=&d;\n    p->greet(); // Base (static binding!)\n}"
      }
    },
    {
      "id": "5.4",
      "title": "Constructors & Inheritance",
      "explanation": "כשנוצר Derived, ה-constructor של Base נקרא <strong>ראשון</strong>. חייבים להעביר ארגומנטים ל-Base constructor דרך initialization list.",
      "code": "class Person {\nstring name; int age;\npublic:\n    Person(string n, int a) : name(n), age(a) {\n        cout << \"Person ctor\" << endl;\n    }\n    void print() { cout << name << \" (\" << age << \")\"; }\n};\n\nclass Student : public Person {\nstring id;\npublic:\n    Student(string n, int a, string i)\n        : Person(n, a), id(i) { // call Base ctor!\n        cout << \"Student ctor\" << endl;\n    }\n};\n// Output when creating Student: \"Person ctor\" then \"Student ctor\"",
      "quiz": [
        {
          "question": "באיזה סדר נקראים constructors בירושה?",
          "options": ["Derived ואז Base", "Base ואז Derived", "בסדר אקראי", "רק Derived"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "צור Employee : public Person עם שדה salary. ממש constructor שמקבל name, age, salary.",
        "solution": "class Employee : public Person {\n    double salary;\npublic:\n    Employee(string n, int a, double s) : Person(n,a), salary(s) {}\n    void printSalary() { cout << salary; }\n};"
      }
    },
    {
      "id": "5.6",
      "title": "Assignment Operator & Inheritance",
      "explanation": "כשממשים operator= ב-Derived, חייבים לקרוא גם ל-operator= של Base.",
      "code": "class Base {\npublic:\n    int x;\n    Base& operator=(const Base& o) { x = o.x; return *this; }\n};\n\nclass Derived : public Base {\npublic:\n    int y;\n    Derived& operator=(const Derived& o) {\n        Base::operator=(o); // call Base assignment!\n        y = o.y;\n        return *this;\n    }\n};",
      "quiz": [
        {
          "question": "למה קוראים ל-Base::operator= בתוך Derived::operator=?",
          "options": ["כדי להעתיק את שדות ה-Base", "זה לא נחוץ", "כי ה-compiler דורש", "רק כשיש זיכרון דינמי"],
          "correct": 0
        }
      ],
      "exercise": {
        "prompt": "ממש operator= עבור Student : public Person, שכולל קריאה ל-Person::operator=.",
        "solution": "Student& operator=(const Student& o) {\n    Person::operator=(o);\n    id = o.id;\n    return *this;\n}"
      }
    }
  ]
}
```

- [ ] **Step 3: Create content/week6.json**

```json
{
  "title": "פולימורפיזם",
  "description": "Virtual functions, dynamic binding, abstract classes, vtables, typing",
  "topics": [
    {
      "id": "6.1",
      "title": "Polymorphism",
      "explanation": "<strong>פולימורפיזם</strong> = אותה קריאה מתנהגת אחרת בהתאם לטיפוס האמיתי של האובייקט. זה מאפשר לכתוב קוד גנרי שעובד על כל ה-derived classes.",
      "code": "class Shape {\npublic:\n    virtual double area() = 0; // pure virtual\n    void print() { cout << \"Area: \" << area() << endl; }\n};\n\nclass Circle : public Shape {\n    double r;\npublic:\n    Circle(double r) : r(r) {}\n    double area() override { return 3.14159 * r * r; }\n};\n\nclass Rect : public Shape {\n    double w, h;\npublic:\n    Rect(double w, double h) : w(w), h(h) {}\n    double area() override { return w * h; }\n};\n\nint main() {\n    Shape* shapes[] = { new Circle(3), new Rect(4, 5) };\n    for (auto s : shapes) s->print(); // polymorphic!\n}",
      "quiz": [
        {
          "question": "מה מאפשר dynamic binding?",
          "options": ["static", "const", "virtual", "friend"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "הוסף Triangle עם base ו-height ל-Shape hierarchy. ממש area().",
        "solution": "class Triangle : public Shape {\n    double base, height;\npublic:\n    Triangle(double b, double h) : base(b), height(h) {}\n    double area() override { return 0.5 * base * height; }\n};"
      }
    },
    {
      "id": "6.2",
      "title": "Dynamic Binding עם virtual",
      "explanation": "עם <code>virtual</code>, הפונקציה הנקראת נקבעת ב-<strong>runtime</strong> לפי הטיפוס האמיתי (dynamic binding). בלי virtual — static binding לפי טיפוס המצביע.",
      "code": "class Animal {\npublic:\n    virtual void speak() { cout << \"...\"; } // virtual!\n    virtual ~Animal() {} // always virtual destructor in base!\n};\nclass Dog : public Animal {\npublic:\n    void speak() override { cout << \"Woof!\"; }\n};\nclass Cat : public Animal {\npublic:\n    void speak() override { cout << \"Meow!\"; }\n};\nint main() {\n    Animal* a = new Dog();\n    a->speak(); // Woof! (dynamic binding)\n    delete a;\n}",
      "quiz": [
        {
          "question": "למה Base class צריכה virtual destructor?",
          "options": ["ביצועים", "למנוע memory leak כשמוחקים Derived דרך Base*", "חובת סינטקס", "לא צריך"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "הוסף virtual destructor ל-Animal ובדוק שה-Dog destructor נקרא כשמוחקים Animal*.",
        "solution": "class Animal { public: virtual ~Animal(){cout<<\"Animal dtor\";} };\nclass Dog:public Animal { public: ~Dog(){cout<<\"Dog dtor\";} };\nint main(){ Animal* a=new Dog(); delete a; } // Dog dtor, then Animal dtor"
      }
    },
    {
      "id": "6.5",
      "title": "Abstract Classes",
      "explanation": "מחלקה עם לפחות פונקציה וירטואלית טהורה (<code>= 0</code>) היא <strong>abstract</strong> — לא ניתן ליצור ממנה אובייקט. היא מגדירה interface שכל derived חייבים לממש.",
      "code": "class IShape { // interface convention: prefix I\npublic:\n    virtual double area() const = 0;      // pure virtual\n    virtual double perimeter() const = 0; // pure virtual\n    virtual ~IShape() {}\n};\n\n// Can't do: IShape s; // ERROR!\n\nclass Square : public IShape {\n    double side;\npublic:\n    Square(double s) : side(s) {}\n    double area() const override { return side * side; }\n    double perimeter() const override { return 4 * side; }\n};",
      "quiz": [
        {
          "question": "מה מגדיר abstract class?",
          "options": ["שדה private", "ירושה", "לפחות פונקציה וירטואלית טהורה (=0)", "keyword abstract"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "צור interface IPrintable עם pure virtual print(). ממש אותו ב-Invoice.",
        "solution": "class IPrintable { public: virtual void print() const = 0; virtual ~IPrintable(){} };\nclass Invoice : public IPrintable {\n    double amount;\npublic:\n    Invoice(double a): amount(a){}\n    void print() const override { cout << \"Invoice: $\" << amount; }\n};"
      }
    },
    {
      "id": "6.6",
      "title": "Virtual Function Tables (vtable)",
      "explanation": "כל מחלקה עם virtual functions מקבלת <strong>vtable</strong> — טבלת מצביעים לפונקציות. כל אובייקט מכיל <strong>vptr</strong> שמצביע לטבלה הנכונה. Dynamic binding = lookup בטבלה ב-runtime.",
      "code": "// Conceptually, the compiler generates:\n// class Animal {\n//   void** vptr; // points to Animal's vtable\n//   ...\n// };\n// Animal vtable: [ &Animal::speak, &Animal::~Animal ]\n// Dog vtable:    [ &Dog::speak, &Dog::~Dog ]\n\n// When you call:\nAnimal* a = new Dog();\na->speak();\n// 1. Follow a->vptr to Dog's vtable\n// 2. Call Dog::speak",
      "quiz": [
        {
          "question": "מה זה vptr?",
          "options": ["virtual pointer — מצביע ל-vtable של האובייקט", "שם לפרמטר וירטואלי", "pointer לפונקציה גלובלית", "מצביע ל-Base class"],
          "correct": 0
        }
      ],
      "exercise": {
        "prompt": "הסבר: למה dynamic binding אטי יותר מ-static binding?",
        "solution": "// כי dynamic binding דורש lookup בטבלה (vptr -> vtable -> function pointer)\n// בזמן ריצה, בעוד static binding קובע את הפונקציה בזמן קומפיילציה."
      }
    }
  ]
}
```

- [ ] **Step 4: Commit**

```bash
git add content/week4.json content/week5.json content/week6.json
git commit -m "feat: add educational content for weeks 4-6"
```

---

## Task 8: Content — שבועות 7–10

**Files:**
- Create: `content/week7.json`, `content/week8.json`, `content/week9.json`, `content/week10.json`

- [ ] **Step 1: Create content/week7.json**

```json
{
  "title": "ירושה מרובה",
  "description": "Multiple inheritance, common ancestor, diamond of death, virtual inheritance",
  "topics": [
    {
      "id": "7.1",
      "title": "Permissions and Inheritance",
      "explanation": "Access specifiers בירושה קובעים מה ה-Derived חושף:<br><ul><li><code>public</code>: public→public, protected→protected</li><li><code>protected</code>: public→protected, protected→protected</li><li><code>private</code>: הכל הופך private</li></ul>",
      "code": "class Base {\npublic:    int pub = 1;\nprotected: int pro = 2;\nprivate:   int pri = 3;\n};\n\nclass D_public    : public    Base {}; // pub=public,  pro=protected\nclass D_protected : protected Base {}; // pub=protected, pro=protected\nclass D_private   : private   Base {}; // pub=private, pro=private\n\nint main() {\n    D_public d;\n    cout << d.pub; // OK\n    // cout << d.pro; // ERROR — protected\n}",
      "quiz": [
        {
          "question": "בירושה protected, מה קורה לחברים public של Base?",
          "options": ["נשארים public", "הופכים protected", "הופכים private", "נמחקים"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "ממש D_private : private Base. האם ניתן לגשת ל-pub מחוץ ל-D_private?",
        "solution": "class D_private : private Base {};\nint main() {\n    D_private d;\n    // cout << d.pub; // ERROR! pub is now private in D_private\n}"
      }
    },
    {
      "id": "7.2",
      "title": "Multiple Inheritance",
      "explanation": "C++ מאפשר לכיתה לרשת ממספר base classes. syntax: <code>class C : public A, public B</code>",
      "code": "class Flyable {\npublic:\n    void fly() { cout << \"Flying!\"; }\n};\n\nclass Swimmable {\npublic:\n    void swim() { cout << \"Swimming!\"; }\n};\n\nclass Duck : public Flyable, public Swimmable {\npublic:\n    void quack() { cout << \"Quack!\"; }\n};\n\nint main() {\n    Duck d;\n    d.fly();   // from Flyable\n    d.swim();  // from Swimmable\n    d.quack(); // own method\n}",
      "quiz": [
        {
          "question": "מה ה-syntax לירושה מרובה?",
          "options": ["class C extends A, B", "class C : A, B", "class C : public A, public B", "class C(A, B)"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "צור Amphibian שיורש מ-Flyable ו-Swimmable, ומוסיף walk().",
        "solution": "class Amphibian : public Flyable, public Swimmable {\npublic:\n    void walk() { cout << \"Walking!\"; }\n};"
      }
    },
    {
      "id": "7.4",
      "title": "The Diamond of Death",
      "explanation": "כששתי base classes יורשות מאותה grandparent, ויש Derived שיורש משתיהן — נוצרת <strong>בעיית ה-diamond</strong>: שני עותקים של grandparent.<br>פתרון: <strong>virtual inheritance</strong>.",
      "code": "class A { public: int x = 0; };\n\nclass B : virtual public A {}; // virtual!\nclass C : virtual public A {}; // virtual!\n\nclass D : public B, public C {\npublic:\n    void set(int v) { x = v; } // only ONE x now!\n};\n\nint main() {\n    D d;\n    d.x = 42; // no ambiguity with virtual inheritance\n    cout << d.x;\n}",
      "quiz": [
        {
          "question": "מה פותר את בעיית ה-diamond?",
          "options": ["multiple inheritance", "virtual inheritance", "abstract class", "friend"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "בנה את ה-diamond: Animal → (FlyingAnimal, SwimmingAnimal) → Duck. השתמש ב-virtual inheritance.",
        "solution": "class Animal { public: string name=\"animal\"; };\nclass FlyingAnimal : virtual public Animal {};\nclass SwimmingAnimal : virtual public Animal {};\nclass Duck : public FlyingAnimal, public SwimmingAnimal {\npublic:\n    void describe() { cout << name; } // one name!\n};"
      }
    }
  ]
}
```

- [ ] **Step 2: Create content/week8.json**

```json
{
  "title": "קבצים",
  "description": "קריאה וכתיבה לקבצים, binary files, שמירה וטעינה של אובייקטים",
  "topics": [
    {
      "id": "8.2",
      "title": "Writing & Reading Files",
      "explanation": "<code>ofstream</code> — כתיבה לקובץ.<br><code>ifstream</code> — קריאה מקובץ.<br><code>fstream</code> — שניהם.",
      "code": "#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Write\n    ofstream out(\"data.txt\");\n    out << \"Hello\" << endl;\n    out << 42 << endl;\n    out.close();\n\n    // Read\n    ifstream in(\"data.txt\");\n    string line;\n    while (getline(in, line)) {\n        cout << line << endl;\n    }\n    in.close();\n}",
      "quiz": [
        {
          "question": "איזה class משמש לכתיבה לקובץ?",
          "options": ["ifstream", "ofstream", "fstream", "filestream"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "כתוב תוכנית שכותבת 5 מספרים לקובץ numbers.txt, ואז קוראת ומדפיסה אותם.",
        "solution": "#include <fstream>\nint main() {\n    ofstream out(\"numbers.txt\");\n    for(int i=1;i<=5;i++) out << i << \"\\n\";\n    out.close();\n    ifstream in(\"numbers.txt\");\n    int n;\n    while(in >> n) cout << n << \" \";\n}"
      }
    },
    {
      "id": "8.3",
      "title": "Opening Files — Modes",
      "explanation": "ניתן לפתוח קובץ במצבים שונים:<br><ul><li><code>ios::in</code> — קריאה</li><li><code>ios::out</code> — כתיבה (מוחק תוכן קיים)</li><li><code>ios::app</code> — הוספה לסוף</li><li><code>ios::binary</code> — מצב בינארי</li></ul>",
      "code": "// Append mode — doesn't overwrite\nofstream log(\"log.txt\", ios::app);\nlog << \"New entry\" << endl;\n\n// Check if opened successfully\nifstream f(\"data.txt\");\nif (!f.is_open()) {\n    cerr << \"Failed to open file!\" << endl;\n    return 1;\n}\n\n// Binary mode\nofstream bin(\"data.bin\", ios::binary);",
      "quiz": [
        {
          "question": "איזה mode מוסיף לסוף קובץ קיים?",
          "options": ["ios::out", "ios::in", "ios::app", "ios::trunc"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "כתוב תוכנית שמוסיפה timestamp לקובץ log.txt בכל הרצה.",
        "solution": "#include <fstream>\n#include <ctime>\nint main() {\n    ofstream log(\"log.txt\", ios::app);\n    time_t t = time(nullptr);\n    log << \"Run at: \" << ctime(&t);\n}"
      }
    },
    {
      "id": "8.4",
      "title": "Binary Files",
      "explanation": "כתיבה בינארית שומרת נתונים כמו שהם בזיכרון — מהיר וקומפקטי. <code>write()</code> / <code>read()</code> עם cast ל-<code>char*</code>.",
      "code": "struct Record {\n    int id;\n    double value;\n    char name[20];\n};\n\n// Write binary\nRecord r = {1, 3.14, \"Test\"};\nofstream out(\"data.bin\", ios::binary);\nout.write(reinterpret_cast<char*>(&r), sizeof(r));\nout.close();\n\n// Read binary\nRecord r2;\nifstream in(\"data.bin\", ios::binary);\nin.read(reinterpret_cast<char*>(&r2), sizeof(r2));\ncout << r2.id << \" \" << r2.value; // 1 3.14",
      "quiz": [
        {
          "question": "למה משתמשים ב-reinterpret_cast<char*> בכתיבה בינארית?",
          "options": ["להמיר ל-string", "כי write/read מצפים ל-char*", "לשיפור ביצועים", "כי binary mode דורש זאת"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "שמור מערך של 3 ints לקובץ בינארי, ואז קרא אותם.",
        "solution": "int arr[3] = {10, 20, 30};\nofstream out(\"arr.bin\", ios::binary);\nout.write(reinterpret_cast<char*>(arr), sizeof(arr));\nout.close();\nint arr2[3];\nifstream in(\"arr.bin\", ios::binary);\nin.read(reinterpret_cast<char*>(arr2), sizeof(arr2));\nfor(int x: arr2) cout << x << \" \"; // 10 20 30"
      }
    }
  ]
}
```

- [ ] **Step 3: Create content/week9.json**

```json
{
  "title": "תכנות גנרי — Templates",
  "description": "Template functions, template classes, generic algorithms",
  "topics": [
    {
      "id": "9.1",
      "title": "Template Functions",
      "explanation": "<strong>Template function</strong> עובדת על כל טיפוס. הקומפיילר מייצר גרסה ספציפית לכל טיפוס שבו משתמשים.",
      "code": "template<typename T>\nT maxOf(T a, T b) {\n    return (a > b) ? a : b;\n}\n\ntemplate<typename T>\nvoid printArray(T arr[], int n) {\n    for(int i=0; i<n; i++)\n        cout << arr[i] << \" \";\n    cout << endl;\n}\n\nint main() {\n    cout << maxOf(3, 7);        // int version\n    cout << maxOf(3.14, 2.72);  // double version\n    cout << maxOf('a', 'z');    // char version\n\n    int arr[] = {1,2,3};\n    printArray(arr, 3);\n}",
      "quiz": [
        {
          "question": "מתי הקומפיילר מייצר את הקוד של template function?",
          "options": ["בהגדרה", "בזמן קישור (link)", "כשמשתמשים בה עם טיפוס מסוים", "אף פעם"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "כתוב template function swap שמחליפה שני ערכים (כל טיפוס).",
        "solution": "template<typename T>\nvoid mySwap(T& a, T& b) {\n    T tmp = a; a = b; b = tmp;\n}\nint main() {\n    int x=1, y=2; mySwap(x,y); cout<<x<<\" \"<<y; // 2 1\n}"
      }
    },
    {
      "id": "9.3",
      "title": "Template Classes",
      "explanation": "גם מחלקות יכולות להיות generic. שימושי למבני נתונים כמו Stack, Queue, Pair.",
      "code": "template<typename T>\nclass Stack {\n    T data[100];\n    int top = -1;\npublic:\n    void push(T val) { data[++top] = val; }\n    T pop() { return data[top--]; }\n    T peek() const { return data[top]; }\n    bool empty() const { return top == -1; }\n};\n\nint main() {\n    Stack<int> si;\n    si.push(1); si.push(2); si.push(3);\n    cout << si.pop(); // 3\n\n    Stack<string> ss;\n    ss.push(\"hello\");\n    cout << ss.peek(); // hello\n}",
      "quiz": [
        {
          "question": "מה ה-syntax ליצירת אובייקט מ-Stack<int>?",
          "options": ["Stack s(int)", "Stack<int> s", "int Stack s", "Stack s<int>"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "הוסף ל-Stack template פונקציה size() שמחזירה את מספר האלמנטים.",
        "solution": "int size() const { return top + 1; }"
      }
    },
    {
      "id": "9.4",
      "title": "Inheriting Template Classes",
      "explanation": "ניתן לרשת ממחלקת template. צריך לציין את הפרמטר כשיורשים.",
      "code": "template<typename T>\nclass Container {\nprotected:\n    T items[100];\n    int count = 0;\npublic:\n    void add(T item) { items[count++] = item; }\n    int size() const { return count; }\n};\n\ntemplate<typename T>\nclass SortedContainer : public Container<T> {\npublic:\n    void addSorted(T item) {\n        // Insert in sorted position\n        int i = this->count;\n        while (i > 0 && this->items[i-1] > item) {\n            this->items[i] = this->items[i-1];\n            i--;\n        }\n        this->items[i] = item;\n        this->count++;\n    }\n};",
      "quiz": [
        {
          "question": "כשיורשים מ-Container<T>, מה ה-syntax הנכון?",
          "options": ["class D : public Container", "class D<T> : public Container<T>", "class D : Container<T>", "template class D extends Container"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "צור MinStack<T> שיורש מ-Stack<T> ומוסיף min() שמחזיר את המינימום.",
        "solution": "template<typename T>\nclass MinStack : public Stack<T> {\n    Stack<T> minStack;\npublic:\n    void push(T val) {\n        Stack<T>::push(val);\n        if(minStack.empty() || val <= minStack.peek())\n            minStack.push(val);\n    }\n    T min() { return minStack.peek(); }\n};"
      }
    }
  ]
}
```

- [ ] **Step 4: Create content/week10.json**

```json
{
  "title": "STL",
  "description": "Standard Template Library — containers, iterators, algorithms",
  "topics": [
    {
      "id": "10.1",
      "title": "STL — מבוא",
      "explanation": "ה-<strong>STL</strong> (Standard Template Library) כוללת:<br><ul><li><strong>Containers</strong>: vector, list, map, set, queue, stack</li><li><strong>Iterators</strong>: מצביעים לאלמנטים</li><li><strong>Algorithms</strong>: sort, find, for_each, count_if</li></ul>",
      "code": "#include <vector>\n#include <algorithm>\n#include <iostream>\nusing namespace std;\n\nint main() {\n    vector<int> v = {5, 3, 1, 4, 2};\n\n    sort(v.begin(), v.end()); // STL algorithm\n\n    for (int x : v)           // range-based for\n        cout << x << \" \";     // 1 2 3 4 5\n\n    auto it = find(v.begin(), v.end(), 3);\n    if (it != v.end())\n        cout << \"Found: \" << *it; // Found: 3\n}",
      "quiz": [
        {
          "question": "מה מחזירה find() כשלא מוצאת?",
          "options": ["nullptr", "-1", "end()", "false"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "צור vector<string> עם 4 שמות. מיין אותו והדפס.",
        "solution": "#include <vector>\n#include <algorithm>\nvector<string> names = {\"David\",\"Alice\",\"Bob\",\"Charlie\"};\nsort(names.begin(), names.end());\nfor(auto& n : names) cout << n << \" \";\n// Alice Bob Charlie David"
      }
    },
    {
      "id": "10.3",
      "title": "Function Objects (Functors)",
      "explanation": "ב-STL, algorithms כמו sort מקבלים <strong>comparator</strong> — שיכול להיות function pointer, functor, או lambda.",
      "code": "struct DescOrder {\n    bool operator()(int a, int b) const {\n        return a > b; // descending\n    }\n};\n\nint main() {\n    vector<int> v = {3,1,4,1,5};\n    sort(v.begin(), v.end(), DescOrder()); // functor\n    for(int x : v) cout << x << \" \"; // 5 4 3 1 1\n\n    // Or with lambda (week 11)\n    sort(v.begin(), v.end(), [](int a, int b){ return a < b; });\n}",
      "quiz": [
        {
          "question": "מה צריך functor שמשמש כ-comparator?",
          "options": ["להיות function", "לממש operator()(T a, T b)", "לרשת מ-Comparator", "להיות static"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "כתוב functor LongerFirst שממיין strings לפי אורך, ארוך יותר קודם.",
        "solution": "struct LongerFirst {\n    bool operator()(const string& a, const string& b) const {\n        return a.size() > b.size();\n    }\n};\nvector<string> v={\"hi\",\"hello\",\"hey\",\"howdy\"};\nsort(v.begin(),v.end(),LongerFirst());\nfor(auto& s:v) cout<<s<<\" \"; // hello howdy hey hi"
      }
    }
  ]
}
```

- [ ] **Step 5: Commit**

```bash
git add content/week7.json content/week8.json content/week9.json content/week10.json
git commit -m "feat: add educational content for weeks 7-10"
```

---

## Task 9: Content — שבועות 11–13

**Files:**
- Create: `content/week11.json`, `content/week12.json`, `content/week13.json`

- [ ] **Step 1: Create content/week11.json**

```json
{
  "title": "STL, Function Objects, Lambda Expressions",
  "description": "STL containers עמוק יותר, lambdas, algorithms",
  "topics": [
    {
      "id": "11.3",
      "title": "Lambda Expressions",
      "explanation": "<strong>Lambda</strong> היא פונקציה אנונימית שניתן להגדיר inline.<br>syntax: <code>[capture](params) -> return { body }</code><br><strong>Capture</strong>: <code>[=]</code> — העתק כל משתנה, <code>[&]</code> — reference, <code>[x]</code> — רק x.",
      "code": "#include <vector>\n#include <algorithm>\n\nint main() {\n    vector<int> v = {1,2,3,4,5,6};\n\n    // Filter even numbers\n    int threshold = 3;\n    auto it = remove_if(v.begin(), v.end(),\n        [threshold](int x) { return x <= threshold; }); // capture threshold\n    v.erase(it, v.end());\n    for(int x : v) cout << x << \" \"; // 4 5 6\n\n    // Sort descending with lambda\n    sort(v.begin(), v.end(), [](int a, int b){ return a > b; });\n\n    // for_each\n    int sum = 0;\n    for_each(v.begin(), v.end(), [&sum](int x){ sum += x; }); // capture by ref\n    cout << sum;\n}",
      "quiz": [
        {
          "question": "מה [&] ב-capture list?",
          "options": ["לא ללכוד כלום", "ללכוד הכל by value", "ללכוד הכל by reference", "ללכוד רק &-variables"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "השתמש ב-lambda עם count_if לספור כמה מספרים בvector גדולים מ-10.",
        "solution": "#include <algorithm>\nvector<int> v={5,12,3,18,7,11};\nint cnt = count_if(v.begin(), v.end(), [](int x){ return x > 10; });\ncout << cnt; // 3"
      }
    },
    {
      "id": "11.1",
      "title": "STL Containers Summary",
      "explanation": "סיכום containers עיקריים:<br><ul><li><code>vector</code> — מערך דינמי, O(1) random access</li><li><code>list</code> — linked list, O(1) insert/delete</li><li><code>map</code> — key-value, sorted by key, O(log n)</li><li><code>unordered_map</code> — hash map, O(1) average</li><li><code>set</code> — ערכים ייחודיים, sorted</li><li><code>queue</code> — FIFO</li><li><code>stack</code> — LIFO</li></ul>",
      "code": "#include <map>\n#include <set>\n#include <queue>\n\nint main() {\n    // map\n    map<string,int> scores;\n    scores[\"Alice\"] = 95;\n    scores[\"Bob\"] = 87;\n    cout << scores[\"Alice\"]; // 95\n\n    // set\n    set<int> unique = {3,1,4,1,5,9,2,6,5};\n    for(int x : unique) cout << x << \" \"; // 1 2 3 4 5 6 9\n\n    // queue\n    queue<string> q;\n    q.push(\"first\"); q.push(\"second\");\n    cout << q.front(); // first\n    q.pop();\n}",
      "quiz": [
        {
          "question": "איזה container מתאים לאחסון זוגות key-value?",
          "options": ["vector", "set", "map", "queue"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "כתוב תוכנית שסופרת את תדירות כל מילה בטקסט באמצעות map<string,int>.",
        "solution": "#include <map>\n#include <sstream>\nmap<string,int> freq;\nstring text = \"hello world hello cpp world cpp cpp\";\nistringstream ss(text);\nstring word;\nwhile(ss >> word) freq[word]++;\nfor(auto& p : freq) cout << p.first << \": \" << p.second << \"\\n\";"
      }
    }
  ]
}
```

- [ ] **Step 2: Create content/week12.json**

```json
{
  "title": "Reference Counting",
  "description": "ניהול זיכרון חכם עם reference counting, shared_ptr",
  "topics": [
    {
      "id": "12",
      "title": "Reference Counting",
      "explanation": "<strong>Reference counting</strong> עוקב אחרי כמה אובייקטים מצביעים לאותו משאב. כשהספירה מגיעה ל-0, המשאב משוחרר אוטומטית.<br><br>C++ מממש זאת ב-<strong>shared_ptr</strong> (ו-weak_ptr, unique_ptr).",
      "code": "#include <memory>\n\nclass Resource {\npublic:\n    Resource() { cout << \"Acquired\" << endl; }\n    ~Resource() { cout << \"Released\" << endl; }\n    void use() { cout << \"Using\" << endl; }\n};\n\nint main() {\n    {\n        shared_ptr<Resource> p1 = make_shared<Resource>(); // count=1\n        {\n            shared_ptr<Resource> p2 = p1; // count=2\n            p2->use();\n        } // p2 destroyed, count=1\n        p1->use();\n    } // p1 destroyed, count=0 → Released!\n\n    // unique_ptr — single ownership\n    unique_ptr<Resource> u = make_unique<Resource>();\n    // unique_ptr<Resource> u2 = u; // ERROR! can't copy\n    unique_ptr<Resource> u2 = move(u); // OK — transfer ownership\n}",
      "quiz": [
        {
          "question": "מתי shared_ptr משחרר את המשאב?",
          "options": ["כשהוא יוצא מ-scope", "כשהspirה מגיעה ל-0", "ידנית בלבד", "כשקוראים ל-delete"],
          "correct": 1
        }
      ],
      "exercise": {
        "prompt": "צור shared_ptr<int> עם ערך 42. צור עותק שני. הדפס use_count() בכל שלב.",
        "solution": "#include <memory>\nshared_ptr<int> p1 = make_shared<int>(42);\ncout << p1.use_count(); // 1\n{\n    shared_ptr<int> p2 = p1;\n    cout << p1.use_count(); // 2\n}\ncout << p1.use_count(); // 1"
      }
    }
  ]
}
```

- [ ] **Step 3: Create content/week13.json**

```json
{
  "title": "דוגמה מסכמת — Student Manager",
  "description": "שילוב כל המושגים: מחלקות, ירושה, STL, קבצים",
  "topics": [
    {
      "id": "13",
      "title": "Student Manager — Full Example",
      "explanation": "דוגמה מסכמת שמשלבת את כל המושגים שנלמדו: מחלקות, ירושה, STL containers, קבצים, ו-smart pointers.",
      "code": "#include <iostream>\n#include <vector>\n#include <memory>\n#include <fstream>\n#include <algorithm>\nusing namespace std;\n\nclass Person {\nprotected:\n    string name;\n    int age;\npublic:\n    Person(string n, int a) : name(n), age(a) {}\n    virtual void print() const {\n        cout << name << \" (age \" << age << \")\";\n    }\n    virtual ~Person() {}\n    string getName() const { return name; }\n};\n\nclass Student : public Person {\n    string id;\n    double gpa;\npublic:\n    Student(string n, int a, string i, double g)\n        : Person(n, a), id(i), gpa(g) {}\n    void print() const override {\n        Person::print();\n        cout << \" | ID: \" << id << \" GPA: \" << gpa << endl;\n    }\n    double getGPA() const { return gpa; }\n    void save(ofstream& f) const {\n        f << name << \",\" << age << \",\" << id << \",\" << gpa << \"\\n\";\n    }\n};\n\nclass StudentManager {\n    vector<shared_ptr<Student>> students;\npublic:\n    void add(shared_ptr<Student> s) { students.push_back(s); }\n\n    void printAll() const {\n        for (auto& s : students) s->print();\n    }\n\n    void sortByGPA() {\n        sort(students.begin(), students.end(),\n            [](const shared_ptr<Student>& a, const shared_ptr<Student>& b) {\n                return a->getGPA() > b->getGPA();\n            });\n    }\n\n    void saveToFile(const string& filename) const {\n        ofstream f(filename);\n        for (auto& s : students) s->save(f);\n    }\n};\n\nint main() {\n    StudentManager mgr;\n    mgr.add(make_shared<Student>(\"Alice\", 20, \"S001\", 3.9));\n    mgr.add(make_shared<Student>(\"Bob\",   21, \"S002\", 3.5));\n    mgr.add(make_shared<Student>(\"Carol\", 22, \"S003\", 3.7));\n\n    mgr.sortByGPA();\n    mgr.printAll();\n    mgr.saveToFile(\"students.csv\");\n}",
      "quiz": [
        {
          "question": "למה StudentManager מחזיק vector<shared_ptr<Student>> ולא vector<Student>?",
          "options": ["ביצועים", "כדי לאפשר polymorphism עתידי וניהול זיכרון אוטומטי", "זה חובה ב-STL", "כי vector לא יכול להחזיק objects"],
          "correct": 1
        },
        {
          "question": "אילו מושגים מהקורס מופיעים בדוגמה זו?",
          "options": ["רק STL", "רק ירושה", "מחלקות, ירושה, virtual, STL, files, smart pointers, lambda", "רק smart pointers"],
          "correct": 2
        }
      ],
      "exercise": {
        "prompt": "הוסף ל-StudentManager פונקציה findByName(string) שמחזירה shared_ptr לסטודנט (או nullptr).",
        "solution": "shared_ptr<Student> findByName(const string& n) {\n    auto it = find_if(students.begin(), students.end(),\n        [&n](const shared_ptr<Student>& s){ return s->getName() == n; });\n    return (it != students.end()) ? *it : nullptr;\n}"
      }
    }
  ]
}
```

- [ ] **Step 4: Commit**

```bash
git add content/week11.json content/week12.json content/week13.json
git commit -m "feat: add educational content for weeks 11-13"
```

---

## Task 10: Smoke Test

- [ ] **Step 1: Run full site**

```bash
node server.js
```

Open `http://localhost:3000` and verify:
- Dashboard shows 13 week cards
- Click week 1 → see topics list
- Click topic 1.1 → see explanation, code block (LTR), quiz, exercise
- Answer quiz → correct/wrong feedback
- Click "סימנתי כקרוא" → checkmark appears on card
- Progress persists after page reload (check `progress.json`)
- Print button visible on week page

- [ ] **Step 2: Verify progress.json is created**

```bash
cat progress.json
# Should show {} or your progress data
```

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "chore: complete C++ OOP learning platform"
```
