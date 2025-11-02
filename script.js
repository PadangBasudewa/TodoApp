    document.addEventListener("DOMContentLoaded", () => {
  const taskForm = document.getElementById("task-form");
  const taskInput = document.getElementById("task-input");
  const taskPriority = document.getElementById("task-priority");
  const taskDate = document.getElementById("task-date");
  const formError = document.getElementById("form-error");

  const taskList = document.getElementById("task-list");
  const itemsLeft = document.getElementById("items-left");
  const clearCompletedBtn = document.getElementById("clear-completed-btn");
  const overdueCountBtn = document.getElementById("overdue-count-btn"); // ubah jadi ambil by ID

  const filterBtns = document.querySelectorAll(".filter-btn");
  let currentFilter = "All";
  let tasks = [];

  //  Update jumlah task tersisa
  function updateItemsLeft() {
    const today = new Date().toISOString().split("T")[0];
    const activeCount = tasks.filter(
      (t) => !t.completed && t.date >= today
    ).length;
    itemsLeft.textContent = activeCount;
  }

  //  Render ulang daftar task berdasarkan filter
  function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;
    if (currentFilter === "Active") {
      filteredTasks = tasks.filter((t) => !t.completed);
    } else if (currentFilter === "Completed") {
      filteredTasks = tasks.filter((t) => t.completed);
    } else if (currentFilter === "Overdue") {
    const today = new Date().toISOString().split("T")[0];
    filteredTasks = tasks.filter((t) => !t.completed && t.date < today);
  }

    filteredTasks.forEach((task, index) => {
      const li = document.createElement("li");
      const today = new Date().toISOString().split("T")[0];
      const isOverdue = !task.completed && task.date < today;
      
      //formattanggal
      const formattedDate = new Date(task.date).toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    });

      li.className = `task-item ${task.completed ? "completed" : ""} ${isOverdue ? "overdue" : ""}`;
      li.setAttribute("data-index", index);
      li.setAttribute("role", "listitem");


      li.innerHTML = `
        <div class="task-content">
          <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""} aria-label="Mark task as complete">
          <span class="task-desc">${task.text}</span>
          <span class="task-meta">📅 ${formattedDate} • 🔥 ${task.priority}</span>
          <button class="delete-btn" aria-label="Delete task">✖</button>
        </div>
      `;

      taskList.appendChild(li);
    });
    
    if (filteredTasks.length === 0) {
    taskList.innerHTML = "";
    }
    // hitung Completed & Overdue
    const completedCountBtn = document.getElementById("completed-count-btn");
    const overdueCountBtn = document.querySelector(".filter-btn:nth-child(2)");

    const completedTasks = tasks.filter((t) => t.completed).length;
    const overdueTasks = tasks.filter((t) => !t.completed && t.date < new Date().toISOString().split("T")[0]).length;

    completedCountBtn.textContent = `Completed (${completedTasks})`;
    overdueCountBtn.textContent = `Overdue (${overdueTasks})`;

    updateItemsLeft();
  }

  //  Tambah task baru
  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = taskInput.value.trim();
    const priority = taskPriority.value;
    const date = taskDate.value;

    if (text.length < 3) {
      formError.textContent = "Task description must be at least 3 characters.";
      formError.style.display = "block";
      return;
    }
    formError.style.display = "none";

    const newTask = {
      text,
      priority,
      date,
      completed: false,
    };

    tasks.push(newTask);
    taskForm.reset();
    renderTasks();
  });

  //  Toggle dan hapus task
  taskList.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
    const index = li.getAttribute("data-index");

    if (e.target.classList.contains("task-checkbox")) {
      tasks[index].completed = e.target.checked;
      renderTasks();
    }

    if (e.target.classList.contains("delete-btn")) {
      tasks.splice(index, 1);
      renderTasks();
    }
  });

  //  Filter: All, Active, Completed
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.setAttribute("aria-selected", "false"));
      btn.setAttribute("aria-selected", "true");
      currentFilter = btn.textContent.trim();
      renderTasks();
    });
  });

 // Hapus semua task (completed maupun belum)
    clearCompletedBtn.addEventListener("click", () => {
        if (tasks.length === 0) return;
        const confirmDelete = confirm("Are you sure you want to delete all tasks?");
        if (confirmDelete) {
            tasks = [];
            renderTasks();
        }
    });
});
