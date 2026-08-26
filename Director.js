import { Employee } from "./Employees.js";

export class Director extends Employee {
    name;
    id;
    dateOfBirth;
    reportsTo;
    reportees;
    constructor(name, id, dateOfBirth, reportsTo, reportees = []) {
        super(name, id, dateOfBirth, "Director");
        this.name = name;
        this.id = id;
        this.dateOfBirth = dateOfBirth;
        this.reportsTo = reportsTo;
        this.reportees = reportees;
    }
    addReportee(employeeId) {
        this.reportees.push(employeeId);
    }
    getDetails() {
        console.log(`${this.name} (${this.designation}) reports to ${this.reportsTo}`);
        console.log(`Repotees: ${this.reportees}`);
    }
}
