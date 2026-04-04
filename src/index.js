import "./assets/modern-normalize.css";
import "./assets/reset.css";
import "./index.css";
import "./template.html";
import sampleData from "./assets/sample_data.json";

class Todo {
  #id = crypto.randomUUID();
  #privatePriority = 1;
  #isDone = false;
  constructor(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
  }

  toggleStatus() {
    this.#isDone = !this.#isDone;
  }

  get isDone() {
    return this.#isDone;
  }

  set priority(value) {
    if ([0, 1, 2].includes(value)) {
      this.#privatePriority = value;
    }
  }

  get priority() {
    return this.#privatePriority;
  }

  get id() {
    return this.#id;
  }
}

class Project {
  #id = crypto.randomUUID();
  #todos = [];
  constructor(title, description) {
    this.title = title;
    this.description = description;
  }

  // Expects an object, containing the details
  addTodo({ title, description, dueDate, priority }) {
    const todo = new Todo(title, description, dueDate, priority);
    this.#todos.push(todo);
  }

  // Expects an object of update details
  editTodo(id, updates) {
    const index = this.findTodoIndex(id);
    if (index === -1) return;
    Object.assign(this.#todos[index], { ...updates });
  }

  deleteTodo(id) {
    const index = this.findTodoIndex(id);
    if (index === -1) return;
    this.#todos.splice(index, 1);
  }

  get id() {
    return this.#id;
  }

  get todos() {
    return this.#todos;
  }

  findTodoIndex(id) {
    return this.#todos.findIndex((todo) => todo.id === id);
  }
}

class Database {
  #projects = [];

  addProject(title, description) {
    const project = new Project(title, description);
    this.#projects.push(project);
    return project;
  }

  // Expects an object of update details
  editProject(id, updates) {
    const index = this.findProjectIndex(id);
    if (index === -1) return;
    Object.assign(this.#projects[index], { ...updates });
  }

  deleteProject(id) {
    const index = this.findProjectIndex(id);
    if (index === -1) return;
    if (index === 0) {
      console.log("You cannot remove the Inbox");
      return;
    }
    this.#projects.splice(index, 1);
  }

  clearDatabase() {
    this.#projects.splice(1);
    this.inbox.todos.forEach((todo) => inbox.deleteTodo(todo.id));
  }

  get projects() {
    return this.#projects;
  }

  get inbox() {
    return this.projects[0];
  }

  findProjectIndex(id) {
    return this.projects.findIndex((project) => project.id === id);
  }
}

class Storage {
  loadData(data, database) {
    data.forEach((project) => {
      const currentProject = database.addProject(
        project.title,
        project.description
      );
      project.todos.forEach((todo) => {
        currentProject.addTodo(todo);
      });
    });
  }

  saveData(database) {
    const storage = database.projects.map((project) => {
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

    localStorage.setItem("data", JSON.stringify(storage));
  }
}

class Model {
  #database = new Database();

  get database() {
    return this.#database;
  }

  get projects() {
    return this.database.projects;
  }

  get inbox() {
    return this.database.inbox;
  }

  getProject(projectID) {
    return this.projects[this.database.findProjectIndex(projectID)];
  }

  getTodo(projectID, todoID) {
    const todoIndex = this.getProject(projectID).findTodoIndex(todoID);
    return this.getProject(projectID).todos[todoIndex];
  }
}

const model = new Model();
const storage = new Storage();
const data = JSON.parse(localStorage.getItem("data")) || sampleData;

storage.loadData(data, model.database);
storage.saveData(model.database);

window.model = model;
