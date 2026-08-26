import { Employee } from "./Employees.js";

export class CEO extends Employee {
    name;
    id;
    dateOfBirth;
    reportees;
    constructor(name, id, dateOfBirth, reportees = []) {
        super(name, id, dateOfBirth, "CEO   ");
        this.name = name;
        this.id = id;
        this.dateOfBirth = dateOfBirth;
        this.reportees = reportees;
    }
    addReportee(employeeId) {
        this.reportees.push(employeeId);
    }
    getDetails() {
        console.log(`Repotees: ${this.reportees}`);
    }
}
