// Global state
let currentScreen = 'login';
let currentPage = 'home';
let children = [];
let currentChildId = 1;
let diagnosticResults = {};
let currentQuestionIndex = 0;

// Initialize app
document.addEventListener('DOMContentLoaded', init);

function init() {
    createAppStructure();
    
    const savedData = localStorage.getItem('diagnosticResults');
    if (savedData) {
        diagnosticResults = JSON.parse(savedData);
        processAssessmentResults();
        showScreen('mainApp');
        renderMainContent();
    } else {
        showScreen('login');
    }
    
    setupPWA();
}

function createAppStructure() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div id="loginScreen" class="screen">
            <div class="login-container">
                <div class="login-content">
                    <div class="logo-section">
                        <div class="logo">
                            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                                <circle cx="30" cy="30" r="28" stroke="#6EDCD9" stroke-width="4"/>
                                <circle cx="30" cy="30" r="20" stroke="#6EDCD9" stroke-width="3"/>
                                <circle cx="30" cy="30" r="12" stroke="#6EDCD9" stroke-width="2"/>
                                <circle cx="30" cy="30" r="4" fill="#6EDCD9"/>
                            </svg>
                        </div>
                        <h1 class="brand-name">mygoals</h1>
                    </div>
                    
                    <form id="loginForm" onsubmit="handleLogin(event)">
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" placeholder="johndoe@gmail.com">
                        </div>
                        
                        <div class="form-group">
                            <label for="password">Password</label>
                            <input type="password" id="password" placeholder="••••••••">
                        </div>
                        
                        <a href="#" class="forgot-password">Forgot password?</a>
                        
                        <button type="submit" class="login-button">Log In</button>
                    </form>
                    
                    <div class="signup-section">
                        <p>Don't have an account? <a href="#" class="signup-link">Create an Account</a></p>
                    </div>
                    
                    <div style="margin-top: 30px; text-align: center;">
                        <button onclick="skipLogin()" style="background: none; border: none; color: #6B7280; text-decoration: underline; font-size: 14px; cursor: pointer;">Skip login (demo)</button>
                    </div>
                </div>
            </div>
        </div>

        <div id="diagnosticScreen" class="screen">
            <div class="diagnostic-container">
                <div id="diagnosticContent"></div>
            </div>
        </div>

        <div id="mainApp" class="screen">
            <div class="app-container">
                <header class="app-header">
                    <div class="header-content">
                        <h1 class="app-title">mygoals</h1>
                        <button class="menu-button" onclick="toggleMenu()">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <circle cx="5" cy="12" r="2" fill="currentColor"/>
                                <circle cx="12" cy="12" r="2" fill="currentColor"/>
                                <circle cx="19" cy="12" r="2" fill="currentColor"/>
                            </svg>
                        </button>
                    </div>
                </header>

                <main class="main-content" id="mainContent"></main>

                <nav class="bottom-nav">
                    <button class="nav-item active" onclick="navigateTo('home')">
                        <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" stroke-width="2"/>
                            <polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <span>Home</span>
                    </button>
                    
                    <button class="nav-item" onclick="navigateTo('explore')">
                        <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <span>Explore</span>
                    </button>
                    
                    <button class="nav-item favorites" onclick="navigateTo('favorites')">
                        <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <span>Favorites</span>
                    </button>
                    
                    <button class="nav-item" onclick="navigateTo('profile')">
                        <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="2"/>
                            <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <span>Profile</span>
                    </button>
                </nav>
            </div>
        </div>

        <div id="menuOverlay" class="menu-overlay">
            <div class="menu-content">
                <button class="menu-close" onclick="toggleMenu()">×</button>
                <nav class="menu-nav">
                    <a href="#" onclick="menuAction('settings')">Settings</a>
                    <a href="#" onclick="menuAction('help')">Help & Support</a>
                    <a href="#" onclick="menuAction('about')">About</a>
                    <a href="#" onclick="menuAction('logout')">Log Out</a>
                </nav>
            </div>
        </div>
    `;
}
// Screen navigation
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    const screen = document.getElementById(`${screenName}Screen`);
    if (screen) {
        screen.classList.add('active');
    }
    currentScreen = screenName;
}

// Login functions
function handleLogin(e) {
    e.preventDefault();
    showScreen('diagnostic');
    initializeDiagnostic();
}

function skipLogin() {
    showScreen('diagnostic');
    initializeDiagnostic();
}

// Diagnostic questions
const diagnosticQuestions = [
    {
        id: 'childInfo',
        type: 'form',
        title: 'Tell us about your child',
        subtitle: 'This helps us personalize the experience',
        fields: [
            { name: 'childName', label: "Child's Name", type: 'text', required: true },
            { name: 'childAge', label: 'Age (in months)', type: 'number', required: true, min: 0, max: 48 },
            { name: 'parentName', label: 'Your Name', type: 'text', required: false }
        ]
    },
    {
        id: 'currentConcerns',
        type: 'multiple-choice',
        title: 'What areas would you like to focus on?',
        subtitle: 'Select all that apply',
        options: [
            { id: 'language', text: '💬 Language & Communication', description: 'Speaking, vocabulary' },
            { id: 'motor', text: '🏃 Physical Development', description: 'Motor skills' },
            { id: 'social', text: '❤️ Social & Emotional', description: 'Relationships' },
            { id: 'cognitive', text: '🧠 Learning & Thinking', description: 'Problem solving' },
            { id: 'behavior', text: '🌙 Behavior & Routine', description: 'Daily routines' }
        ],
        multiple: true
    },
    {
        id: 'preferences',
        type: 'multiple-choice',
        title: 'What activities does your child enjoy?',
        subtitle: "We'll suggest more of what they love",
        options: [
            { id: 'books', text: '📚 Books & Stories', description: 'Reading' },
            { id: 'music', text: '🎵 Music & Songs', description: 'Dancing' },
            { id: 'physical', text: '🏃 Physical Play', description: 'Running' },
            { id: 'creative', text: '🎨 Creative Activities', description: 'Arts' },
            { id: 'outdoor', text: '🌳 Outdoor Activities', description: 'Nature' }
        ],
        multiple: true
    }
];

// Diagnostic functions
function initializeDiagnostic() {
    currentQuestionIndex = 0;
    diagnosticResults = {};
    renderDiagnosticQuestion();
}

function renderDiagnosticQuestion() {
    const question = diagnosticQuestions[currentQuestionIndex];
    const container = document.getElementById('diagnosticContent');
    
    let html = `
        <div class="question-container animate-fadeIn">
            <h2 class="question-title">${question.title}</h2>
            <p class="question-subtitle">${question.subtitle}</p>
    `;
    
    if (question.type === 'form') {
        html += `<div class="child-info-form">`;
        question.fields.forEach(field => {
            html += `
                <div class="form-group">
                    <label class="form-label">${field.label}${field.required ? ' *' : ''}</label>
                    <input 
                        type="${field.type}" 
                        id="${field.name}" 
                        class="diagnostic-input"
                        ${field.required ? 'required' : ''}
                        ${field.min !== undefined ? `min="${field.min}"` : ''}
                        ${field.max !== undefined ? `max="${field.max}"` : ''}
                        placeholder="${field.label}"
                    />
                </div>
            `;
        });
        html += `</div>`;
    } else {
        html += `<div class="option-group">`;
        question.options.forEach(option => {
            html += `
                <div class="option-button" onclick="selectOption('${question.id}', '${option.id}', ${question.multiple || false})">
                    <div style="font-weight: 500; margin-bottom: 4px;">${option.text}</div>
                    <div style="font-size: 14px; opacity: 0.7;">${option.description}</div>
                </div>
            `;
        });
        html += `</div>`;
    }
    
    html += `
        </div>
        ${renderDiagnosticNavigation()}
    `;
    
    container.innerHTML = html;
}

function renderDiagnosticNavigation() {
    const isFirstQuestion = currentQuestionIndex === 0;
    const isLastQuestion = currentQuestionIndex === diagnosticQuestions.length - 1;
    
    return `
        <div class="diagnostic-navigation">
            <div class="progress-indicator">
                <span>Question ${currentQuestionIndex + 1} of ${diagnosticQuestions.length}</span>
                <div class="progress-dots">
                    ${diagnosticQuestions.map((_, index) => `
                        <div class="progress-dot ${index < currentQuestionIndex ? 'completed' : index === currentQuestionIndex ? 'active' : ''}"></div>
                    `).join('')}
                </div>
            </div>
            <div>
                ${!isFirstQuestion ? '<button class="diagnostic-button secondary" onclick="previousQuestion()">Back</button>' : ''}
                <button class="diagnostic-button" onclick="${isLastQuestion ? 'completeDiagnostic()' : 'nextQuestion()'}">
                    ${isLastQuestion ? 'Complete' : 'Next'}
                </button>
            </div>
        </div>
    `;
}

function selectOption(questionId, optionId, isMultiple) {
    let optionElement = event.target;
    if (!optionElement.classList.contains('option-button')) {
        optionElement = event.target.closest('.option-button');
    }
    
    if (isMultiple) {
        if (!diagnosticResults[questionId]) {
            diagnosticResults[questionId] = [];
        }
        
        const index = diagnosticResults[questionId].indexOf(optionId);
        if (index > -1) {
            diagnosticResults[questionId].splice(index, 1);
            optionElement.classList.remove('selected');
        } else {
            diagnosticResults[questionId].push(optionId);
            optionElement.classList.add('selected');
        }
    } else {
        document.querySelectorAll('.option-button').forEach(btn => btn.classList.remove('selected'));
        optionElement.classList.add('selected');
        diagnosticResults[questionId] = optionId;
    }
}

function nextQuestion() {
    if (validateCurrentQuestion()) {
        if (currentQuestionIndex < diagnosticQuestions.length - 1) {
            currentQuestionIndex++;
            renderDiagnosticQuestion();
        }
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderDiagnosticQuestion();
    }
}

function validateCurrentQuestion() {
    const question = diagnosticQuestions[currentQuestionIndex];
    
    if (question.type === 'form') {
        let isValid = true;
        question.fields.forEach(field => {
            if (field.required) {
                const input = document.getElementById(field.name);
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#F87171';
                } else {
                    input.style.borderColor = '';
                    diagnosticResults[field.name] = field.type === 'number' ? parseInt(input.value) : input.value;
                }
            }
        });
        
        if (!isValid) {
            alert('Please fill in all required fields.');
        }
        return isValid;
    }
    
    return true;
}

function completeDiagnostic() {
    if (validateCurrentQuestion()) {
        localStorage.setItem('diagnosticResults', JSON.stringify(diagnosticResults));
        processAssessmentResults();
        showScreen('mainApp');
        renderMainContent();
    }
}

function processAssessmentResults() {
    const childData = {
        name: diagnosticResults.childName || 'My Child',
        ageMonths: diagnosticResults.childAge || 12,
        avatar: '👶',
        milestones: generateMilestones(),
        activities: generateActivities()
    };
    
    children = [{ ...childData, id: 1 }];
    currentChildId = 1;
}
// Main app navigation
function navigateTo(page) {
    currentPage = page;
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.nav-item').classList.add('active');
    renderMainContent();
}

function renderMainContent() {
    const content = document.getElementById('mainContent');
    
    switch (currentPage) {
        case 'home':
            renderHomePage(content);
            break;
        case 'explore':
            renderExplorePage(content);
            break;
        case 'favorites':
            renderFavoritesPage(content);
            break;
        case 'profile':
            renderProfilePage(content);
            break;
    }
}

function renderHomePage(container) {
    container.innerHTML = `
        <div class="goals-section animate-fadeIn">
            <h2 class="section-title">Goals</h2>
            <div class="goals-grid">
                <div class="goal-card purple" onclick="showActivities('active')">
                    <div class="goal-icon">✓</div>
                    <div class="goal-title">Be Active</div>
                </div>
                <div class="goal-card orange" onclick="showActivities('walk')">
                    <div class="goal-icon">👟</div>
                    <div class="goal-title">Go for a walk</div>
                </div>
                <div class="goal-card yellow" onclick="showActivities('night')">
                    <div class="goal-icon">🌙</div>
                    <div class="goal-title">Read at Night</div>
                </div>
                <div class="goal-card blue" onclick="showActivities('dinner')">
                    <div class="goal-icon">🍽️</div>
                    <div class="goal-title">Cook dinner</div>
                </div>
                <div class="goal-card green" onclick="showActivities('work')">
                    <div class="goal-icon">📁</div>
                    <div class="goal-title">Organize Work</div>
                </div>
                <div class="goal-card teal" onclick="showActivities('french')">
                    <div class="goal-icon">📖</div>
                    <div class="goal-title">Practice French</div>
                </div>
            </div>
        </div>
        
        <div class="progress-section animate-fadeIn">
            <h2 class="section-title">Progress</h2>
            ${renderProgressCard()}
        </div>
    `;
}

function renderProgressCard() {
    const child = children[0] || { milestones: [] };
    const completed = child.milestones.filter(m => m.completed).length;
    const total = child.milestones.length || 1;
    const percentage = Math.round((completed / total) * 100);
    
    return `
        <div class="progress-card">
            <div class="progress-header">
                <div class="progress-circle">
                    <svg viewBox="0 0 200 200">
                        <circle cx="100" cy="100" r="85" class="progress-circle-bg"></circle>
                        <circle cx="100" cy="100" r="85" class="progress-circle-fill"
                            stroke-dasharray="${2 * Math.PI * 85}"
                            stroke-dashoffset="${2 * Math.PI * 85 * (1 - percentage / 100)}">
                        </circle>
                    </svg>
                    <div class="progress-text">
                        <div class="progress-percentage">${percentage}%</div>
                        <div class="progress-label">COMPLETE</div>
                    </div>
                </div>
            </div>
            
            <div class="progress-stats">
                <div class="stat-item">
                    <div class="stat-value">23</div>
                    <div class="stat-label">Lorem</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">45.2%</div>
                    <div class="stat-label">Dolor Sit</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">234</div>
                    <div class="stat-label">Amet</div>
                </div>
            </div>
            
            <div class="bar-chart">
                ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => `
                    <div class="bar-item">
                        <div class="bar" style="height: ${Math.random() * 80 + 20}px;"></div>
                        <div class="bar-label">${day}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderExplorePage(container) {
    const child = children[0] || { activities: [] };
    container.innerHTML = `
        <div class="explore-section animate-fadeIn">
            <h2 class="section-title">Activities</h2>
            <div class="activities-list">
                ${child.activities.map(activity => `
                    <div class="activity-card">
                        <h3 class="activity-title">${activity.title}</h3>
                        <p class="activity-description">${activity.description}</p>
                        <div class="activity-meta">
                            <span>⏱️ ${activity.duration} min</span>
                            <span>👶 ${activity.ageRange}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderFavoritesPage(container) {
    container.innerHTML = `
        <div class="favorites-section animate-fadeIn">
            <h2 class="section-title">Favorites</h2>
            <p class="empty-state">No favorites yet!</p>
        </div>
    `;
}

function renderProfilePage(container) {
    const child = children[0] || {};
    container.innerHTML = `
        <div class="profile-section animate-fadeIn">
            <h2 class="section-title">Profile</h2>
            <div class="profile-card">
                <div class="profile-avatar">${child.avatar || '👶'}</div>
                <h3 class="profile-name">${child.name || 'My Child'}</h3>
                <p class="profile-age">${child.ageMonths || 12} months old</p>
            </div>
            
            <div class="milestones-section">
                <h3 class="section-subtitle">Milestones</h3>
                ${child.milestones?.map(milestone => `
                    <div class="milestone-card">
                        <div class="milestone-status ${milestone.completed ? 'completed' : ''}" 
                             onclick="toggleMilestone(${milestone.id})">
                            ${milestone.completed ? '✓' : ''}
                        </div>
                        <div class="milestone-content">
                            <h4 class="milestone-title">${milestone.title}</h4>
                            <p class="milestone-description">${milestone.description}</p>
                        </div>
                    </div>
                `).join('') || '<p class="empty-state">No milestones yet</p>'}
            </div>
        </div>
    `;
}

// Helper functions
function toggleMenu() {
    document.getElementById('menuOverlay').classList.toggle('active');
}

function menuAction(action) {
    toggleMenu();
    if (action === 'logout') {
        localStorage.clear();
        showScreen('login');
    }
}

function showActivities(type) {
    navigateTo('explore');
}

function toggleMilestone(id) {
    const child = children[0];
    const milestone = child.milestones.find(m => m.id === id);
    if (milestone) {
        milestone.completed = !milestone.completed;
        renderMainContent();
    }
}

// Data generation
function generateMilestones() {
    return [
        { id: 1, title: 'First Steps', description: 'Takes first independent steps', completed: false },
        { id: 2, title: 'First Words', description: 'Says mama or dada', completed: false },
        { id: 3, title: 'Waves Goodbye', description: 'Waves hand to say bye', completed: false }
    ];
}

function generateActivities() {
    return [
        { id: 1, title: 'Tummy Time', description: 'Place toys during tummy time', duration: 10, ageRange: '0-6 months' },
        { id: 2, title: 'Story Time', description: 'Read books with pictures', duration: 15, ageRange: '0-24 months' },
        { id: 3, title: 'Music & Dance', description: 'Play music and move together', duration: 20, ageRange: '6-24 months' }
    ];
}

// PWA Setup
function setupPWA() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/service-worker.js').catch(() => {});
    }
}

// Additional styles
const style = document.createElement('style');
style.textContent = `
    .profile-card { background: #323847; padding: 24px; border-radius: 16px; text-align: center; margin-bottom: 24px; }
    .profile-avatar { width: 100px; height: 100px; background: #6EDCD9; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 48px; margin: 0 auto 16px; }
    .profile-name { font-size: 24px; font-weight: 600; margin-bottom: 4px; }
    .profile-age { color: #A8B2C7; }
    .empty-state { text-align: center; color: #A8B2C7; padding: 48px; }
    .activities-list { display: flex; flex-direction: column; gap: 16px; }
    .activity-card { background: #323847; padding: 20px; border-radius: 12px; }
    .activity-title { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
    .activity-description { color: #A8B2C7; margin-bottom: 12px; }
    .activity-meta { display: flex; gap: 16px; font-size: 14px; color: #A8B2C7; }
    .milestone-card { background: #323847; padding: 16px; border-radius: 12px; display: flex; align-items: center; gap: 16px; margin-bottom: 12px; }
    .milestone-status { width: 24px; height: 24px; border: 2px solid #3A4150; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
    .milestone-status.completed { background: #4ADE80; border-color: #4ADE80; color: #1A1F2E; }
    .milestone-content { flex: 1; }
    .milestone-title { font-weight: 500; margin-bottom: 4px; }
    .milestone-description { font-size: 14px; color: #A8B2C7; }
    .section-subtitle { font-size: 18px; font-weight: 600; margin-bottom: 16px; }
`;
document.head.appendChild(style);
