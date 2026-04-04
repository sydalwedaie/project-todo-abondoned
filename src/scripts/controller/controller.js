import Model from "../model/model.js";
import View from "../view/view.js";
import sampleData from "../../assets/sample_data.json";

export default class Controller {
  model = new Model();
  view = new View();
  init() {
    this.model.init(sampleData);
    this.view.init();
  }
}
