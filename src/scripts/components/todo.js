import { html, $ } from "../helpers.js";

export class Todo {
  constructor(todo) {
    this.todo = todo;
    this.dom = document.createElement("form");
    this.#render();
  }

  #getDateFromEpoch(epoch) {
    const date = new Date(epoch);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    return `${year}-${month < 10 ? "0" + month : month}-${day < 10 ? "0" + day : day}`;
  }

  #render() {
    this.dom.dataset.todoId = this.todo.id;
    this.dom.innerHTML = html`
      <main>
        <section class="todo-title-wrapper">
          <input
            type="checkbox"
            id="todo-status"
            ${this.todo.isDone ? "checked" : ""}
          />
          <input
            type="text"
            placeholder="New To-Do"
            value="${this.todo.title}"
            id="todo-title"
          />
        </section>
        <section class="todo-details-wrapper">
          <textarea
            name="todo-description"
            id="todo-description"
            placeholder="Todo description"
          >
${this.todo.description} </textarea
          >
          <div class="todo-due-date">
            <input
              type="date"
              id="todo-due-date"
              value=${this.#getDateFromEpoch(this.todo.dueDate)}
            />
          </div>
          <div class="todo-priority">
            <div class="radio-item">
              <input
                type="radio"
                id="priority-noarmal"
                name="priority"
                value="0"
                ${this.todo.priority === 0 ? "checked" : ""}
              />
              <label for="priority-noarmal">Normal</label>
            </div>

            <div class="radio-item">
              <input
                type="radio"
                id="priority-important"
                name="priority"
                value="1"
                ${this.todo.priority === 1 ? "checked" : ""}
              />
              <label for="priority-important">Important</label>
            </div>
            <div class="radio-item">
              <input
                type="radio"
                id="priority-urgent"
                name="priority"
                value="2"
                ${this.todo.priority === 2 ? "checked" : ""}
              />
              <label for="priority-urgent">Urgent</label>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <section class="selected-project"></section>
        <section class="todo-controls-wrapper">
          <button class="btn-cancel">Cancel</button>
          <button class="btn-save">Save</button>
          <button class="btn-delete">Delete</button>
        </section>
      </footer>
    `;
  }

  // Used for both adding and updating todos
  bindSaveTodoEvent(handleclick) {
    this.dom.addEventListener("click", (e) => {
      if (e.target.classList[0] === "btn-save") {
        e.preventDefault();
        const $ = (selector) => this.dom.querySelector(selector);
        const details = {
          title: $("#todo-title").value,
          description: $("#todo-description").value,
          dueDate: $("#todo-due-date").valueAsNumber,
          priority: Number($('input[name="priority"]:checked').value),
          isDone: $("#todo-status").checked,
        };
        handleclick(details);
      }
    });
  }

  bindDeleteTodoEvent(handleclick) {
    this.dom.addEventListener("click", (e) => {
      if (e.target.classList[0] === "btn-delete") {
        e.preventDefault();
        handleclick(this.dom.dataset.todoId);
      }
    });
  }
}
