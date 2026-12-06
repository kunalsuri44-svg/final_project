# TaskFlow – Task Management System

Final Team Project (JavaScript) — HTML, CSS and JavaScript only.

**Team members:** _add names here_

## What it does
TaskFlow lets users create, organize, update, delete and track tasks and deadlines.

## How to run
Open `index.html` in a browser (or use the Live Server extension in Visual Studio Code).
Tasks are saved in the browser with `localStorage`, so they stay after refreshing.

## Pages
- `index.html` – home page and quick statistics
- `pages/dashboard.html` – statistics, tasks by category, next deadlines
- `pages/management.html` – add, edit, delete, search, filter and sort tasks

## Files
- `js/data.js` – starting array of task objects
- `js/functions.js` – addRecord, updateRecord, deleteRecord, searchRecords, sortRecords, calculateStatistics, validateForm, displayStats
- `js/app.js` – events and page setup

## Requirements checklist
1. Professional UI, navigation, responsive CSS – `css/style.css`
2. Array of objects (`tasks`) – `data.js`, `functions.js`
3. Add records with a form and validation – `addRecord`, `validateForm`
4. Display records dynamically – `displayRecords` in `app.js`
5. Update and delete records – `updateRecord`, `deleteRecord`
6. Search and filter, with a "no results" message – `searchRecords`
7. Calculations: totals, completion %, overdue count, pending hours, tasks per category – `calculateStatistics`, `countByCategory`
8. Validation and messages – `validateForm`, `showMessage`
9. Named functions – `functions.js`
10. Interactive features: show/hide form, sort, filter, complete/reopen, favorites (★), delete confirmation, reset form, edit mode

## Team contributions
| Member | Contribution |
|---|---|
| | |

## AI use
Document any AI assistance here. Every member must be able to explain every function.
