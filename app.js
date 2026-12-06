// app.js – connects the page to the functions (events and page setup).
loadTasks();

// Show a confirmation or error message (Requirement 8)
function showMessage(text, isError) {
  const box = document.getElementById("message");
  box.textContent = text;
  box.className = "message " + (isError ? "error" : "success");
}

// ----- Home page -----
if (document.getElementById("homeStats")) displayStats("homeStats");

// ----- Dashboard page -----
if (document.getElementById("dashStats")) {
  displayStats("dashStats");

  const body = document.getElementById("categoryBody");
  const categories = countByCategory();
  for (const name in categories) {
    const tr = document.createElement("tr");
    tr.append(makeCell(name), makeCell(categories[name].total), makeCell(categories[name].completed));
    body.appendChild(tr);
  }

  const list = document.getElementById("upcomingList");
  const next = sortRecords(tasks.filter((t) => t.status === "Pending"), "dueDate").slice(0, 5);
  if (next.length === 0) list.innerHTML = "<li>No pending tasks. Nice work!</li>";
  next.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t.dueDate + " – " + t.title + " (" + t.assignee + ")" + (isOverdue(t) ? " – overdue" : "");
    list.appendChild(li);
  });
}

// ----- Management page -----
if (document.getElementById("taskForm")) {
  const form = document.getElementById("taskForm");

  function readForm() {
    return {
      title: document.getElementById("title").value,
      assignee: document.getElementById("assignee").value,
      email: document.getElementById("email").value,
      category: document.getElementById("category").value,
      priority: document.getElementById("priority").value,
      hours: parseFloat(document.getElementById("hours").value),
      dueDate: document.getElementById("dueDate").value
    };
  }

  function resetForm() {
    form.reset();
    document.getElementById("taskId").value = "";
    document.getElementById("formTitle").textContent = "Add a task";
    document.getElementById("saveBtn").textContent = "Add task";
  }

  function startEdit(task) {
    document.getElementById("taskId").value = task.id;
    ["title", "assignee", "email", "category", "priority", "hours", "dueDate"].forEach((f) => {
      document.getElementById(f).value = task[f];
    });
    document.getElementById("formTitle").textContent = "Edit task";
    document.getElementById("saveBtn").textContent = "Save changes";
    document.getElementById("formSection").hidden = false;
    document.getElementById("toggleFormBtn").textContent = "Hide form";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Draw the table from the array (Requirement 4)
  function displayRecords() {
    const found = searchRecords(
      document.getElementById("searchInput").value,
      document.getElementById("statusFilter").value,
      document.getElementById("priorityFilter").value
    );
    const list = sortRecords(found, document.getElementById("sortSelect").value);

    const body = document.getElementById("taskBody");
    body.innerHTML = "";
    document.getElementById("emptyMessage").hidden = list.length > 0;
    document.getElementById("resultCount").textContent = "Showing " + list.length + " of " + tasks.length + " tasks";

    list.forEach((t) => {
      const tr = document.createElement("tr");
      if (t.status === "Completed") tr.className = "done";
      if (isOverdue(t)) tr.className = "overdue";

      const star = document.createElement("td");
      star.appendChild(makeButton(t.favorite ? "★" : "☆", () => { toggleFavorite(t.id); refresh(); }, "star"));

      const actions = document.createElement("td");
      actions.className = "actions";
      actions.append(
        makeButton(t.status === "Pending" ? "Complete" : "Reopen", () => { toggleStatus(t.id); refresh(); }),
        makeButton("Edit", () => startEdit(t)),
        makeButton("Delete", () => {
          if (confirm('Delete "' + t.title + '"?')) {
            deleteRecord(t.id);
            showMessage("Task deleted.", false);
            refresh();
          }
        }, "danger")
      );

      tr.append(star, makeCell(t.title), makeCell(t.assignee), makeCell(t.priority), makeCell(t.dueDate), makeCell(t.status), actions);
      body.appendChild(tr);
    });
  }

  function refresh() {
    displayRecords();
    displayStats("manageStats");
  }

  // Submit: validate, then add or update
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = readForm();
    const errors = validateForm(data);
    if (errors.length > 0) { showMessage(errors.join(" "), true); return; }

    const id = document.getElementById("taskId").value;
    if (id) { updateRecord(Number(id), data); showMessage("Task updated.", false); }
    else { addRecord(data); showMessage("Task added.", false); }
    resetForm();
    refresh();
  });

  document.getElementById("resetBtn").addEventListener("click", resetForm);

  // Show / hide the form
  document.getElementById("toggleFormBtn").addEventListener("click", (e) => {
    const section = document.getElementById("formSection");
    section.hidden = !section.hidden;
    e.target.textContent = section.hidden ? "Show form" : "Hide form";
  });

  // Search, filter and sort update the table as the user types or chooses
  ["searchInput", "statusFilter", "priorityFilter", "sortSelect"].forEach((id) => {
    document.getElementById(id).addEventListener("input", displayRecords);
  });

  refresh();
}
