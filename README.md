# Student Directory (React + Vite)

![screenshot](/public/screenshot.png)

A simple student directory application built with React and Vite. It allows users to view, search, filter, sort, add, and manage student records in a user-friendly interface.

## Features

- View students in **grid** or **list** layout.
- Search students by name.
- Filter by attendance status: **All / Present / Absent**.
- Sort by **name** or **grade**.
- Add new students via modal form.
- Toggle student attendance status.
- Delete students with confirmation modal.
- Highlight top performers (grade > 90) with a badge.

## Getting Started

### Cloning the repository

```bash
git clone https://github.com/jatisusan/student-dir.git
```

### Installation

```bash
npm install
```

### Running the project

```bash
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Notes

- This project currently uses in-memory state (`useState`) and mock seed data from `src/constants/index.js`.
- Data is not persisted across page refreshes.
