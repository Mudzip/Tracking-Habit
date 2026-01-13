// Orbit Habit Tracker Logic

// State management
let habits = JSON.parse(localStorage.getItem('orbit_habits')) || [];
const today = new Date().toISOString().split('T')[0];

// DOM Elements
const habitsList = document.getElementById('habitsList');
const habitModal = document.getElementById('habitModal');
const addHabitBtn = document.getElementById('addHabitBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const habitForm = document.getElementById('habitForm');
const currentDateEl = document.getElementById('currentDate');
const progressCircle = document.querySelector('.progress-ring__circle');
const progressText = document.getElementById('progressText');
const completedVal = document.getElementById('completedVal');
const streakVal = document.getElementById('streakVal');
const modalTitle = document.getElementById('modalTitle');
const editHabitIdInput = document.getElementById('editHabitId');
const submitBtn = document.getElementById('submitBtn');

// Progress Ring Config
const radius = progressCircle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;
progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
progressCircle.style.strokeDashoffset = circumference;

// Init
function init() {
    renderDate();
    renderHabits();
    updateStats();
}

function renderDate() {
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    currentDateEl.innerText = new Date().toLocaleDateString('en-US', options);
}

function renderHabits() {
    habitsList.innerHTML = '';

    if (habits.length === 0) {
        habitsList.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-seedling"></i>
                <p>Start your journey by adding a new habit.</p>
            </div>`;
        return;
    }

    habits.forEach(habit => {
        const isCompleted = habit.completedDays.includes(today);

        const card = document.createElement('div');
        card.className = `habit-card ${isCompleted ? 'completed' : ''}`;

        // Icon mapping
        let iconClass = 'fa-star';
        if (habit.category === 'health') iconClass = 'fa-heart-pulse';
        if (habit.category === 'learn') iconClass = 'fa-brain';
        if (habit.category === 'create') iconClass = 'fa-pen-nib';
        if (habit.category === 'other') iconClass = 'fa-ellipsis';

        // Color mapping
        let catColor = '--text-primary';
        if (habit.category === 'health') catColor = '--cat-health';
        if (habit.category === 'learn') catColor = '--cat-learn';
        if (habit.category === 'create') catColor = '--cat-create';
        if (habit.category === 'other') catColor = '--cat-other';

        card.innerHTML = `
            <div class="habit-info">
                <div class="habit-icon" style="color: var(${catColor})">
                    <i class="fa-solid ${iconClass}"></i>
                </div>
                <div class="habit-text">
                    <h4>${habit.name}</h4>
                    <p>${habit.streak} day streak</p>
                </div>
            </div>
            <div style="display: flex; align-items: center;">
                <button class="check-btn" onclick="toggleHabit('${habit.id}')">
                    <i class="fa-solid fa-check"></i>
                </button>
                <button class="edit-btn" onclick="editHabit('${habit.id}')">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="delete-btn" onclick="deleteHabit('${habit.id}')">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        habitsList.appendChild(card);
    });
}

function updateStats() {
    const total = habits.length;
    if (total === 0) {
        setProgress(0);
        completedVal.innerText = 0;
        streakVal.innerText = 0;
        return;
    }

    const completedToday = habits.filter(h => h.completedDays.includes(today)).length;
    const percentage = Math.round((completedToday / total) * 100);

    // Calculate total streak (sum of all streaks)
    const totalStreak = habits.reduce((acc, curr) => acc + curr.streak, 0);

    setProgress(percentage);
    completedVal.innerText = `${completedToday}/${total}`;
    streakVal.innerText = totalStreak;
}

function setProgress(percent) {
    const offset = circumference - (percent / 100) * circumference;
    progressCircle.style.strokeDashoffset = offset;
    progressText.innerText = `${percent}%`;
}

// User Actions

window.toggleHabit = (id) => {
    const habitIndex = habits.findIndex(h => h.id === id);
    if (habitIndex === -1) return;

    const habit = habits[habitIndex];
    if (habit.completedDays.includes(today)) {
        // Uncheck
        habit.completedDays = habit.completedDays.filter(d => d !== today);
        habit.streak = Math.max(0, habit.streak - 1); // Simple logic for now
    } else {
        // Check
        habit.completedDays.push(today);
        habit.streak += 1;
        triggerConfetti(habitIndex);
    }

    saveAndRender();
};

// EDIT HABIT - Opens modal in edit mode
window.editHabit = (id) => {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;

    // Set form to edit mode
    editHabitIdInput.value = id;
    document.getElementById('habitName').value = habit.name;

    // Select the correct category radio
    const categoryRadio = document.querySelector(`input[name="category"][value="${habit.category}"]`);
    if (categoryRadio) categoryRadio.checked = true;

    // Update modal UI for edit mode
    modalTitle.innerText = 'Edit Habit';
    submitBtn.innerText = 'Update Habit';

    habitModal.classList.add('active');
    document.getElementById('habitName').focus();
};

// DELETE HABIT - with inline confirmation
let pendingDeleteId = null;

window.deleteHabit = (id) => {
    // If already pending delete for this id, confirm and delete
    if (pendingDeleteId === id) {
        habits = habits.filter(h => h.id !== id);
        pendingDeleteId = null;
        saveAndRender();
        showToast('Habit deleted!');
        return;
    }

    // First click - set pending and show confirmation state
    pendingDeleteId = id;
    showToast('Click delete again to confirm');

    // Auto-reset after 3 seconds
    setTimeout(() => {
        if (pendingDeleteId === id) {
            pendingDeleteId = null;
        }
    }, 3000);
};

function saveAndRender() {
    localStorage.setItem('orbit_habits', JSON.stringify(habits));
    renderHabits();
    updateStats();
}

function triggerConfetti(index) {
    // Simple visual feedback could go here, for now handled by CSS animation in list
}

// Modal Handling

function openModalForCreate() {
    // Reset form and set to create mode
    habitForm.reset();
    editHabitIdInput.value = '';
    modalTitle.innerText = 'New Habit';
    submitBtn.innerText = 'Launch Habit';
    habitModal.classList.add('active');
    document.getElementById('habitName').focus();
}

addHabitBtn.addEventListener('click', openModalForCreate);

closeModalBtn.addEventListener('click', () => {
    habitModal.classList.remove('active');
});

habitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('habitName').value;
    const category = document.querySelector('input[name="category"]:checked').value;
    const editId = editHabitIdInput.value;

    if (editId) {
        // UPDATE existing habit
        const habitIndex = habits.findIndex(h => h.id === editId);
        if (habitIndex !== -1) {
            habits[habitIndex].name = name;
            habits[habitIndex].category = category;
        }
    } else {
        // CREATE new habit
        const newHabit = {
            id: Date.now().toString(),
            name: name,
            category: category,
            streak: 0,
            completedDays: []
        };
        habits.push(newHabit);
    }

    saveAndRender();

    habitForm.reset();
    editHabitIdInput.value = '';
    habitModal.classList.remove('active');
});

// Click outside to close
habitModal.addEventListener('click', (e) => {
    if (e.target === habitModal) {
        habitModal.classList.remove('active');
    }
});

// Toast notification
function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Run
init();
