class SidebarProjectsList {
  constructor(parentEl, projects) {
    this.projects = projects;
    this.parentEl = parentEl;
  }

  render() {
    const html = String.raw;
    const markup = this.projects
      .map((project) => {
        return html`
          <li>
            <button data-project-id="${project.id}">${project.title}</button>
          </li>
        `;
      })
      .join("");

    this.parentEl.innerHTML = markup;
  }

  bindProjectClick(handleClick) {
    this.parentEl.addEventListener("click", (e) => {
      if (!e.target.dataset.projectId) return;
      handleClick(e.target.dataset.projectId);
    });
  }
}

class TodoList {
  constructor(parentEl, todos) {
    this.parentEl = parentEl;
    this.todos = todos;
  }

  render() {
    const html = String.raw;
    const markup = this.todos
      .map((todo) => {
        return html`<li data-todo-id="${todo.id}">${todo.title}</li>`;
      })
      .join("");

    this.parentEl.innerHTML = markup;
  }
}

class ProjectView {
  constructor(parentEl, project) {
    this.parentEl = parentEl;
    this.project = project;
  }

  render() {
    const html = String.raw;
    const markup = html`
      <section>
        <h1>${this.project.title}</h1>
        <p>${this.project.description}</p>
        <ul class="todos-container"></ul>
      </section>
    `;
    this.parentEl.innerHTML = markup;

    const todosEl = this.parentEl.querySelector(".todos-container");
    const todoList = new TodoList(todosEl, this.project.todos);
    todoList.render();
  }

  bindTodoClick(handleClick) {
    // parentEl is the #content div, that's inside main
    this.parentEl.addEventListener("click", (e) => {
      if (!e.target.dataset.todoId) return;
      handleClick(e.target.dataset.todoId);
    });
  }
}

export default class View {
  constructor(model) {
    this.model = model;
    this.inbox = this.model.projects.slice(0, 1);
    this.projects = this.model.projects.slice(1); // projects include the inbox

    this.sidebarEl = document.createElement("nav");
    this.contentEl = document.querySelector("#content");
  }

  get sidebarInbox() {
    const inboxEl = document.querySelector(".sidebar .inbox");
    return new SidebarProjectsList(inboxEl, this.inbox);
  }

  get sidebarProjectsList() {
    const projectsListEl = document.querySelector(".projects-list");
    return new SidebarProjectsList(projectsListEl, this.projects);
  }

  projectView(id) {
    const project = this.model.getProject(id);
    return new ProjectView(this.contentEl, project);
  }
}
