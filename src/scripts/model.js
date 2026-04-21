class Todo {
  #id = crypto.randomUUID();
  #priority = 0;
  constructor(title, description, dueDate, priority, isDone) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.isDone = isDone;
  }

  // Expects an object of update details
  editTodo(updates) {
    Object.assign(this, { ...updates });
  }

  toggleStatus() {
    this.isDone = !this.isDone;
  }

  get id() {
    return this.#id;
  }

  set priority(value) {
    if ([0, 1, 2].includes(value)) {
      this.#priority = value;
    }
  }

  get priority() {
    return this.#priority;
  }
}

class Project {
  #id = crypto.randomUUID();
  #todos = [];
  constructor(title, description) {
    this.title = title;
    this.description = description;
  }

  // Expects an object of update details
  editProject(updates) {
    Object.assign(this, { ...updates });
  }

  clearProject() {
    this.#todos = [];
  }

  getTodo(id) {
    return this.todos.find((todo) => todo.id === id);
  }

  // Expects an object, containing the details
  addTodo({ title, description, dueDate, priority, isDone }) {
    const todo = new Todo(title, description, dueDate, priority, isDone);
    this.#todos.push(todo);
  }

  deleteTodo(id) {
    this.#todos = this.#todos.filter((todo) => todo.id !== id);
  }

  get id() {
    return this.#id;
  }

  get todos() {
    return this.#todos;
  }
}

class Collection {
  #projects = [];

  addProject(title, description) {
    const project = new Project(title, description);
    this.#projects.push(project); // must use #
  }

  getProject(id) {
    return this.projects.find((project) => project.id === id);
  }

  getProjectFromTodoId(todoId) {
    return this.projects.find((project) =>
      project.todos.find((todo) => todo.id === todoId)
    );
  }

  deleteProject(id) {
    if (id === this.inbox.id) {
      console.log("Inbox cannot be deleted!");
      return;
    }
    this.#projects = this.#projects.filter((project) => project.id !== id); // must be #
  }

  clearCollection() {
    this.inbox.clearProject();
    this.#projects.splice(1);
  }

  get inbox() {
    return this.#projects[0];
  }

  get projects() {
    return this.#projects;
  }
}

class Storage {
  loadCollection(data, collection) {
    data.forEach((project) => {
      collection.addProject(project.title, project.description);
      project.todos.forEach((todo) => {
        collection.projects.at(-1).addTodo(todo);
      });
    });
  }

  saveCollection(collection) {
    const storage = collection.projects.map((project) => {
      return {
        title: project.title,
        description: project.description,
        todos: project.todos.map((todo) => {
          return {
            title: todo.title,
            description: todo.description,
            dueDate: todo.dueDate,
            priority: todo.priority,
            isDone: todo.isDone,
          };
        }),
      };
    });

    localStorage.setItem("collection", JSON.stringify(storage));
  }
}

export default class Model {
  #collection = new Collection();
  #storage = new Storage();
  #currentProjectId;

  get inbox() {
    return this.#collection.inbox;
  }

  get projects() {
    return this.#collection.projects;
  }

  get currentProjectId() {
    return this.#currentProjectId;
  }

  set currentProjectId(id) {
    this.#currentProjectId = id;
  }

  // Collection methods

  loadCollection(data) {
    this.#storage.loadCollection(data, this.#collection);
  }

  saveCollection() {
    this.#storage.saveCollection(this.#collection);
  }

  clearCollection() {
    this.#collection.clearCollection();
  }

  // Project methods
  addProject(title, description) {
    this.#collection.addProject(title, description);
  }

  getProject(id) {
    return this.#collection.getProject(id);
  }

  getProjectFromTodoId(todoId) {
    return this.#collection.getProjectFromTodoId(todoId);
  }

  editProject(id, updates) {
    const project = this.#collection.getProject(id);
    project.editProject(updates);
  }

  clearProject(id) {
    const project = this.#collection.getProject(id);
    project.clearProject();
  }

  clearInbox() {
    this.inbox.clearProject();
  }

  deleteProject(id) {
    this.#collection.deleteProject(id);
  }

  // Todo methods
  getTodo(id) {
    const project = this.#collection.projects.find((project) =>
      project.getTodo(id)
    );
    return project.getTodo(id);
  }

  addTodo(projectID, details) {
    const project = this.#collection.getProject(projectID);
    project.addTodo(details);
  }

  editTodo(id, updates) {
    const todo = this.getTodo(id);
    todo.editTodo(updates);
  }

  toggleTodoStatus(id) {
    const todo = this.getTodo(id);
    todo.toggleStatus();
  }

  deleteTodo(id) {
    const project = this.#collection.projects.find((project) =>
      project.getTodo(id)
    );
    project.deleteTodo(id);
  }

  init(sampleData) {
    const data = JSON.parse(localStorage.getItem("collection")) || sampleData;
    this.loadCollection(data);
    this.currentProjectId = this.inbox.id;
  }
}

window.model = new Model();
