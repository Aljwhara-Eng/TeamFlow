const pageTitle = document.getElementById('page-title');
const pageContent = document.getElementById('page-content');
const navItems = document.querySelectorAll('.nav-item[data-page]');
const storageKey = 'teamflow-tasks';
const validStatuses = ['To Do', 'In Progress', 'Completed'];
const validPriorities = ['Low', 'Medium', 'High'];

let tasks = [];
try {
    const storedTasks = JSON.parse(localStorage.getItem(storageKey) || '[]');
    tasks = Array.isArray(storedTasks) ? storedTasks : [];
} catch (error) {
    console.error('Unable to read saved TeamFlow tasks.', error);
}

let currentPage = 'Dashboard';

const icon = (name) => {
    const paths = {
        tasks: '<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M8 9h8M8 13h5"/>',
        check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
        progress: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
        calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        sparkle: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
        trend: '<path d="m4 16 5-5 4 3 7-8M14 6h6v6"/>'
    };
    return `<svg class="inline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.tasks}</svg>`;
};

function saveTasks() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch (error) {
        console.error('Unable to save TeamFlow tasks.', error);
        window.alert('Your changes could not be saved in this browser.');
    }
}

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[character]));
}

function getTaskCounts() {
    return {
        total: tasks.length,
        completed: tasks.filter((task) => task.status === 'Completed').length,
        inProgress: tasks.filter((task) => task.status === 'In Progress').length,
        toDo: tasks.filter((task) => task.status === 'To Do' || !validStatuses.includes(task.status)).length
    };
}

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
}

function formatToday() {
    return new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
}

function renderStatCard(label, value, detail, iconName, tone) {
    return `
        <article class="stat-card ${tone}">
            <div class="stat-card-top"><span class="stat-label">${label}</span><span class="stat-icon">${icon(iconName)}</span></div>
            <div class="stat-value">${value}</div>
            <div class="stat-detail">${detail}</div>
        </article>`;
}

function renderTaskRow(task, compact = false) {
    const priority = validPriorities.includes(task.priority) ? task.priority : 'Medium';
    const status = validStatuses.includes(task.status) ? task.status : 'To Do';
    return `
        <article class="task-item${compact ? ' compact-task' : ''}" data-task-id="${escapeHTML(task.id)}">
            <span class="task-check ${status === 'Completed' ? 'is-complete' : ''}" aria-hidden="true">${status === 'Completed' ? '✓' : ''}</span>
            <div class="task-copy">
                <h3>${escapeHTML(task.title || 'Untitled task')}</h3>
                <p>${escapeHTML(task.description || 'No description added')}</p>
            </div>
            <span class="priority-badge priority-${priority.toLowerCase()}"><span></span>${priority}</span>
            <label class="sr-only" for="status-${escapeHTML(task.id)}">Status for ${escapeHTML(task.title || 'task')}</label>
            <select class="status-select status-${status.toLowerCase().replace(/\s/g, '-')}" id="status-${escapeHTML(task.id)}" data-action="status">
                ${validStatuses.map((option) => `<option value="${option}" ${status === option ? 'selected' : ''}>${option}</option>`).join('')}
            </select>
            <div class="task-actions">
                <button class="task-action edit-action" type="button" data-action="edit" aria-label="Edit ${escapeHTML(task.title || 'task')}" title="Edit task">✎</button>
                <button class="task-action delete-action" type="button" data-action="delete" aria-label="Delete ${escapeHTML(task.title || 'task')}" title="Delete task">×</button>
            </div>
        </article>`;
}

function renderEmptyState(title, message, actionLabel = '', actionPage = '') {
    return `
        <div class="empty-state">
            <div class="empty-illustration" aria-hidden="true"><span class="empty-sun"></span><span class="empty-card"><i></i><i></i><i></i></span><span class="empty-spark">✦</span></div>
            <h3>${title}</h3>
            <p>${message}</p>
            ${actionLabel ? `<button class="text-button" type="button" data-go-page="${actionPage}">${actionLabel} ${icon('arrow')}</button>` : ''}
        </div>`;
}

function renderDashboard() {
    const counts = getTaskCounts();
    const completion = counts.total ? Math.round((counts.completed / counts.total) * 100) : 0;
    const recentTasks = [...tasks].slice(-4).reverse();
    const activity = [...tasks].slice(-3).reverse();

    return `
        <div class="dashboard-view">
            <section class="welcome-section">
                <div class="welcome-copy">
                    <span class="eyebrow">${formatToday()}</span>
                    <h2>${getGreeting()}, Aljwhara Abdullah <span class="wave">✦</span></h2>
                    <p>Make space for your best work. You’ve got this.</p>
                    <button class="primary-button" type="button" data-go-page="My Tasks">${icon('plus')} Add a task</button>
                </div>
                <div class="welcome-art" aria-hidden="true">
                    <div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>
                    <div class="art-sun"></div><div class="art-plant plant-left"><i></i><i></i><i></i></div>
                    <div class="art-desk"></div><div class="art-laptop"><div class="laptop-screen"><span></span><i></i><i></i><i></i></div><div class="laptop-base"></div></div>
                    <div class="art-plant plant-right"><i></i><i></i><i></i></div><span class="art-star star-one">✦</span><span class="art-star star-two">✧</span>
                </div>
            </section>

            <div class="section-heading overview-heading"><div><span class="eyebrow">YOUR OVERVIEW</span><h2>A little progress goes a long way</h2></div><button class="quiet-button" type="button" data-go-page="Statistics">View insights ${icon('arrow')}</button></div>
            <section class="stats-container" aria-label="Task statistics">
                ${renderStatCard('Total tasks', counts.total, 'Across your workspace', 'tasks', 'rose')}
                ${renderStatCard('Completed', counts.completed, `${completion}% of all tasks`, 'check', 'lilac')}
                ${renderStatCard('In progress', counts.inProgress, `${counts.toDo} still to start`, 'progress', 'peach')}
            </section>

            <div class="dashboard-grid">
                <section class="panel recent-panel">
                    <div class="panel-heading"><div><span class="eyebrow">KEEP THE MOMENTUM</span><h2>Recent tasks</h2></div><button class="quiet-button" type="button" data-go-page="My Tasks">See all ${icon('arrow')}</button></div>
                    <div class="recent-task-list">${recentTasks.length ? recentTasks.map((task) => renderTaskRow(task, true)).join('') : renderEmptyState('A fresh start', 'Add your first task and watch your progress take shape.', 'Create a task', 'My Tasks')}</div>
                </section>
                <section class="panel productivity-panel">
                    <div class="panel-heading"><div><span class="eyebrow">YOUR WORKFLOW</span><h2>Task progress</h2></div><span class="round-icon">${icon('trend')}</span></div>
                    <div class="progress-summary"><strong>${completion}%</strong><span>of tasks completed</span></div>
                    <div class="progress-track"><span class="progress-fill" style="--progress:${completion}%"></span></div>
                    <div class="progress-legend"><span><i class="legend-dot done-dot"></i>Completed <strong>${counts.completed}</strong></span><span><i class="legend-dot todo-dot"></i>Remaining <strong>${counts.total - counts.completed}</strong></span></div>
                    <div class="productivity-note"><span>${icon('sparkle')}</span><p>${counts.total ? (completion === 100 ? 'Wonderful work — everything is complete.' : 'Small, steady steps are moving your work forward.') : 'Your first task is the start of something good.'}</p></div>
                </section>
                <section class="panel activity-panel">
                    <div class="panel-heading"><div><span class="eyebrow">YOUR WORKSPACE</span><h2>Latest activity</h2></div></div>
                    ${activity.length ? `<div class="activity-list">${activity.map((task, index) => `<div class="activity-entry"><div class="activity-avatar activity-tone-${index}">${task.status === 'Completed' ? '✓' : 'A'}</div><p><strong>${task.status === 'Completed' ? 'Completed' : 'Updated'} a task</strong><span>${escapeHTML(task.title || 'Untitled task')}</span></p><span class="activity-time">${task.status === 'Completed' ? 'Done' : 'Now'}</span></div>`).join('')}</div>` : `<p class="activity-placeholder">Your task updates will appear here as you work.</p>`}
                </section>
                <section class="panel focus-panel">
                    <div class="focus-decoration" aria-hidden="true">✧</div><span class="eyebrow">A GENTLE NUDGE</span><h2>Make room for focus.</h2><p>Choose one meaningful task and give it your attention. Progress doesn’t have to be perfect to count.</p><button class="quiet-button" type="button" data-go-page="My Tasks">Open my tasks ${icon('arrow')}</button>
                </section>
            </div>
        </div>`;
}

function renderTaskForm() {
    return `
        <section class="task-workspace">
            <div class="section-heading task-page-heading"><div><span class="eyebrow">YOUR PERSONAL WORKSPACE</span><h2>Make progress, one task at a time.</h2></div></div>
            <section class="panel task-composer">
                <div class="composer-heading"><span class="composer-icon">${icon('plus')}</span><div><h2>Create a task</h2><p>Capture what’s on your mind and keep moving.</p></div></div>
                <form id="new-task-form" class="task-form">
                    <div class="form-field form-title"><label for="task-title">Task name</label><input type="text" id="task-title" name="title" placeholder="e.g. Prepare the launch presentation" maxlength="120" required></div>
                    <div class="form-field"><label for="task-description">Description <span>Optional</span></label><textarea id="task-description" name="description" placeholder="Add a little more context..." rows="2" maxlength="500"></textarea></div>
                    <div class="form-field form-priority"><label for="task-priority">Priority</label><select id="task-priority" name="priority"><option value="Low">Low</option><option value="Medium" selected>Medium</option><option value="High">High</option></select></div>
                    <button type="submit" class="primary-button">${icon('plus')} Add task</button>
                </form>
            </section>
            <section class="task-list-section">
                <div class="panel-heading"><div><span class="eyebrow">YOUR TO-DO LIST</span><h2>All tasks <span class="task-count">${tasks.length}</span></h2></div><span class="list-caption">A clear list, a calmer mind.</span></div>
                <div id="task-list" class="task-list">${tasks.length ? [...tasks].reverse().map((task) => renderTaskRow(task)).join('') : renderEmptyState('Your list is full of possibility', 'Add a task above to get started. Your saved tasks will stay right here.', '', '')}</div>
            </section>
        </section>`;
}

function renderProjects() {
    const counts = getTaskCounts();
    const completion = counts.total ? Math.round((counts.completed / counts.total) * 100) : 0;
    return `<div class="section-heading page-intro"><div><span class="eyebrow">PROJECT OVERVIEW</span><h2>Your work, at a glance.</h2><p>Keep your tasks moving and see how your workspace is progressing.</p></div></div>
        <section class="panel project-card"><div class="project-card-top"><div class="project-mark">${icon('sparkle')}</div><span class="project-status"><i></i> Active workspace</span></div><h2>Personal workspace</h2><p>Your tasks and priorities, gathered in one calm place.</p><div class="project-progress-label"><span>Overall task progress</span><strong>${completion}%</strong></div><div class="progress-track"><span class="progress-fill" style="--progress:${completion}%"></span></div><div class="project-meta"><span>${counts.total} ${counts.total === 1 ? 'task' : 'tasks'}</span><span>${counts.completed} completed</span><button class="quiet-button" type="button" data-go-page="My Tasks">View tasks ${icon('arrow')}</button></div></section>`;
}

function renderTeam() {
    return `<div class="section-heading page-intro"><div><span class="eyebrow">YOUR PEOPLE</span><h2>Good work is better together.</h2><p>Your personal workspace is ready whenever you want to bring your team along.</p></div></div>
        <section class="panel team-panel"><div class="team-illustration" aria-hidden="true"><div class="team-circle circle-one"></div><div class="team-circle circle-two"></div><div class="team-person person-one"><i></i><span></span></div><div class="team-person person-two"><i></i><span></span></div><div class="team-person person-three"><i></i><span></span></div><div class="team-heart">♡</div></div><h2>Make it a team effort</h2><p>Team spaces are coming into focus. For now, keep your tasks organized in your personal workspace.</p><button class="primary-button" type="button" data-go-page="My Tasks">Explore my tasks ${icon('arrow')}</button></section>`;
}

function renderCalendar() {
    const upcoming = [...tasks].filter((task) => task.status !== 'Completed').slice(-5).reverse();
    return `<div class="section-heading page-intro"><div><span class="eyebrow">${formatToday()}</span><h2>Your days, with a little more clarity.</h2><p>A simple view of the tasks currently on your plate.</p></div></div><section class="panel calendar-panel"><div class="panel-heading"><div><span class="eyebrow">UP NEXT</span><h2>Open tasks</h2></div><span class="calendar-date">${new Date().getDate()}</span></div>${upcoming.length ? `<div class="calendar-task-list">${upcoming.map((task) => `<div class="calendar-task"><span class="calendar-task-dot"></span><div><strong>${escapeHTML(task.title || 'Untitled task')}</strong><span>${task.status === 'In Progress' ? 'In progress' : 'To do'} · ${escapeHTML(task.priority || 'Medium')} priority</span></div></div>`).join('')}</div>` : renderEmptyState('A clear calendar', 'You have no open tasks right now. Enjoy the breathing room.', 'Add a task', 'My Tasks')}</section>`;
}

function renderStatistics() {
    const counts = getTaskCounts();
    const days = Array.from({ length: 7 }, (_, index) => {
        const date = new Date();
        date.setHours(0, 0, 0, 0);
        date.setDate(date.getDate() - (6 - index));
        const label = new Intl.DateTimeFormat('en', { weekday: 'short' }).format(date);
        const completed = tasks.filter((task) => {
            if (task.status !== 'Completed' || !task.completedAt) return false;
            const completedDate = new Date(task.completedAt);
            return !Number.isNaN(completedDate.getTime()) && completedDate.toDateString() === date.toDateString();
        }).length;
        return { label, completed };
    });
    const max = Math.max(1, ...days.map((day) => day.completed));
    return `<div class="section-heading page-intro"><div><span class="eyebrow">A LOOK BACK</span><h2>Progress worth celebrating.</h2><p>Your stats are based on the tasks you’ve added to TeamFlow.</p></div></div>
        <section class="stats-container stats-page-cards">${renderStatCard('Total tasks', counts.total, 'Across your workspace', 'tasks', 'rose')}${renderStatCard('Completed', counts.completed, 'Currently complete', 'check', 'lilac')}${renderStatCard('In progress', counts.inProgress, 'Moving forward now', 'progress', 'peach')}</section>
        <section class="panel chart-panel"><div class="panel-heading"><div><span class="eyebrow">LAST 7 DAYS</span><h2>Weekly productivity</h2></div><span class="chart-key"><i class="legend-dot done-dot"></i>Tasks completed</span></div><div class="chart-area">${days.map((day) => `<div class="chart-column"><span class="chart-count">${day.completed || ''}</span><div class="chart-bar-wrap"><span class="chart-bar" style="--bar-height:${day.completed ? Math.max(12, (day.completed / max) * 100) : 4}%"></span></div><span class="chart-day">${day.label}</span></div>`).join('')}</div><p class="chart-footnote">Completed tasks are counted from the date you marked them done.</p></section>`;
}

function renderSimplePage(title, eyebrow, description, symbol) {
    return `<div class="section-heading page-intro"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2><p>${description}</p></div></div><section class="panel simple-page-panel"><span class="simple-page-icon">${symbol}</span><h3>Make this space yours</h3><p>Your workspace preferences are just for you. Your tasks are saved automatically in this browser.</p><button class="quiet-button" type="button" data-go-page="Dashboard">Back to dashboard ${icon('arrow')}</button></section>`;
}

const pageRenderers = {
    Dashboard: renderDashboard,
    'My Tasks': renderTaskForm,
    Projects: renderProjects,
    'My Team': renderTeam,
    Calendar: renderCalendar,
    Statistics: renderStatistics,
    Settings: () => renderSimplePage('A workspace that works for you.', 'PREFERENCES', 'A few thoughtful settings to help your workspace feel like yours.', '⚙'),
    Profile: () => renderSimplePage('A little space that’s all yours.', 'YOUR PROFILE', 'Your TeamFlow profile and workspace live right here.', '♡')
};

function renderPage(pageName) {
    const renderer = pageRenderers[pageName];
    if (!renderer) return;
    currentPage = pageName;
    pageTitle.textContent = pageName;
    pageContent.innerHTML = renderer();
    pageContent.classList.remove('page-enter');
    void pageContent.offsetWidth;
    pageContent.classList.add('page-enter');
    navItems.forEach((item) => item.classList.toggle('active', item.dataset.page === pageName));
}

function addTask(title, description, priority) {
    const task = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: title.trim(),
        description: description.trim(),
        priority,
        status: 'To Do',
        createdAt: new Date().toISOString()
    };
    tasks.push(task);
    saveTasks();
    renderPage(currentPage === 'Dashboard' ? 'Dashboard' : 'My Tasks');
}

function updateTaskStatus(id, status) {
    const task = tasks.find((item) => String(item.id) === String(id));
    if (!task || !validStatuses.includes(status)) return;
    task.status = status;
    task.completedAt = status === 'Completed' ? new Date().toISOString() : null;
    saveTasks();
    renderPage(currentPage);
}

function editTask(id) {
    const task = tasks.find((item) => String(item.id) === String(id));
    if (!task) return;
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
        <section class="edit-modal" role="dialog" aria-modal="true" aria-labelledby="edit-task-heading">
            <button type="button" class="modal-close" data-action="close-modal" aria-label="Close dialog">×</button>
            <span class="eyebrow">A QUICK UPDATE</span><h2 id="edit-task-heading">Edit task</h2><p>Keep the details fresh as your work takes shape.</p>
            <form id="edit-task-form" class="task-form">
                <div class="form-field"><label for="edit-title">Task name</label><input id="edit-title" name="title" maxlength="120" value="${escapeHTML(task.title)}" required></div>
                <div class="form-field"><label for="edit-description">Description</label><textarea id="edit-description" name="description" rows="3" maxlength="500">${escapeHTML(task.description)}</textarea></div>
                <div class="form-field"><label for="edit-priority">Priority</label><select id="edit-priority" name="priority">${validPriorities.map((priority) => `<option value="${priority}" ${task.priority === priority ? 'selected' : ''}>${priority}</option>`).join('')}</select></div>
                <div class="modal-actions"><button type="button" class="secondary-button" data-action="close-modal">Cancel</button><button type="submit" class="primary-button">Save changes</button></div>
            </form>
        </section>`;
    document.body.appendChild(modal);
    const titleInput = modal.querySelector('#edit-title');
    titleInput.focus();
    titleInput.select();

    modal.addEventListener('click', (event) => {
        if (event.target === modal || event.target.closest('[data-action="close-modal"]')) modal.remove();
    });
    modal.querySelector('#edit-task-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        task.title = String(formData.get('title') || '').trim();
        task.description = String(formData.get('description') || '').trim();
        task.priority = validPriorities.includes(formData.get('priority')) ? formData.get('priority') : 'Medium';
        saveTasks();
        modal.remove();
        renderPage(currentPage);
    });
    modal.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') modal.remove();
    });
}

function deleteTask(id) {
    const task = tasks.find((item) => String(item.id) === String(id));
    if (!task || !window.confirm(`Delete “${task.title || 'Untitled task'}”? This can’t be undone.`)) return;
    tasks = tasks.filter((item) => String(item.id) !== String(id));
    saveTasks();
    renderPage(currentPage);
}

navItems.forEach((item) => {
    item.addEventListener('click', (event) => {
        event.preventDefault();
        renderPage(item.dataset.page);
    });
});

pageContent.addEventListener('click', (event) => {
    const pageButton = event.target.closest('[data-go-page]');
    if (pageButton) {
        renderPage(pageButton.dataset.goPage);
        return;
    }
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const taskItem = actionButton.closest('[data-task-id]');
    if (!taskItem) return;
    const { taskId } = taskItem.dataset;
    if (actionButton.dataset.action === 'edit') editTask(taskId);
    if (actionButton.dataset.action === 'delete') deleteTask(taskId);
});

pageContent.addEventListener('change', (event) => {
    if (event.target.matches('[data-action="status"]')) {
        const taskItem = event.target.closest('[data-task-id]');
        if (taskItem) updateTaskStatus(taskItem.dataset.taskId, event.target.value);
    }
});

pageContent.addEventListener('submit', (event) => {
    if (event.target.id !== 'new-task-form') return;
    event.preventDefault();
    const formData = new FormData(event.target);
    const title = String(formData.get('title') || '').trim();
    if (!title) return;
    const priority = validPriorities.includes(formData.get('priority')) ? formData.get('priority') : 'Medium';
    addTask(title, String(formData.get('description') || ''), priority);
});

renderPage('Dashboard');
