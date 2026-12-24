// Each task has its own data and ordinary methods so "this" refers to the task.
function createTask(title, minutes, completed) {
    return {
        title: title,
        minutes: minutes,
        completed: completed,
        complete() {
            this.completed = true;
        },
        describe() {
            const status = this.completed ? "Completed" : "Pending";
            return this.title + " - " + this.minutes + " minutes - " + status;
        }
    };
}

// A new array and new objects are created every time tasks are reset.
function createInitialTasks() {
    return [
        createTask("Read HTML notes", 25, false),
        createTask("Practice CSS", 30, true),
        createTask("Solve JavaScript exercises", 45, false),
        createTask("Review quiz", 15, false)
    ];
}

let tasks = createInitialTasks();

const statusFilter = document.getElementById("statusFilter");
const completeAll = document.getElementById("completeAll");
const resetTasks = document.getElementById("resetTasks");
const summary = document.getElementById("summary");
const message = document.getElementById("message");
const taskList = document.getElementById("taskList");

// Filtering returns a new array without deleting any stored tasks.
function getVisibleTasks(allTasks, filter) {
    return allTasks.filter(task => {
        if (filter === "pending") {
            return !task.completed;
        } else if (filter === "completed") {
            return task.completed;
        } else {
            return true;
        }
    });
}

// Arrow function expression: add only the minutes in the given array.
const getTotalMinutes = visibleTasks =>
    visibleTasks.reduce((sum, task) => sum + task.minutes, 0);

function render() {
    const visibleTasks = getVisibleTasks(tasks, statusFilter.value);
    const labels = visibleTasks.map(task => task.describe());
    const total = getTotalMinutes(visibleTasks);

    // Clear previous rows and messages before showing the new filtered view.
    taskList.textContent = "";
    message.textContent = "";
    const taskWord = visibleTasks.length === 1 ? " task, " : " tasks, ";
    summary.textContent = visibleTasks.length + taskWord + total + " minutes";

    if (visibleTasks.length === 0) {
        message.textContent = "No tasks match this filter.";
    }

    for (const label of labels) {
        const li = document.createElement("li");
        li.textContent = label;
        taskList.appendChild(li);
    }
}

function markAllCompleted() {
    // Use the full stored array, not just the currently visible tasks.
    for (const task of tasks) {
        task.complete();
    }
    render();
}

function reset() {
    tasks = createInitialTasks();
    statusFilter.value = "all";
    render();
}

// Register the handlers once, then display the initial dashboard.
statusFilter.addEventListener("change", render);
completeAll.addEventListener("click", markAllCompleted);
resetTasks.addEventListener("click", reset);
render();
