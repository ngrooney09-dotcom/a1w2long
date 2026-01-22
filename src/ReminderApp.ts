import Reminder from "./core/Reminder.js";
import ReminderRepository from "./core/ReminderRepository.js";
import ConsoleView from "./ui/ConsoleView.js";
import InputHandler from "./ui/InputHandler.js";

export default class ReminderApp {
  private repository: ReminderRepository;
  private view: ConsoleView;
  private input: InputHandler;

  constructor() {
    this.repository = new ReminderRepository();
    this.view = new ConsoleView();
    this.input = new InputHandler(this.repository, this.view);
  }
  /**
   * Starts application and continually prompts user to choose
   * from one of six menu items.
   */
  public start(): void {
    let exitFlag = false;

    for (; ;) {
      const menuItem = this.input.getMenuSelection();

      switch (menuItem) {
        case "1":
          this.handleShowReminders();
          break;
        case "2":
          this.handleSearchReminders();
          break;
        case "3":
          this.handleAddReminder();
          break;
        case "4":
          this.handleModifyReminder();
          break;
        case "5":
          this.handleToggleCompletion();
          break;
        default:
          exitFlag = true;
          break;
      }

      if (exitFlag) break;
    }

    this.view.showExitMessage();
  }

  private handleShowReminders(): void {
    
    if (this.repository.isEmpty()) {
      this.view.showNoRemindersWarning();



    } else {
      this.view.showGroupedReminders(this.repository.groupByTag());
    }
  }

  private handleSearchReminders(): void {


    if (this.repository.isEmpty()) {


      this.view.showNoRemindersWarning();
      return;
    }

    const k = this.input.getUserInput("keyword");

    const r = this.repository.search(k);

    this.view.showSearchResults(r);
  }

  private handleAddReminder(): void {
    const r = this.input.getUserInput("Reminder", false)

    const t = this.input.getUserInput("Tag", false)


    this.repository.add(r, t)


    this.view.showReminderAdded()

  }


  private handleModifyReminder(): void {
    if (this.repository.isEmpty()) {

      this.view.showNoRemindersWarning();
    } else {



      this.view.showReminders(this.repository.getAll())


      const q: string = this.input.getUserInput("index", true)
      const d = this.input.getUserInput("description", false)

      const qi = Number(q) - 1
      this.repository.modify(qi, d)


      if (this.input.askToToggleCompletion()) {

        this.repository.toggleCompletion(qi)
        this.view.showCompletionToggled()
      }
    }




  }




  private handleToggleCompletion(): void {

    if (this.repository.isEmpty()) {

      this.view.showNoRemindersWarning();
    } else {

      const a: string = this.input.getUserInput("index", true)
      const ai = Number(a)



      this.repository.toggleCompletion(ai)

      this.view.showCompletionToggled()
    }






  }
}
