const cards = document.querySelectorAll(".elem");
const fullelemSections = document.querySelectorAll(".fullelem");
const section1 = document.querySelector(".section1");
const section2 = document.querySelector(".section2");
const btnCloses = document.querySelectorAll(".btn-close");
const navbar = document.querySelector(".navbar");
let inputText = document.querySelector(".input-text");
let desc = document.querySelector(".textarea-text");
let addBtn = document.querySelector(".add-btn");
let formInput = document.querySelector(".form-input");
let tasks = [];

function openFeatures() {
    cards.forEach((card, idx) => {
        card.addEventListener("click", function () {
            section1.style.display = "none";
            section2.style.display = "none";
            navbar.style.display = "none";
            fullelemSections.forEach((sec) => {
                sec.style.display = "none";
            });
            fullelemSections[idx].style.display = "block";
        });
    });
    // cards: Selects all elements with the class .elem (your dashboard cards).
    // fullelemSections: Selects all elements with the class .fullelem (the full-page sections).
    // section1 and section2: Select the main dashboard sections.
    // Add click event listeners to each card:

    // For each card, when it is clicked:
    // Hides section1 and section2 by setting their display to none.
    // Hides all .fullelem sections.
    // Shows only the .fullelem section that matches the index of the clicked card (so if you click the first card, it shows the first .fullelem, etc.).

    btnCloses.forEach((btnclose) => {
        btnclose.addEventListener("click", function () {
            section1.style.display = "block";
            section2.style.display = "flex";
            navbar.style.display = "flex";

            fullelemSections.forEach((sec) => {
                sec.style.display = "none";
            });
        });
    });
}

openFeatures();

formInput.addEventListener("submit", function (e) {
    e.preventDefault();

    // 1. Get input values
    const taskValue = inputText.value.trim();
    const descValue = desc.value.trim();

    // 2. Validate input (optional)
    if (!taskValue) return;

    // 3. Add new task to array
    tasks.push({
        task: taskValue,
        description: descValue,
        completed: false,
    });

    // 4. Clear input fields
    inputText.value = "";
    desc.value = "";

    // 5. Render updated task list
    renderTasks();
});

function renderTasks() {
    const taskShow = document.querySelector(".task-show");
    taskShow.innerHTML = ""; // Clear previous tasks
    taskShow.style.display = "flex";
    if (tasks.length === 0) {
        return;
    } else {
        taskShow.style.display = "flex"; // Show when there are tasks
    }

    tasks.forEach((t, idx) => {
        const div = document.createElement("div");
        div.className = "show-text";
        div.innerHTML = `
            <span class="text-data">${t.task}</span>
            <span class="text-data">${t.description}</span>
            <button type="button" class="completed-btn" data-idx="${idx}">Mark as Completed</button>
        `;
        taskShow.appendChild(div);
    });

    // Add event listeners to all "Mark as Completed" buttons
    const completeBtns = taskShow.querySelectorAll(".completed-btn");
    completeBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
            const idx = parseInt(btn.getAttribute("data-idx"));
            tasks.splice(idx, 1); // Remove the task
            renderTasks(); // Re-render the list
        });
    });
}
