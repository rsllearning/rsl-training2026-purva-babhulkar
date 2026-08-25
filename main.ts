const organization = new Organization();

const ceo = new CEO("John", 501, "01/15/1970");

const director = new Director("David", 401, "03/20/1978", 501);

const manager = new Manager("Sneha", 301, "08/15/1985", 401);

const lead = new Lead("Amit", 201, "02/10/1990", 301);

const engineer1 = new Engineer("Rahul", 101, "05/12/1998", 201);
const engineer2 = new Engineer("Rohan", 102, "05/12/1998", 201);

organization.addEmployee(ceo);
organization.addEmployee(director);
organization.addEmployee(manager);
organization.addEmployee(lead);
organization.addEmployee(engineer1);
organization.addEmployee(engineer2);

ceo.addReportee(director.id);
director.addReportee(manager.id);
manager.addReportee(lead.id);
lead.addReportee(engineer1.id);
lead.addReportee(engineer2.id);

organization.updateEmployee(101, "Rahul Sharma", "06/15/1998");
organization.getEmployee(201);
organization.getAllEmployees();
