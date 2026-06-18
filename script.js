// Task Manager - DOM Explorer Project

// Data structure to store tasks
let tasks = [];
let taskIdCounter = 1;

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskTitleInput = document.getElementById('taskTitle');
const taskCategorySelect = document.getElementById('taskCategory');
const tasksContainer = document.getElementById('tasksContainer');
const emptyMessage = document.getElementById('emptyMessage');
const totalTasksSpan = document.getElementById('totalTasks');
const completedTasksSpan = document.getElementById('completedTasks');
const pendingTasksSpan = document.getElementById('pendingTasks');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const clearAllBtn = document.getElementById('clearAllBtn');
const themeToggle = document.getElementById('themeToggle');

// Event Delegation Demo Elements
const tasksContainerForDelegation = tasksContainer;
const eventLog = document.getElementById('eventLog');

// Pipeline Description Object
const pipelineSteps = {
    html: {
        title: 'HTML - HyperText Markup Language',
        content: `
            <strong>What is HTML?</strong><br>
            HTML is the raw source code of a web page received from the server. It contains all the structure and content of the page using markup tags like &lt;html&gt;, &lt;head&gt;, &lt;body&gt;, &lt;div&gt;, &lt;p&gt;, etc.<br><br>
            <strong>Example:</strong><br>
            &lt;html&gt;<br>
            &nbsp;&nbsp;&lt;head&gt;&lt;title&gt;My Page&lt;/title&gt;&lt;/head&gt;<br>
            &nbsp;&nbsp;&lt;body&gt;&lt;h1&gt;Hello World&lt;/h1&gt;&lt;/body&gt;<br>
            &lt;/html&gt;<br><br>
            <strong>Key Point:</strong> At this stage, it's just plain text. The browser hasn't processed or understood it yet.
        `
    },
    parsing: {
        title: 'Parsing - Breaking Down HTML Structure',
        content: `
            <strong>What is Parsing?</strong><br>
            The browser reads the HTML file character by character and checks if it follows the HTML syntax rules. It identifies tags, attributes, and content, and starts building a mental model of the structure.<br><br>
            <strong>Process:</strong><br>
            1. Browser reads: &lt;div class="container"&gt; to &lt;/div&gt;<br>
            2. Recognizes it as a valid HTML element<br>
            3. Identifies the tag name (div), attribute (class), and attribute value (container)<br>
            4. Prepares to add this to the document structure<br><br>
            <strong>Key Point:</strong> This creates a parse tree - an intermediate representation of the document structure before building the DOM.
        `
    },
    tokenization: {
        title: 'Tokenization - Breaking into Small Pieces',
        content: `
            <strong>What is Tokenization?</strong><br>
            The HTML is broken down into the smallest meaningful units called tokens. A token is a distinct unit that the browser can understand and process.<br><br>
            <strong>Types of Tokens:</strong><br>
            • <strong>Start tags:</strong> &lt;div&gt;, &lt;p&gt;, &lt;h1&gt;<br>
            • <strong>End tags:</strong> &lt;/div&gt;, &lt;/p&gt;, &lt;/h1&gt;<br>
            • <strong>Attributes:</strong> class="name", id="test", src="image.jpg"<br>
            • <strong>Text content:</strong> "Hello World", "Click me"<br><br>
            <strong>Example:</strong><br>
            &lt;p class="intro"&gt;Hello&lt;/p&gt; becomes tokens:<br>
            Token 1: Start tag &lt;p&gt; with class="intro"<br>
            Token 2: Character data "Hello"<br>
            Token 3: End tag &lt;/p&gt;<br><br>
            <strong>Key Point:</strong> Tokenization allows the browser to understand the semantic meaning of each part.
        `
    },
    dom: {
        title: 'DOM Tree - Hierarchical Structure',
        content: `
            <strong>What is DOM Tree?</strong><br>
            The Document Object Model (DOM) tree is a hierarchical representation of the HTML. Each element becomes a "node" in the tree with parent-child relationships.<br><br>
            <strong>Tree Structure:</strong><br>
            HTML (root)<br>
            ├── HEAD<br>
            │   ├── TITLE<br>
            │   └── META<br>
            └── BODY<br>
            &nbsp;&nbsp;&nbsp;&nbsp;├── DIV (class="container")<br>
            &nbsp;&nbsp;&nbsp;&nbsp;│   ├── H1<br>
            &nbsp;&nbsp;&nbsp;&nbsp;│   └── P<br>
            &nbsp;&nbsp;&nbsp;&nbsp;└── FOOTER<br><br>
            <strong>Node Types:</strong><br>
            • Element nodes: &lt;div&gt;, &lt;p&gt;, &lt;span&gt;<br>
            • Text nodes: "Hello World", "Click here"<br>
            • Comment nodes: &lt;!-- This is a comment --&gt;<br>
            • Attribute nodes: class, id, src<br><br>
            <strong>Key Point:</strong> The DOM is what JavaScript accesses. When you use document.querySelector(), you're navigating this tree!
        `
    },
    css: {
        title: 'CSS - Styling Rules Processing',
        content: `
            <strong>What Happens During CSS Processing?</strong><br>
            The browser fetches all CSS files (linked with &lt;link&gt; tags) and inline styles (&lt;style&gt; tags), then parses them to understand all the styling rules.<br><br>
            <strong>CSS Sources (in priority order):</strong><br>
            1. <strong>Inline styles:</strong> &lt;p style="color: red;"&gt;<br>
            2. <strong>External stylesheets:</strong> &lt;link rel="stylesheet" href="style.css"&gt;<br>
            3. <strong>Internal styles:</strong> &lt;style&gt; inside &lt;head&gt;<br>
            4. <strong>Browser defaults:</strong> Default styles for HTML elements<br><br>
            <strong>CSS Rules Example:</strong><br>
            .container { width: 1200px; margin: 0 auto; }<br>
            p { font-size: 16px; color: #333; line-height: 1.5; }<br>
            button:hover { background-color: blue; }<br><br>
            <strong>Key Point:</strong> CSS rules don't directly affect HTML elements yet. They're just parsed and stored for later matching.
        `
    },
    cssom: {
        title: 'CSSOM Tree - CSS Object Model',
        content: `
            <strong>What is CSSOM Tree?</strong><br>
            The CSS Object Model (CSSOM) tree is built parallel to the DOM tree. It represents all the CSS rules in a hierarchical structure, showing which styles apply to which elements.<br><br>
            <strong>CSSOM Structure:</strong><br>
            Stylesheet<br>
            ├── Rule: body { font-family: Arial; }<br>
            ├── Rule: .container { width: 1200px; }<br>
            ├── Rule: p { font-size: 16px; color: #333; }<br>
            ├── Rule: p:hover { background-color: yellow; }<br>
            └── Rule: @media (max-width: 768px) { ... }<br><br>
            <strong>Key Information Stored:</strong><br>
            • Selectors (what elements to style)<br>
            • Properties (what to change)<br>
            • Values (how to change it)<br>
            • Specificity (which rule wins if there are conflicts)<br>
            • Media queries (conditional styling)<br><br>
            <strong>Key Point:</strong> The browser builds this tree by matching CSS selectors to DOM elements. This is why selector performance matters!
        `
    },
    combine: {
        title: 'DOM + CSSOM - Attachment',
        content: `
            <strong>What Happens When DOM Meets CSSOM?</strong><br>
            The browser combines the DOM tree and CSSOM tree by matching CSS selectors to DOM elements. For each element in the DOM, the browser finds all matching CSS rules.<br><br>
            <strong>Matching Process:</strong><br>
            1. Browser looks at: &lt;p class="intro"&gt;<br>
            2. Checks all CSS rules: p { }, .intro { }, p.intro { }, etc.<br>
            3. Collects all matching rules<br>
            4. Applies specificity rules to resolve conflicts<br>
            5. Computes final styles for this element<br><br>
            <strong>Conflict Resolution (Cascade):</strong><br>
            If multiple rules apply, this order wins:<br>
            • Inline styles (highest priority)<br>
            • IDs (#myId)<br>
            • Classes (.myClass)<br>
            • Elements (p, div, etc.)<br>
            • !important (overrides everything)<br><br>
            <strong>Example:</strong><br>
            p { color: blue; } = element rule<br>
            .intro { color: red; } = class rule (wins!)<br>
            style="color: green;" = inline (highest, wins!)<br><br>
            <strong>Key Point:</strong> This is why the "Cascade" is in CSS - rules cascade from least to most specific.
        `
    },
    render: {
        title: 'Render Tree - What Gets Displayed',
        content: `
            <strong>What is the Render Tree?</strong><br>
            The render tree contains only the elements that will actually be displayed on screen, combined with their final computed styles. Elements hidden with display: none are excluded.<br><br>
            <strong>Building the Render Tree:</strong><br>
            1. Start with the DOM tree<br>
            2. Remove elements with display: none<br>
            3. Remove hidden elements (visibility: hidden)<br>
            4. Add text nodes and computed styles<br>
            5. Create boxes for layout (CSS Box Model)<br><br>
            <strong>Render Tree Structure:</strong><br>
            RenderRoot<br>
            ├── RenderBody<br>
            │   ├── RenderDiv (width: 1200px, margin: 0 auto)<br>
            │   │   ├── RenderH1 (font-size: 32px, color: #333)<br>
            │   │   └── RenderP (font-size: 16px, line-height: 1.5)<br>
            │   └── RenderFooter (background: #f5f5f5)<br><br>
            <strong>What Gets Excluded:</strong><br>
            • Elements with display: none<br>
            • Elements with visibility: hidden (takes space, just hidden)<br>
            • Script and style tags (metadata, not content)<br>
            • Hidden input elements<br><br>
            <strong>Key Point:</strong> The render tree is the final blueprint used by the browser to paint pixels on screen!
        `
    }
};

// Pipeline card references
const pipelineCards = document.querySelectorAll('.pipeline-card');
const pipelineDescriptionDiv = document.getElementById('pipelineDescription');
let currentSelectedStep = null;

// Add click event to pipeline cards using event delegation
document.querySelector('.pipeline-container').addEventListener('click', function(e) {
    const card = e.target.closest('.pipeline-card');
    if (!card) return;

    const step = card.getAttribute('data-step');
    
    // Toggle: if clicking same card, close it; otherwise open new one
    if (currentSelectedStep === step) {
        // Close the current card
        card.classList.remove('active');
        pipelineDescriptionDiv.classList.remove('active');
        currentSelectedStep = null;
    } else {
        // Remove active state from previous card
        if (currentSelectedStep) {
            document.querySelector(`[data-step="${currentSelectedStep}"]`).classList.remove('active');
        }
        
        // Open new card
        card.classList.add('active');
        const stepData = pipelineSteps[step];
        
        // Update description content
        pipelineDescriptionDiv.innerHTML = `
            <h4>${stepData.title}</h4>
            <p>${stepData.content}</p>
        `;
        pipelineDescriptionDiv.classList.add('active');
        currentSelectedStep = step;
    }
});

// Close description when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.pipeline-section')) {
        if (currentSelectedStep) {
            document.querySelector(`[data-step="${currentSelectedStep}"]`).classList.remove('active');
            pipelineDescriptionDiv.classList.remove('active');
            currentSelectedStep = null;
        }
    }
});

// ==================== THEME TOGGLE ====================
// Using classList and dataset to manage theme
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeButton();
}

function updateThemeButton() {
    const currentTheme = document.body.getAttribute('data-theme');
    themeToggle.textContent = currentTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

themeToggle.addEventListener('click', function() {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // setAttribut to change theme
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton();
});

// ==================== TASK CREATION ====================
// Create task card using DOM API methods
function createTaskElement(task) {
    // createElement() - creates new DOM element
    const taskCard = document.createElement('div');
    taskCard.classList.add('task-card');
    if (task.status === 'completed') {
        taskCard.classList.add('completed');
    }
    // Custom data attributes
    taskCard.setAttribute('data-id', task.id);
    taskCard.setAttribute('data-status', task.status);
    taskCard.setAttribute('data-category', task.category);

    // createTextNode() and appendChild()
    const headerDiv = document.createElement('div');
    headerDiv.classList.add('task-header');

    const titleDiv = document.createElement('div');
    titleDiv.classList.add('task-title');
    titleDiv.textContent = task.title;

    const categoryBadge = document.createElement('span');
    categoryBadge.classList.add('task-category');
    categoryBadge.textContent = task.category;

    headerDiv.appendChild(titleDiv);
    headerDiv.appendChild(categoryBadge);

    const statusDiv = document.createElement('div');
    statusDiv.classList.add('task-status', task.status);
    statusDiv.textContent = task.status.charAt(0).toUpperCase() + task.status.slice(1);

    const metaDiv = document.createElement('div');
    metaDiv.classList.add('task-meta');
    metaDiv.textContent = `Created: ${task.createdAt}`;

    const actionsDiv = document.createElement('div');
    actionsDiv.classList.add('task-actions');

    // Create action buttons
    const editBtn = document.createElement('button');
    editBtn.classList.add('btn-small', 'btn-edit');
    editBtn.textContent = '✏️ Edit';
    editBtn.setAttribute('data-action', 'edit');

    const completeBtn = document.createElement('button');
    completeBtn.classList.add('btn-small', 'btn-complete');
    completeBtn.textContent = task.status === 'completed' ? '↩️ Undo' : '✓ Complete';
    completeBtn.setAttribute('data-action', 'complete');

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('btn-small', 'btn-delete');
    deleteBtn.textContent = '🗑️ Delete';
    deleteBtn.setAttribute('data-action', 'delete');

    // appendChild() and append()
    actionsDiv.append(editBtn, completeBtn, deleteBtn);

    taskCard.appendChild(headerDiv);
    taskCard.appendChild(statusDiv);
    taskCard.appendChild(metaDiv);
    taskCard.appendChild(actionsDiv);

    return taskCard;
}

// ==================== ATTRIBUTES vs PROPERTIES ====================
// Demonstrating the difference between getAttribute() and .property

function demonstrateAttributesVsProperties(inputElement) {
    // getAttribute() - gets HTML attribute value (always string)
    const attributeValue = inputElement.getAttribute('value');
    console.log('Using getAttribute("value"):', attributeValue, typeof attributeValue);

    // .property - gets DOM property value (type-dependent)
    const propertyValue = inputElement.value;
    console.log('Using .value property:', propertyValue, typeof propertyValue);

    // Difference explanation in comments:
    // getAttribute() retrieves the HTML attribute as it appears in source code
    // .property accesses the JavaScript property on the DOM object
    // For input elements, .value reflects the current user input
    // getAttribute('value') returns the original value attribute from HTML
}

// ==================== RENDER TASKS ====================
function renderTasks() {
    tasksContainer.innerHTML = '';

    let filteredTasks = tasks;

    // Apply search filter
    if (searchInput.value.trim()) {
        filteredTasks = filteredTasks.filter(task =>
            task.title.toLowerCase().includes(searchInput.value.toLowerCase())
        );
    }

    // Apply category filter
    if (categoryFilter.value) {
        filteredTasks = filteredTasks.filter(task =>
            task.category === categoryFilter.value
        );
    }

    if (filteredTasks.length === 0) {
        emptyMessage.style.display = 'block';
    } else {
        emptyMessage.style.display = 'none';
        // Create and append task cards
        filteredTasks.forEach(task => {
            const taskElement = createTaskElement(task);
            tasksContainer.appendChild(taskElement);
        });
    }

    updateStats();
}

// ==================== UPDATE STATS ====================
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const pending = total - completed;

    totalTasksSpan.textContent = total;
    completedTasksSpan.textContent = completed;
    pendingTasksSpan.textContent = pending;
}

// ==================== ADD TASK ====================
taskForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const title = taskTitleInput.value.trim();
    const category = taskCategorySelect.value;

    if (!title) return;

    const newTask = {
        id: taskIdCounter++,
        title: title,
        category: category,
        status: 'pending',
        createdAt: new Date().toLocaleDateString()
    };

    tasks.push(newTask);
    renderTasks();

    // Clear the input
    taskTitleInput.value = '';
    taskTitleInput.focus();
});

// ==================== EVENT DELEGATION ====================
// Single event listener on parent instead of multiple on children
// This demonstrates event delegation pattern

tasksContainerForDelegation.addEventListener('click', function(e) {
    const button = e.target.closest('.btn-small');
    if (!button) return;

    const taskCard = button.closest('.task-card');
    const taskId = parseInt(taskCard.getAttribute('data-id'));
    const action = button.getAttribute('data-action');

    switch (action) {
        case 'complete':
            toggleTaskComplete(taskId);
            break;
        case 'delete':
            deleteTask(taskId);
            break;
        case 'edit':
            editTask(taskId);
            break;
    }
});

// ==================== TASK OPERATIONS ====================
function toggleTaskComplete(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.status = task.status === 'completed' ? 'pending' : 'completed';
        renderTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        const newTitle = prompt('Edit task title:', task.title);
        if (newTitle && newTitle.trim()) {
            task.title = newTitle.trim();
            renderTasks();
        }
    }
}

// ==================== CLEAR ALL TASKS ====================
clearAllBtn.addEventListener('click', function() {
    if (tasks.length === 0) {
        alert('No tasks to clear!');
        return;
    }
    if (confirm('Are you sure you want to delete all tasks?')) {
        tasks = [];
        renderTasks();
    }
});

// ==================== SEARCH FUNCTIONALITY ====================
searchInput.addEventListener('input', renderTasks);

// ==================== CATEGORY FILTER ====================
categoryFilter.addEventListener('change', renderTasks);

// ==================== EVENT PROPAGATION DEMO ====================
// Demonstrating Event Bubbling and Event Capturing

const grandparent = document.getElementById('grandparent');
const parent = document.getElementById('parent');
const childBtn = document.getElementById('childBtn');

// Clear event log button
function clearEventLog() {
    eventLog.innerHTML = '';
}

// Log event execution
function logEvent(element, eventType, phase) {
    const entry = document.createElement('div');
    entry.classList.add('log-entry');
    const timestamp = new Date().toLocaleTimeString();
    entry.textContent = `${timestamp} - ${phase}: ${element} (${eventType})`;
    eventLog.appendChild(entry);
    eventLog.scrollTop = eventLog.scrollHeight;
}

// Event Capturing (Third parameter = true)
grandparent.addEventListener('click', function(e) {
    logEvent('Grandparent', 'click', 'Capturing Phase');
}, true);

parent.addEventListener('click', function(e) {
    logEvent('Parent', 'click', 'Capturing Phase');
}, true);

childBtn.addEventListener('click', function(e) {
    logEvent('Child Button', 'click', 'Capturing Phase');
    clearEventLog(); // Clear and restart for bubbling demo
}, true);

// Event Bubbling (Third parameter = false, or omitted)
// Using setTimeout to allow capturing events to complete first
setTimeout(() => {
    childBtn.addEventListener('click', function(e) {
        logEvent('Child Button', 'click', 'Bubbling Phase');
    });

    parent.addEventListener('click', function(e) {
        logEvent('Parent', 'click', 'Bubbling Phase');
    });

    grandparent.addEventListener('click', function(e) {
        logEvent('Grandparent', 'click', 'Bubbling Phase');
    });
}, 100);

// ==================== LOCAL STORAGE INTEGRATION ====================
// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('taskIdCounter', taskIdCounter);
}

// Load tasks from localStorage
function loadTasks() {
    const saved = localStorage.getItem('tasks');
    const savedCounter = localStorage.getItem('taskIdCounter');
    
    if (saved) {
        tasks = JSON.parse(saved);
    }
    if (savedCounter) {
        taskIdCounter = parseInt(savedCounter);
    }
    
    renderTasks();
}

// Save tasks whenever they change
function autoSave() {
    saveTasks();
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    loadTasks();
    renderTasks();

    // Auto-save on any change
    taskForm.addEventListener('submit', autoSave);
    clearAllBtn.addEventListener('click', () => {
        setTimeout(autoSave, 100);
    });
});

// Save before leaving the page
window.addEventListener('beforeunload', saveTasks);

// ==================== DOM MANIPULATION METHODS USED ====================
/*
 * Methods Demonstrated:
 * 
 * 1. createElement() - Create new DOM elements
 * 2. createTextNode() - Create text nodes
 * 3. appendChild() - Add child elements
 * 4. append() - Add multiple children
 * 5. textContent - Set text content
 * 6. classList.add() / remove() / toggle() - Manage classes
 * 7. setAttribute() / getAttribute() - Manage attributes
 * 8. getElementById() - Select elements by ID
 * 9. querySelector() / querySelectorAll() - CSS selectors
 * 10. addEventListener() - Attach event listeners
 * 11. closest() - Find closest ancestor
 * 12. innerHTML - Set HTML content
 * 13. style - Inline styles
 * 14. before() / after() - Insert elements
 * 15. remove() - Remove elements
 * 
 * Concepts Demonstrated:
 * - DOM Tree Navigation
 * - Event Delegation
 * - Event Propagation (Bubbling & Capturing)
 * - Event Bubbling vs Capturing
 * - Attributes vs Properties
 * - Dynamic Element Creation
 * - CSSOM interaction through classList
 * - Browser Rendering Pipeline
 * - Custom Data Attributes (data-*)
 * - Theme Toggle using data attributes
 * - Local Storage Integration
 */
