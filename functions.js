// functions.js – all the logic, split into small named functions.
let tasks = [];   // the main array of task objects

// ---------- Storage ----------
function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  tasks = saved ? JSON.parse(saved) : defaultTasks.slice();
}
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ---------- Validation (Requirement 8) ----------
function validateForm(data) {
  const errors = [];
  if (data.title.trim().length < 3) errors.push("Title is required (at least 3 characters).");
  if (data.assignee.trim() === "") errors.push("Assigned to cannot be empty.");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email)) errors.push("Enter a valid email, like name@example.com.");
  if (isNaN(data.hours) || data.hours <= 0) errors.push("Estimated hours must be a number above 0.");
  if (data.dueDate === "") errors.push("Choose a due date.");
  return errors;
}

// ---------- Add / Update / Delete (Requirements 3 and 5) ----------
function addRecord(data) {
  const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  tasks.push({ id: newId, ...data, status: "Pending", favorite: false });
  saveTasks();
}
function updateRecord(id, data) {
  const task = tasks.find((t) => t.id === id);
  if (task) Object.assign(task, data);
  saveTasks();
}
function deleteRecord(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
}
function toggleStatus(id) {
  const task = tasks.find((t) => t.id === id);
  task.status = task.status === "Pending" ? "Completed" : "Pending";
  saveTasks();
}
function toggleFavorite(id) {
  const task = tasks.find((t) => t.id === id);
  task.favorite = !task.favorite;
  saveTasks();
}

// ---------- Search, filter, sort (Requirement 6) ----------
function searchRecords(text, status, priority) {
  const query = text.trim().toLowerCase();
  return tasks.filter((t) => {
    const matchesText = t.title.toLowerCase().includes(query) || t.assignee.toLowerCase().includes(query);
    const matchesStatus = status === "all" || t.status === status;
    const matchesPriority = priority === "all" || t.priority === priority;
    return matchesText && matchesStatus && matchesPriority;
  });
}
function sortRecords(list, sortBy) {
  const order = { High: 1, Medium: 2, Low: 3 };
  const copy = list.slice();
  if (sortBy === "title") copy.sort((a, b) => a.title.localeCompare(b.title));
  else if (sortBy === "priority") copy.sort((a, b) => order[a.priority] - order[b.priority]);
  else copy.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  return copy;
}

// ---------- Calculations (Requirement 7) ----------
function isOverdue(task) {
  const today = new Date().toISOString().slice(0, 10);
  return task.status === "Pending" && task.dueDate < today;
}
function calculateStatistics() {
  let completed = 0, overdue = 0, pendingHours = 0;
  for (const t of tasks) {
    if (t.status === "Completed") completed++;
    else pendingHours += Number(t.hours);
    if (isOverdue(t)) overdue++;
  }
  const total = tasks.length;
  return {
    total,
    completed,
    pending: total - completed,
    overdue,
    pendingHours,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100)
  };
}
function countByCategory() {
  const result = {};
  tasks.forEach((t) => {
    if (!result[t.category]) result[t.category] = { total: 0, completed: 0 };
    result[t.category].total++;
    if (t.status === "Completed") result[t.category].completed++;
  });
  return result;
}

// ---------- Display (Requirement 4) ----------
function makeCell(text) {
  const td = document.createElement("td");
  td.textContent = text; // textContent keeps user input safe
  return td;
}
function makeButton(label, onClick, extraClass) {
  const b = document.createElement("button");
  b.textContent = label;
  b.className = "small " + (extraClass || "");
  b.addEventListener("click", onClick);
  return b;
}
function displayStats(containerId) {
  const s = calculateStatistics();
  const items = [
    [s.total, "Total tasks"], [s.pending, "Pending"], [s.completed, "Completed"],
    [s.overdue, "Overdue"], [s.percent + "%", "Done"], [s.pendingHours + " h", "Work left"]
  ];
  const box = document.getElementById(containerId);
  box.innerHTML = "";
  items.forEach(([value, label]) => {
    const div = document.createElement("div");
    div.className = "stat";
    div.innerHTML = "<strong></strong><span></span>";
    div.querySelector("strong").textContent = value;
    div.querySelector("span").textContent = label;
    box.appendChild(div);
  });
}
