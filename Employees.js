export class Employee {
    name;
    id;
    dateOfBirth;
    designation;
    reportsTo;
    reportees;
    constructor(name, id, dateOfBirth, designation, reportsTo, reportees = []) {
        this.name = name;
        this.id = id;
        this.dateOfBirth = dateOfBirth;
        this.designation = designation;
        this.reportsTo = reportsTo;
        this.reportees = reportees;
    }
}
