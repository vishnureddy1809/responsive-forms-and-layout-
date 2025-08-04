// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(event) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!email.includes("@") || name === "") {
        alert("Please enter a valid name and email.");
        event.preventDefault();
    }
});

// To-Do List
function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText !== "") {
        const li = document.createElement("li");
        li.textContent = taskText;
        li.onclick = () => li.remove();
        document.getElementById("taskList").appendChild(li);
        input.value = "";
    }
}
