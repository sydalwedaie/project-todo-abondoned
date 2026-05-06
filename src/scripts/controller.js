import Model from "./model.js";
import View from "./view.js";
import sampleData from "../assets/sample_data.js";

export default class Controller {
  model = new Model();
  init() {
    this.model.init(sampleData);
    const view = new View(this.model);

    const sbInboxView = view.createSbInbox();
    const sbTimeFramesView = view.createTimeFrames();
    const addProjectView = view.createAddProject();

    const renderSidebarProjects = () => {
      const sbProjectsListView = view.createSbProjectsList();
      sbProjectsListView.render();
      sbProjectsListView.bindEvents((id) => handleProjectView(id));
    };

    renderSidebarProjects();

    const handleProjectView = (projectId) => {
      model.currentProjectId = projectId;
      renderSidebarProjects();
      const project = view.createProject(projectId);
      project.render();
      project.bindShowTodoModalEvent((todoId) => {
        const todo = view.createTodo(todoId);
        todo.render();

        // Delete Todo
        todo.bindDeleteTodoEvent((id) => {
          model.deleteTodo(id);
          model.saveCollection();
          todo.closeModal();
          handleProjectView(projectId);
        });

        // Update Todo
        todo.bindSaveTodoEvent((updates) => {
          model.editTodo(todoId, updates);
          model.saveCollection();
          todo.closeModal();
          handleProjectView(projectId);
        });
      });
      project.bindShowAddTodoModalEvent(() => {
        const todo = view.createTodo();
        todo.render();

        // Add Todo
        todo.bindSaveTodoEvent((details) => {
          model.addTodo(projectId, details);
          model.saveCollection();
          todo.closeModal();
          handleProjectView(projectId);
        });
      });
    };

    sbInboxView.render();
    sbInboxView.bindEvents((id) => handleProjectView(id));

    addProjectView.bindAddProject((title, description) => {
      model.addProject(title, description);
      model.saveCollection();
      renderSidebarProjects();
      addProjectView.closeModal();
    });

    view.bindShowAddProjectEvent(() => {
      addProjectView.render();
    });

    sbTimeFramesView.render();
    sbTimeFramesView.bindShowTodayEvent(() => console.log("show today"));

    // Star app showing inbox
    handleProjectView(this.model.currentProjectId);
  }
}
