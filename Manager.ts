import { Employee } from "./Employees";

export class Manager extends Employee {
  constructor(
    public name: string,
    public id: number,
    public dateOfBirth: string,
    public reportsTo: number,
    public reportees: number[] = [],
  ) {
    super(name, id, dateOfBirth, "Manager");
  }

  addReportee(employeeId: number): void {
    this.reportees.push(employeeId);
  }

  getDetails(): void {
    console.log(
      `${this.name} (${this.designation}) reports to ${this.reportsTo}`,
    );

    console.log(`Repotees: ${this.reportees}`);
  }
}
