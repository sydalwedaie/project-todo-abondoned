import { html, $ } from "./helpers.js";
import { Todo } from "./components/todo.js";

class ProjectsList {
  constructor(projects) {
    this.projects = projects;
    this.dom = document.createElement("ul");
    this.#render();
  }

  #render() {
    this.dom.innerHTML = this.projects
      .map((project) => {
        return html`
          <li>
            <button data-project-id="${project.id}">${project.title}</button>
          </li>
        `;
      })
      .join("");
  }

  bindEvents(handleClick) {
    this.dom.addEventListener("click", (e) => {
      if (!e.target.dataset.projectId) return;
      handleClick(e.target.dataset.projectId);
    });
  }
}

class TodoList {
  constructor(todos) {
    this.todos = todos;
    this.dom = document.createElement("ul");
    this.#render();
  }

  #render() {
    this.dom.innerHTML = this.todos
      .map((todo) => {
        return html`<li data-todo-id="${todo.id}">${todo.title}</li>`;
      })
      .join("");
  }
}

class Project {
  constructor(project) {
    this.project = project;
    this.dom = document.createElement("section");
    this.#render();
  }

  #render() {
    this.dom.innerHTML = html`
      <section class="project-info">
        <h1>${this.project.title}</h1>
        <p>${this.project.description}</p>
      </section>
      <section class="todos-container">
        ${new TodoList(this.project.todos).dom.innerHTML}
      </section>
      <section>
        <button class="btn-show-add-todo-modal">Add new todo</button>
      </section>
    `;
  }

  bindShowTodoModalEvent(handleClick) {
    this.dom.addEventListener("click", (e) => {
      if (e.target.dataset.todoId) {
        handleClick(e.target.dataset.todoId);
      }
    });
  }

  bindShowAddTodoModalEvent(handleClick) {
    this.dom.addEventListener("click", (e) => {
      if (e.target.classList[0] === "btn-show-add-todo-modal") {
        handleClick();
      }
    });
  }
}

class AddProject {
  constructor() {
    this.dom = document.createElement("div");
    this.#render();
  }

  #render() {
    this.dom.innerHTML = html`
      <input type="text" placeholder="Project's title" id="project-title" />
      <textarea
        name="project-description"
        id="project-description"
        placeholder="Project's description"
      ></textarea>
      <button class="btn-modal-add-project">Add Project</button>
    `;
  }

  bindAddProject(handleClick) {
    const btn = this.dom.querySelector(".btn-modal-add-project");
    btn.addEventListener("click", () => {
      const title = this.dom.querySelector("#project-title");
      const description = this.dom.querySelector("#project-description");
      handleClick(title.value, description.value);
      title.value = "";
      description.value = "";
    });
  }
}

class TimeFrames {
  constructor() {
    this.dom = document.createElement("ul");
    this.#render();
  }

  #render() {
    this.dom.innerHTML = html`
      <li><button class="btn-today">Today</button></li>
    `;
  }

  bindShowTodayEvent(handleClick) {
    this.dom.addEventListener("click", (e) => {
      if (e.target.classList[0] === "btn-today") {
        handleClick();
      }
    });
  }
}

export default class View {
  constructor(model) {
    this.model = model;

    this.contentEl = $("#content");
    this.inboxEl = $(".sidebar .inbox");
    this.sbListEl = $(".projects");
    this.sbTimeFramesEl = $(".time-frames");
    this.sbAddProjectBtn = $(".btn-add-project");
    this.todoDialog = $(".todo-view");
    this.addProjectDialog = $(".add-project-view");
  }

  bindShowAddProjectEvent(handleClick) {
    this.sbAddProjectBtn.addEventListener("click", (e) => {
      if (e.target.classList[0] === "btn-add-project") {
        handleClick();
      }
    });
  }

  createSbInbox() {
    const inbox = new ProjectsList(this.model.projects.slice(0, 1));
    const render = () => {
      this.inboxEl.appendChild(inbox.dom);
    };

    return { render, bindEvents: inbox.bindEvents.bind(inbox) };
  }

  createSbProjectsList() {
    const list = new ProjectsList(this.model.projects.slice(1)); // pass a fresh state
    const render = () => {
      this.sbListEl.innerHTML = "";
      this.sbListEl.appendChild(list.dom);
    };

    const selected = this.sbListEl.querySelector(
      '[data-project-id="${this.model.currentProjectId}"]'
    );

    console.log(selected);
    return {
      render,
      bindEvents: list.bindEvents.bind(list),
    };
  }

  createProject(id) {
    const projectModel = this.model.getProject(id);
    const project = new Project(projectModel);

    const render = () => {
      this.contentEl.innerHTML = "";
      this.contentEl.appendChild(project.dom);
    };

    return {
      render,
      bindShowTodoModalEvent: project.bindShowTodoModalEvent.bind(project),
      bindShowAddTodoModalEvent:
        project.bindShowAddTodoModalEvent.bind(project),
    };
  }

  createTodo(id) {
    let todoModel = {
      title: "",
      description: "",
      dueDate: Date.now(),
      priority: 0,
    };
    if (id) {
      todoModel = this.model.getTodo(id);
    }
    const todo = new Todo(todoModel);
    const selectedProjectEl = todo.dom.querySelector(".selected-project");
    selectedProjectEl.textContent = this.model.getProject(
      this.model.currentProjectId
    ).title;

    const render = () => {
      this.todoDialog.innerHTML = "";
      this.todoDialog.showModal();
      this.todoDialog.appendChild(todo.dom);
    };

    return {
      render,
      bindSaveTodoEvent: todo.bindSaveTodoEvent.bind(todo),
      bindDeleteTodoEvent: todo.bindDeleteTodoEvent.bind(todo),
      closeModal: () => this.todoDialog.close(),
    };
  }

  createTimeFrames() {
    const timeFrames = new TimeFrames();

    const render = () => {
      this.sbTimeFramesEl.appendChild(timeFrames.dom);
    };

    return {
      render,
      bindShowTodayEvent: timeFrames.bindShowTodayEvent.bind(timeFrames),
    };
  }

  createAddProject() {
    const addProject = new AddProject();

    const render = () => {
      this.addProjectDialog.showModal();
      this.addProjectDialog.appendChild(addProject.dom);
    };

    return {
      render,
      bindAddProject: addProject.bindAddProject.bind(addProject),
      closeModal: () => this.addProjectDialog.close(),
    };
  }
}
