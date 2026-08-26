import { Employee } from "./Employees.js"

export class Engineer extends Employee {
    name;
    id;
    dateOfBirth;
    reportsTo;
    constructor(name, id, dateOfBirth, reportsTo) {
        super(name, id, dateOfBirth, "ENGINEER");
        this.name = name;
        this.id = id;
        this.dateOfBirth = dateOfBirth;
        this.reportsTo = reportsTo;
    }
    getDetails() {
        console.log(`${this.name} (${this.designation}) reports to ${this.reportsTo}`);
    }
}
