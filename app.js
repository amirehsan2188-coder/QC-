document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");

  // Load todos from localStorage
  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  // Render todos
  function renderTodos() {
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
      const li = document.createElement("li");
      li.className = todo.completed ? "completed" : "";
      const span = document.createElement("span");
      span.textContent = todo.text;
      span.addEventListener("click", () => toggleComplete(index));
      li.appendChild(span);

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.className = "delete-btn";
      delBtn.addEventListener("click", () => deleteTodo(index));
      li.appendChild(delBtn);

      todoList.appendChild(li);
    });
  }

  // Add todo
  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = todoInput.value.trim();
    if (value) {
      todos.push({ text: value, completed: false });
      saveAndRender();
      todoInput.value = "";
    }
  });

  // Toggle complete
  function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveAndRender();
  }

  // Delete todo
  function deleteTodo(index) {
    todos.splice(index, 1);
    saveAndRender();
  }

  // Save todos and render
  function saveAndRender() {
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
  }

  // Initial render
  renderTodos();
});