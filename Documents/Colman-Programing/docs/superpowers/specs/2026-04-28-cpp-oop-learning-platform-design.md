# C++ OOP Learning Platform — Design Spec
Date: 2026-04-28

## Overview
A local interactive learning website for the Colman C++ Object-Oriented Programming course. Covers all 13 weeks of the course curriculum. Runs locally via Node.js + Express; progress saved to a local JSON file.

## Stack
- **Backend:** Node.js + Express (static file serving + progress API)
- **Frontend:** HTML / CSS / Vanilla JS — no build step required
- **Storage:** `progress.json` in project root (read/write via API)
- **Start:** `npm install` once, then `node server.js` → `http://localhost:3000`

## Language & Layout
- **RTL layout** (`dir="rtl"`) on the entire page
- **Hebrew** — all UI labels, headings, buttons, navigation (`text-align: right`, Hebrew font)
- **English** — all C++ code, technical terms, code examples (`dir="ltr"`, monospace font, wrapped in a visually distinct container)
- Hebrew and English content are never mixed inline; English appears only inside dedicated code/term blocks

## File Structure
```
Colman-Programing/
  server.js           — Express server, serves static files + /api/progress
  progress.json       — progress state (auto-created on first run)
  package.json
  public/
    index.html        — dashboard
    week.html         — week/topic view (loaded dynamically)
    style.css         — VS Code Dark theme
    app.js            — frontend logic
  content/
    week1.json        — topic content for week 1
    ...
    week13.json
```

## Pages

### Dashboard (`index.html`)
- Overall progress bar (% of all topics completed)
- 13 week cards showing: week title, status badge (לא התחלתי / בתהליך / הושלם), per-week progress bar
- "המשך מאיפה עצרת" button — navigates to the last in-progress topic
- Weeks are not locked; all accessible from day one

### Week View
- List of all topics in the week
- Each topic shows completion checkmarks: קריאה ✓ · חידון ✓ · תרגיל ✓
- "סיכום להדפסה" button — opens print view for the whole week

### Topic View
Each topic contains four sequential sections:
1. **הסבר** — Hebrew explanation of the concept with English technical terms highlighted
2. **דוגמת קוד** — C++ code block with syntax highlighting (ltr, monospace), copyable
3. **חידון** — multiple choice quiz (3–5 questions); shows correct/incorrect feedback inline
4. **תרגיל** — coding exercise prompt + "הצג פתרון" toggle button

Completing each section marks it in `progress.json` automatically (no manual save needed).

### Print View
- Clean white background, no nav/sidebar
- Full week content: explanations + code examples
- Triggered via browser print dialog (`window.print()`)

## API (server.js)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/progress` | Returns `progress.json` contents |
| POST | `/api/progress` | Overwrites `progress.json` with request body |

## Progress Data Format (`progress.json`)
```json
{
  "week_1": {
    "1.1": { "read": true, "quiz": true, "exercise": false },
    "1.2": { "read": false, "quiz": false, "exercise": false }
  },
  "week_2": { ... }
}
```

## Visual Design
- **Theme:** VS Code Dark (`#1e1e1e` background, `#252526` cards, `#569cd6` / `#4ec9b0` / `#dcdcaa` accent colors)
- **Code blocks:** `#1e1e1e` background, syntax color classes matching VS Code token colors
- **Typography:** Hebrew UI uses system Hebrew font stack; code uses `'Consolas', 'Courier New', monospace`
- **Responsive:** Works on desktop; mobile not a priority

## Content Coverage
All 13 weeks from the course MOOC:
1. מבוא ל-OOP ו-C++ (motivation, syntax, parameter passing, `this`)
2. בנאים והרסנים (CTORs, init list, CCTOR, DTOR)
3. נושאים נוספים (error handling, auto-casting, const, static, friend)
4. העמסת אופרטורים (5 parts + move semantics)
5. ירושה (concepts, constructors, stack example, assignment operator)
6. פולימורפיזם (virtual, dynamic binding, abstract classes, vtables)
7. ירושה מרובה (permissions, diamond of death)
8. קבצים (save/load objects, read/write, binary files)
9. תבניות (template functions/classes, inheritance)
10. STL (linked list, function objects, static vs dynamic design)
11. STL, Function Objects, Lambda Expressions
12. Reference Counting
13. דוגמה מסכמת (Student Manager)
