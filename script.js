/* ==============================================================
   NEXTGEN SCHOLARS - MAIN LOGIC
   Author: Lead Frontend Engineer
   Description: Handles data storage, rendering courses, and modals.
   ============================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize the system
    createModalStructure(); // Inject the hidden modal HTML
    renderCourses();        // Draw the course cards
});

/* ==============================================================
   SECTION 1: THE DATA (EDIT THIS SECTION LATER)
   --------------------------------------------------------------
   Instructions for NOVA:
   To add content later, find the "notes" or "questions" array
   and add objects like this: 
   { name: "Chapter 1 PPT", link: "https://google-drive-link..." }
   ============================================================== */

const subjects = [
    {
        title: "Communicative English",
        icon: "fa-language",
        description: "Grammar, Writing Skills, and Communication fundamentals.",
        notes: [], // Empty for now
        questions: [] // Empty for now
    },
    {
        title: "Mathematics for Natural Sciences",
        icon: "fa-calculator",
        description: "Calculus, Algebra, and core mathematical concepts.",
        notes: [ { name: "Chapter 1: Logic and Sets", url: "https://google.com" }],
        questions: []
    },
    {
        title: "General Psychology",
        icon: "fa-brain",
        description: "Human behavior, memory, learning, and development.",
        notes: [],
        questions: []
    },
    {
        title: "Logic and Critical Thinking",
        icon: "fa-lightbulb",
        description: "Arguments, fallacies, and reasoning skills.",
        notes: [],
        questions: []
    },
    {
        title: "Geography of Ethiopia",
        icon: "fa-globe-africa",
        description: "Topography, climate, and resource distribution.",
        notes: [],
        questions: []
    },
    {
        title: "Global Trends",
        icon: "fa-newspaper",
        description: "International relations, politics, and global issues.",
        notes: [],
        questions: []
    },
    {
        title: "Social Anthropology",
        icon: "fa-users",
        description: "Culture, society, and human diversity.",
        notes: [],
        questions: []
    },
    {
        title: "Entrepreneurship",
        icon: "fa-briefcase",
        description: "Business planning, innovation, and startup creation.",
        notes: [],
        questions: []
    },
    {
        title: "Emerging Technologies",
        icon: "fa-laptop-code",
        description: "AI, IoT, Data Science, and future tech.",
        notes: [],
        questions: []
    },
    {
        title: "History of Ethiopia",
        icon: "fa-landmark",
        description: "Ancient history, modern era, and historical events.",
        notes: [],
        questions: []
    }
];

/* ==============================================================
   SECTION 2: RENDERING LOGIC (DO NOT EDIT)
   ============================================================== */

// Function to generate the Grid of Cards
function renderCourses() {
    const grid = document.getElementById('course-grid');
    grid.innerHTML = ''; // Clear any placeholder content

    subjects.forEach((subject, index) => {
        const cardHTML = `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card subject-card h-100 text-center">
                    <div class="card-body d-flex flex-column">
                        <div class="card-icon-wrapper mb-3">
                            <i class="fas ${subject.icon} fa-3x"></i>
                        </div>
                        <h5 class="card-title fw-bold mb-2" style="color: #0a2540;">${subject.title}</h5>
                        <p class="card-text text-muted small flex-grow-1">${subject.description}</p>
                        <button onclick="openModal(${index})" class="btn btn-card w-100 mt-3">
                            View Resources
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += cardHTML;
    });
}

/* ==============================================================
   SECTION 3: MODAL LOGIC
   ============================================================== */

// Function to Open Modal and Populate Data
function openModal(index) {
    const subject = subjects[index];
    
    // 1. Update Title
    document.getElementById('modalTitle').innerText = subject.title;

    // 2. Render Notes Tab
    renderContentList('notes-list', subject.notes);

    // 3. Render Questions Tab
    renderContentList('questions-list', subject.questions);

    // 4. Show the Modal (Using Bootstrap 5 API)
    const modalElement = document.getElementById('resourceModal');
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
}

// Helper function to render lists (checks if empty)
function renderContentList(elementId, dataArray) {
    const container = document.getElementById(elementId);
    container.innerHTML = ''; // Clear previous

    if (dataArray.length === 0) {
        container.innerHTML = `
            <div class="text-center py-4 text-muted">
                <i class="fas fa-folder-open fa-2x mb-2"></i>
                <p>Resources coming soon.</p>
            </div>
        `;
    } else {
        const ul = document.createElement('ul');
        ul.className = 'list-group list-group-flush';
        
        dataArray.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-group-item resource-list-item d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <span><i class="fas fa-file-alt me-2 text-primary"></i> ${item.name}</span>
                <a href="${item.link}" target="_blank" class="btn btn-sm btn-outline-primary">
                    Download
                </a>
            `;
            ul.appendChild(li);
        });
        container.appendChild(ul);
    }
}

/* ==============================================================
   SECTION 4: DYNAMIC HTML INJECTION
   (Adds the Modal HTML to the page automatically)
   ============================================================== */
function createModalStructure() {
    const modalHTML = `
    <div class="modal fade" id="resourceModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content border-0 shadow">
                <div class="modal-header">
                    <h5 class="modal-title fw-bold" id="modalTitle">Subject Name</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <!-- Tabs -->
                    <ul class="nav nav-tabs" id="resourceTab" role="tablist">
                        <li class="nav-item" role="presentation">
                            <button class="nav-link active" id="notes-tab" data-bs-toggle="tab" data-bs-target="#notes" type="button" role="tab">Lecture Notes</button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="questions-tab" data-bs-toggle="tab" data-bs-target="#questions" type="button" role="tab">Exam Questions</button>
                        </li>
                    </ul>
                    
                    <!-- Tab Content -->
                    <div class="tab-content p-3" id="resourceTabContent">
                        <div class="tab-pane fade show active" id="notes" role="tabpanel">
                            <div id="notes-list"></div>
                        </div>
                        <div class="tab-pane fade" id="questions" role="tabpanel">
                            <div id="questions-list"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}