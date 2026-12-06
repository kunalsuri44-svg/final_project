// data.js – starting data. Each task is an object; all tasks live in an array.
const STORAGE_KEY = "taskflow_tasks";

const defaultTasks = [
  { id: 1, title: "Plan the project", assignee: "Alex", email: "alex@example.com", category: "Team", priority: "High", hours: 2, dueDate: "2026-12-01", status: "Completed", favorite: false },
  { id: 2, title: "Build the HTML and CSS", assignee: "Sam", email: "sam@example.com", category: "School", priority: "Medium", hours: 4, dueDate: "2026-12-03", status: "Pending", favorite: true },
  { id: 3, title: "Write JavaScript functions", assignee: "Alex", email: "alex@example.com", category: "School", priority: "High", hours: 6, dueDate: "2026-12-05", status: "Pending", favorite: false },
  { id: 4, title: "Record final demonstration", assignee: "Sam", email: "sam@example.com", category: "Team", priority: "Low", hours: 1.5, dueDate: "2026-12-08", status: "Pending", favorite: false }
];
