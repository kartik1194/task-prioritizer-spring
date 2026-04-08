const API_URL = '/api/tasks';

// State
let tasks = [];
let timerInterval = null;
let timeLeft = 25 * 60; // 25 mins
let isWorkPhase = true;

// DOM Elements
const viewBtns = document.querySelectorAll('.sidebar li');
const views = document.querySelectorAll('.view');
const modal = document.getElementById('task-modal');
const addBtn = document.getElementById('add-task-btn');
const cancelBtn = document.getElementById('cancel-btn');
const form = document.getElementById('task-form');

// API Calls
async function fetchTasks() {
    try {
        const res = await fetch(API_URL);
        tasks = await res.json();
        renderDashboard();
        renderMatrix();
    } catch (err) { console.error('Failed to load tasks', err); }
}

async function saveTask(task) {
    const isEdit = !!task.id;
    const method = isEdit ? 'PUT' : 'POST';
    const url = isEdit ? `${API_URL}/${task.id}` : API_URL;
    
    try {
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(task)
        });
        if (res.ok) fetchTasks();
    } catch (err) { console.error('Error saving task', err); }
}

async function deleteTask(id) {
    if(!confirm("Are you sure you want to delete this task?")) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (res.ok) fetchTasks();
    } catch (err) { console.error('Error deleting task', err); }
}

// UI Rendering
function renderDashboard() {
    const tbody = document.getElementById('tasks-body');
    tbody.innerHTML = '';
    tasks.forEach(t => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${t.title}</strong></td>
            <td>${t.priority}</td>
            <td>${t.deadline ? new Date(t.deadline).toLocaleString() : '-'}</td>
            <td>${t.status}</td>
            <td class="action-links">
                <span class="edit-link" onclick="openModal(${t.id})">Edit</span>
                <span class="delete-link" onclick="deleteTask(${t.id})">Delete</span>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function renderMatrix() {
    document.getElementById('list-do').innerHTML = '';
    document.getElementById('list-schedule').innerHTML = '';
    document.getElementById('list-delegate').innerHTML = '';
    document.getElementById('list-eliminate').innerHTML = '';

    tasks.forEach(t => {
        const li = document.createElement('li');
        li.textContent = t.title;
        
        if (t.important && t.urgent) {
            document.getElementById('list-do').appendChild(li);
        } else if (t.important && !t.urgent) {
            document.getElementById('list-schedule').appendChild(li);
        } else if (!t.important && t.urgent) {
            document.getElementById('list-delegate').appendChild(li);
        } else {
            document.getElementById('list-eliminate').appendChild(li);
        }
    });
}

// Interactions
viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        viewBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        views.forEach(v => v.classList.remove('active-view'));
        document.getElementById(btn.dataset.target).classList.add('active-view');
    });
});

addBtn.onclick = () => openModal();
cancelBtn.onclick = () => { modal.classList.remove('active'); form.reset(); }

function openModal(id = null) {
    form.reset();
    document.getElementById('model-title') && (document.getElementById('model-title').textContent = id ? "Edit Task" : "Add Task");
    document.getElementById('task-id').value = id || '';
    
    if (id) {
        const t = tasks.find(x => x.id === id);
        if (t) {
            document.getElementById('task-title').value = t.title;
            document.getElementById('task-desc').value = t.description || '';
            if (t.deadline) {
                // Formatting correctly for datetime-local
                document.getElementById('task-deadline').value = t.deadline.slice(0, 16); 
            }
            document.getElementById('task-priority').value = t.priority;
            document.getElementById('task-important').checked = t.important;
            document.getElementById('task-urgent').checked = t.urgent;
            document.getElementById('task-status').value = t.status;
        }
    }
    modal.classList.add('active');
}

form.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('task-id').value;
    const task = {
        title: document.getElementById('task-title').value,
        description: document.getElementById('task-desc').value,
        deadline: document.getElementById('task-deadline').value || null,
        priority: document.getElementById('task-priority').value,
        important: document.getElementById('task-important').checked,
        urgent: document.getElementById('task-urgent').checked,
        status: document.getElementById('task-status').value,
    };
    if (id) task.id = id;
    
    saveTask(task);
    modal.classList.remove('active');
};

// Pomodoro Timer
function updateTimerDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    document.getElementById('time-lbl').textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

document.getElementById('start-btn').onclick = () => {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            isWorkPhase = !isWorkPhase;
            timeLeft = isWorkPhase ? 25 * 60 : 5 * 60;
            document.getElementById('phase-lbl').textContent = isWorkPhase ? "Work" : "Break";
            updateTimerDisplay();
            if (Notification.permission === "granted") {
                new Notification("Pomodoro", { body: isWorkPhase ? "Time to focus!" : "Take a 5 minute break!" });
            }
        }
    }, 1000);
};

document.getElementById('pause-btn').onclick = () => {
    clearInterval(timerInterval);
    timerInterval = null;
};

document.getElementById('reset-btn').onclick = () => {
    clearInterval(timerInterval);
    timerInterval = null;
    isWorkPhase = true;
    timeLeft = 25 * 60;
    document.getElementById('phase-lbl').textContent = "Work";
    updateTimerDisplay();
};

// Request Notification Permission
if ("Notification" in window && Notification.permission !== "granted") {
    Notification.requestPermission();
}

// Boot
fetchTasks();
updateTimerDisplay();
