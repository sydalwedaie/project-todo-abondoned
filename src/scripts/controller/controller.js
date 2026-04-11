import Model from "../model/model.js";
import View from "../view/view.js";
import sampleData from "../../assets/sample_data.json";

export default class Controller {
  model = new Model();
  init() {
    this.model.init(sampleData);
    const view = new View(this.model);

    // Inbox button setup
    view.sidebarInbox.render();
    view.sidebarInbox.bindProjectClick((id) => {
      view.projectView(id).render();
    });

    // Projects list setup
    view.sidebarProjectsList.render();
    view.sidebarProjectsList.bindProjectClick((id) => {
      view.projectView(id).render();
      view.projectView(id).bindTodoClick(console.log);
    });
  }
}
