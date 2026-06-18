# 📋 Task Manager - DOM Explorer Project

A fully interactive Task Manager application built with **vanilla JavaScript, HTML, and CSS** to demonstrate core DOM concepts and browser rendering pipeline understanding.

## 🎯 Project Overview

This project strengthens understanding of:
- **HTML → Browser Rendering Pipeline**
- **Parsing & Tokenization**
- **DOM Tree Construction**
- **CSSOM Tree Generation**
- **Render Tree Creation**
- **Attributes vs Properties**
- **DOM Manipulation**
- **Event Handling**
- **Event Propagation (Bubbling & Capturing)**
- **Event Delegation**

## ✨ Features Implemented

### 1. **Task Creation Module**
- Add tasks with title and category
- Uses `createElement()`, `createTextNode()`, and `appendChild()`
- Each task appears instantly without page refresh
- Tasks persist using localStorage

### 2. **Attributes vs Properties**
Every task card demonstrates:
- **Custom Data Attributes**: `data-id`, `data-status`, `data-category`
- **getAttribute()**: Retrieves HTML attributes as strings
- **Properties**: Direct DOM object properties like `.value`
- **setAttribute()**: Modifies element attributes
- **removeAttribute()**: Removes attributes

**Code Example:**
```javascript
// Attribute vs Property difference
input.getAttribute("value")      // Returns HTML attribute (string)
input.value                      // Returns current DOM property value
// For input elements: .value reflects user input, getAttribute doesn't
```

### 3. **DOM Manipulation**
Complete CRUD operations using:
- `append()` - Add elements to container
- `prepend()` - Insert at beginning
- `before()` - Insert before element
- `after()` - Insert after element
- `replaceWith()` - Replace element
- `remove()` - Delete element
- `innerHTML` - Modify content

### 4. **Task Actions**
- ✏️ **Edit**: Modify task title inline
- ✓ **Complete**: Toggle task completion status
- 🗑️ **Delete**: Remove task from list

### 5. **Theme Toggle**
- Dark Mode / Light Mode switch
- Uses `classList` for class management
- Uses `dataset` for custom data attributes
- Uses `setAttribute()` for theme attribute
- Persists theme preference in localStorage

### 6. **Event Handling**
Implements functionality for:
- **Add Task**: Form submission
- **Delete Task**: Button click
- **Edit Task**: Task update
- **Complete Task**: Status toggle
- **Search**: Real-time filtering
- **Filter**: Category-based filtering

### 7. **Event Delegation**
- Single event listener on parent container
- Handles multiple child elements
- Efficient event management
- Uses `closest()` to find target elements

**Concept Demonstrated:**
```javascript
// Instead of attaching listeners to each button:
tasksContainer.addEventListener('click', function(e) {
    const button = e.target.closest('.btn-small');
    if (!button) return;
    // Handle action based on data attribute
});
```

### 8. **Event Propagation Demo**
Visual demonstration of:

#### **Event Capturing**
- Events travel from Grandparent → Parent → Child
- Third parameter: `addEventListener(..., true)`
- Fires before Bubbling phase

#### **Event Bubbling**
- Events travel from Child → Parent → Grandparent
- Default behavior (third parameter: `false` or omitted)
- Fires after Capturing phase

**Interactive Demo:**
```
Grandparent (Green)
    └── Parent (Orange)
        └── Child Button (Red)

Click the button to see execution order!
```

**Code Example:**
```javascript
// Capturing Phase (true)
element.addEventListener('click', handler, true);

// Bubbling Phase (false - default)
element.addEventListener('click', handler, false);
element.addEventListener('click', handler);  // Same as above
```

### 9. **Browser Rendering Pipeline Section**
Visual explanation of how the browser renders:
```
HTML
  ↓
Parsing
  ↓
Tokenization
  ↓
DOM Tree
  ↓
CSS
  ↓
CSSOM Tree
  ↓
DOM + CSSOM
  ↓
Render Tree
```

### 10. **Additional Features**
- **Task Search**: Real-time task search
- **Category Filter**: Filter by task category
- **Statistics**: Live counters (total, completed, pending)
- **Responsive Design**: Works on all devices
- **Dark/Light Theme**: Toggle theme preference
- **Local Storage**: Persist tasks across sessions
- **Clear All**: Remove all tasks with confirmation

## 🛠️ Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Styling, Grid, Flexbox, Transitions
- **Vanilla JavaScript**: Pure DOM APIs

**No frameworks or libraries** - Everything built using DOM APIs!

## 📁 Project Structure

```
Task-manager-project/
├── index.html          # HTML structure
├── style.css          # All styling (including dark mode)
├── script.js          # JavaScript logic
└── README.md          # This file
```

## 🚀 How to Use

1. **Open `index.html`** in a modern web browser
2. **Add Tasks**: Enter title, select category, click "Add Task"
3. **Manage Tasks**: Edit, complete, or delete tasks
4. **Search**: Use the search bar to find tasks
5. **Filter**: Select a category to filter tasks
6. **Toggle Theme**: Click the theme button for dark/light mode
7. **Event Demo**: Click elements in the "Event Propagation Demo" section to see event flow
8. **Explore Pipeline**: View the browser rendering pipeline explanation

## 💾 Local Storage

All tasks are automatically saved to browser's localStorage:
- Persists across browser sessions
- No server needed
- Clear browser data to reset

## 📚 DOM APIs Demonstrated

### Element Selection
- `getElementById()`
- `querySelector()`
- `querySelectorAll()`

### Element Creation
- `createElement()`
- `createTextNode()`

### Element Insertion
- `appendChild()`
- `append()`
- `prepend()`
- `before()`
- `after()`
- `replaceWith()`

### Element Removal
- `remove()`

### Attribute Management
- `getAttribute()`
- `setAttribute()`
- `removeAttribute()`
- `hasAttribute()`
- `dataset` property

### Class Management
- `classList.add()`
- `classList.remove()`
- `classList.toggle()`
- `classList.contains()`

### Content Manipulation
- `textContent`
- `innerHTML`

### Event Handling
- `addEventListener()`
- Event Capturing (third parameter: `true`)
- Event Bubbling (third parameter: `false`)
- Event Delegation pattern
- `closest()` for ancestor finding

### Other APIs
- `localStorage`
- `setTimeout()`
- Template literals

## 🎓 Learning Outcomes

By completing this project, you can:

✅ Dynamically create and remove DOM elements  
✅ Understand difference between Attributes and Properties  
✅ Use Event Delegation effectively  
✅ Demonstrate Event Bubbling and Event Capturing  
✅ Build real-world UI interactions using DOM APIs  
✅ Explain how browser converts HTML and CSS into a Render Tree  
✅ Create responsive applications with vanilla JavaScript  
✅ Implement theme switching systems  
✅ Manage application state with localStorage  

## 🎨 Styling Features

- **Modern Design**: Clean and intuitive interface
- **Dark Mode**: Automatic light/dark theme support
- **Responsive Grid**: Auto-adapting layout
- **Smooth Transitions**: 0.3s animations
- **Accessibility**: Clear contrast and readable fonts
- **Mobile Friendly**: Works perfectly on all screen sizes

## 🔧 Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (88+)
- Firefox (85+)
- Safari (14+)
- Opera (74+)

## 📝 Code Comments

The code includes detailed comments explaining:
- Each DOM API method used
- Why certain approaches are chosen
- Event propagation concepts
- Attribute vs Property differences
- Browser rendering pipeline

## 🌟 Key Concepts Explained

### 1. Rendering Pipeline
The browser processes your code through these steps:
1. **HTML Parsing** → Creates DOM Tree
2. **CSS Parsing** → Creates CSSOM Tree  
3. **Render Tree** → Combines DOM + CSSOM
4. **Layout** → Calculates positions
5. **Paint** → Draws on screen
6. **Composite** → Final output

### 2. Event Propagation
```javascript
// Capturing: Grandparent → Parent → Child
// Bubbling: Child → Parent → Grandparent
// Most events bubble by default
```

### 3. Event Delegation
Instead of:
```javascript
// Many listeners (inefficient)
task1Btn.addEventListener('click', handler);
task2Btn.addEventListener('click', handler);
task3Btn.addEventListener('click', handler);
```

Use:
```javascript
// One listener (efficient)
container.addEventListener('click', (e) => {
    if (e.target.matches('.btn')) {
        // Handle action
    }
});
```

## 🐛 Debugging Tips

1. **Check Console**: Press F12 → Console for any errors
2. **Local Storage**: `console.log(localStorage)`
3. **DOM Inspection**: Right-click → Inspect element
4. **Event Logging**: Already logged in Event Propagation Demo
5. **Network Tab**: Verify no failed requests (all local)

## 📊 Stats Section

Watch live updates:
- **Total Tasks**: Count of all tasks
- **Completed Tasks**: Tasks marked complete
- **Pending Tasks**: Tasks awaiting completion

These update instantly as you add/complete/delete tasks.

## ✅ Testing Checklist

- [ ] Add multiple tasks
- [ ] Complete/uncomplete tasks
- [ ] Delete individual tasks
- [ ] Edit task titles
- [ ] Search tasks
- [ ] Filter by category
- [ ] Clear all tasks
- [ ] Toggle dark/light mode
- [ ] Test event propagation demo
- [ ] Refresh page - tasks persist
- [ ] Test on mobile screen size

## 📞 Support

For questions about:
- DOM APIs: Check code comments
- Browser Rendering: See Pipeline Section
- Event Handling: Review Event Demo Section
- CSS: Check style.css for all styling

---

**Built with ❤️ using Vanilla JavaScript**

*No frameworks. No libraries. Pure DOM APIs.*


