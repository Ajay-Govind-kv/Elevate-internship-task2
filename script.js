const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const empty = document.querySelector("#empty");
const count = document.querySelector("#count");

function update() {
  const total = list.children.length;
  const left = list.querySelectorAll("li:not(.completed)").length;
  empty.hidden = total > 0;
  count.textContent = total ? `${left} of ${total} remaining` : "No tasks yet";
}

// Add a task
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.className = "task";
  li.innerHTML = `<input type="checkbox"><span class="text"></span><button class="remove" type="button">Remove</button>`;
  li.querySelector(".text").textContent = text;
  list.appendChild(li);

  input.value = "";
  update();
});

// Complete or remove a task (event delegation)
list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (e.target.matches(".remove")) {
    li.remove();
  } else if (e.target.matches(".text, input")) {
    li.classList.toggle("completed");
    li.querySelector("input").checked = li.classList.contains("completed");
  }
  update();
});

update();
