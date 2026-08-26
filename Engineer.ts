import { Employee } from "./Employees";

export class Engineer extends Employee {
  constructor(
    public name: string,
    public id: number,
    public dateOfBirth: string,
    public reportsTo: number,
  ) {
    super(name, id, dateOfBirth, "ENGINEER");
  }

  getDetails(): void {
    console.log(
      `${this.name} (${this.designation}) reports to ${this.reportsTo}`,
    );
  }
}
