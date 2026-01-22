import Reminder from "./Reminder.js";

export type RemindersGroupedByTag = {
  [tag: string]: Reminder[];
};

/**
 * Considerations from Armaan:
 * Manages the collection of reminders (Repository pattern)
 * Separates data management from business logic
 */
export default class ReminderRepository {
  private reminders: Reminder[] = [];

  public getAll(): Reminder[] {
    return this.reminders;
  }

  public count(): number {
    return this.reminders.length;
  }

  public isEmpty(): boolean {
    return this.reminders.length === 0;
  }

  public add(description: string, tag: string): void {
    const r = new Reminder(description, tag)
    this.reminders.push(r)
    console.log(typeof this.reminders)
  }

  public getByIndex(index: number): Reminder {
    throw new Error("Not yet implemented");
  }

  public isValidIndex(index: number): boolean {
    if (this.isEmpty()) return false;
    if (index < 0 || index >= this.count()) return false;
    return true;
  }

  public modify(index: number, description: string): void {
    const rem = this.reminders[index]
    if (rem) {
      rem.description = description
    }
  }

  public toggleCompletion(index: number): void {
    this.reminders[index - 1]?.toggleCompletion()
  }

  public search(keyword: string): Reminder[] {
    const ok: Reminder[] = this.searchByTag(keyword)
    const ok2: Reminder[] = this.searchByDescription(keyword);
    const none: Reminder[] = [];
    if (!(ok.length === 0)) {
      return ok;
    } else if (!(ok2.length === 0)) {
      return ok2;
    }
    return none;


  }

  public groupByTag(): RemindersGroupedByTag {
    const groupings: RemindersGroupedByTag = {};

    for (const rem of this.reminders) {
      const tag = rem.tag;
      if (!groupings[tag]) {
        groupings[tag] = [];
      }

      groupings[tag].push(rem);
    }

    return groupings;
  }


  private searchByTag(keyword: string): Reminder[] {
    const foundRems: Reminder[] = [];
    for (const rem of this.reminders) {
      const tag = rem.tag;
      if (tag === keyword) {
        foundRems.push(rem)
      }

    }
    return foundRems;
  }

  private searchByDescription(keyword: string): Reminder[] {
    const foundRems: Reminder[] = [];
    for (const rem of this.reminders) {
      if (rem.description === keyword) {
        foundRems.push(rem)
      }
    }
    return foundRems;
  }
}
