// Course data
const courses = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        description: "Learn the basics of JavaScript programming language including variables, functions, and control structures.",
        duration: "4 weeks",
        difficulty: "beginner",
        lessons: [
            { id: 1, title: "Introduction to JavaScript", duration: "30 min", completed: false },
            { id: 2, title: "Variables and Data Types", duration: "45 min", completed: false },
            { id: 3, title: "Functions and Scope", duration: "50 min", completed: false },
            { id: 4, title: "Control Structures", duration: "40 min", completed: false }
        ],
        completed: false
    },
    {
        id: 2,
        title: "HTML & CSS Mastery",
        description: "Master web development fundamentals with comprehensive HTML and CSS training.",
        duration: "6 weeks",
        difficulty: "beginner",
        lessons: [
            { id: 1, title: "HTML Basics", duration: "35 min", completed: false },
            { id: 2, title: "CSS Selectors and Properties", duration: "50 min", completed: false },
            { id: 3, title: "Layout with Flexbox", duration: "55 min", completed: false },
            { id: 4, title: "CSS Grid System", duration: "60 min", completed: false },
            { id: 5, title: "Responsive Design", duration: "45 min", completed: false }
        ],
        completed: false
    },
    {
        id: 3,
        title: "React for Beginners",
        description: "Build modern web applications with React. Learn components, state management, and hooks.",
        duration: "8 weeks",
        difficulty: "intermediate",
        lessons: [
            { id: 1, title: "React Introduction", duration: "40 min", completed: false },
            { id: 2, title: "Components and Props", duration: "55 min", completed: false },
            { id: 3, title: "State and Lifecycle", duration: "60 min", completed: false },
            { id: 4, title: "React Hooks", duration: "70 min", completed: false },
            { id: 5, title: "Routing with React Router", duration: "65 min", completed: false }
        ],
        completed: false
    },
    {
        id: 4,
        title: "Node.js Backend Development",
        description: "Learn to build scalable backend applications with Node.js, Express, and MongoDB.",
        duration: "10 weeks",
        difficulty: "advanced",
        lessons: [
            { id: 1, title: "Node.js Basics", duration: "45 min", completed: false },
            { id: 2, title: "Express Framework", duration: "60 min", completed: false },
            { id: 3, title: "Database Integration", duration: "75 min", completed: false },
            { id: 4, title: "Authentication & Authorization", duration: "80 min", completed: false },
            { id: 5, title: "API Development", duration: "70 min", completed: false },
            { id: 6, title: "Deployment Strategies", duration: "65 min", completed: false }
        ],
        completed: false
    }
];

// DOM Elements
const homePage = document.getElementById('home-page');
const courseDetailPage = document.getElementById('course-detail-page');
const coursesList = document.getElementById('courses-list');
const courseDetail = document.getElementById('course-detail');
const backToHome = document.getElementById('back-to-home');

// Initialize the app
function init() {
    renderCourses();
    setupEventListeners();
}

// Render courses on home page
function renderCourses() {
    coursesList.innerHTML = '';
    
    courses.forEach(course => {
        const completedLessons = course.lessons.filter(lesson => lesson.completed).length;
        const totalLessons = course.lessons.length;
        const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
        
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-meta">
                <span>${course.duration}</span>
                <span class="difficulty ${course.difficulty}">${course.difficulty}</span>
            </div>
            ${course.completed ? '<div style="margin-top: 1rem; color: #48bb78; font-weight: 600;">✓ Completed</div>' : ''}
        `;
        
        courseCard.addEventListener('click', () => showCourseDetail(course.id));
        coursesList.appendChild(courseCard);
    });
}

// Show course detail page
function showCourseDetail(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    const completedLessons = course.lessons.filter(lesson => lesson.completed).length;
    const totalLessons = course.lessons.length;
    const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
    
    courseDetail.innerHTML = `
        <div class="course-header">
            <h2>${course.title}</h2>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span>Duration: ${course.duration}</span>
                <span class="difficulty ${course.difficulty}">${course.difficulty}</span>
            </div>
        </div>
        
        <div class="progress-section">
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <div class="progress-text">
                ${completedLessons} of ${totalLessons} lessons completed (${Math.round(progress)}%)
            </div>
        </div>
        
        <div class="lessons-list">
            ${course.lessons.map(lesson => `
                <div class="lesson-item">
                    <div class="lesson-info">
                        <h4>${lesson.title}</h4>
                        <p>Duration: ${lesson.duration}</p>
                    </div>
                    <div>
                        ${lesson.completed ? 
                            '<span class="lesson-status completed">Completed</span>' : 
                            `<button class="complete-btn" data-course="${course.id}" data-lesson="${lesson.id}">
                                Mark Complete
                            </button>`
                        }
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="mark-complete-section">
            <button class="mark-complete-btn ${course.completed ? 'completed' : ''}" data-course="${course.id}">
                ${course.completed ? 'Course Completed ✓' : 'Mark Course as Complete'}
            </button>
        </div>
    `;
    
    homePage.classList.remove('active');
    courseDetailPage.classList.add('active');
    
    // Add event listeners for lesson completion buttons
    document.querySelectorAll('.complete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const courseId = parseInt(e.target.dataset.course);
            const lessonId = parseInt(e.target.dataset.lesson);
            markLessonComplete(courseId, lessonId);
        });
    });
    
    // Add event listener for course completion button
    document.querySelector('.mark-complete-btn').addEventListener('click', (e) => {
        const courseId = parseInt(e.target.dataset.course);
        toggleCourseCompletion(courseId);
    });
}

// Mark lesson as complete/incomplete
function markLessonComplete(courseId, lessonId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    const lesson = course.lessons.find(l => l.id === lessonId);
    if (lesson) {
        lesson.completed = !lesson.completed;
        
        // Check if all lessons are completed
        const allLessonsCompleted = course.lessons.every(l => l.completed);
        if (allLessonsCompleted && !course.completed) {
            course.completed = true;
        } else if (!allLessonsCompleted && course.completed) {
            course.completed = false;
        }
        
        // Update the view
        showCourseDetail(courseId);
        renderCourses(); // Update home page progress
    }
}

// Toggle course completion
function toggleCourseCompletion(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    course.completed = !course.completed;
    
    // Update all lessons to match course completion status
    course.lessons.forEach(lesson => {
        lesson.completed = course.completed;
    });
    
    // Update the view
    showCourseDetail(courseId);
    renderCourses(); // Update home page
}

// Setup event listeners
function setupEventListeners() {
    backToHome.addEventListener('click', () => {
        courseDetailPage.classList.remove('active');
        homePage.classList.add('active');
    });
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);