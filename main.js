const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

addBtn.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${input.value}</span>
    <button>❌</button>
  `;

  li.querySelector("button").addEventListener("click", () => {
    li.remove();
  });

  list.appendChild(li);
  input.value = "";
});
