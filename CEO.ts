import { Employee } from "./Employees";

export class CEO extends Employee {
  constructor(
    public name: string,
    public id: number,
    public dateOfBirth: string,
    public reportees: number[] = [],
  ) {
    super(name, id, dateOfBirth, "CEO   ");
  }

  addReportee(employeeId: number): void {
    this.reportees.push(employeeId);
  }

  getDetails(): void {
    console.log(`Repotees: ${this.reportees}`);
  }
}
