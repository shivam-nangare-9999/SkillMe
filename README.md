# TaskFlow — Collaborative Sprint & Kanban Workspace

Week 1 milestone: Static Kanban board layout built with semantic HTML5 and modern CSS Grid.

## Features Implemented (Week 1)
- **Header & Add Task Form**: App branding alongside a task title input, priority selector (`Low`, `Medium`, `High`), and submit button (static placeholder for Week 2 JavaScript).
- **3-Column Kanban Board**: `To Do`, `In Progress`, and `Done` columns laid out side by side using CSS Grid (`grid-template-columns: repeat(3, 1fr)`), each with a heading, task count, and `min-height` drop-area sizing.
- **Reusable Task Cards**: Consistent `.task-card` styling with a `.task-title`, due date, short description, and colour-coded priority badges powered by CSS custom properties (`.priority-high`, `.priority-medium`, `.priority-low`).
- **Responsive Layout**: Columns stack vertically on screens narrower than `700px` via a CSS media query.

## Project Structure
```text
TaskFlow/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Preview
Open `index.html` directly in your browser (or serve the folder with a local static server).
