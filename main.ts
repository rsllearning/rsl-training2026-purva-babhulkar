import { Organization } from "./organization.js";
import { CEO } from "./Ceo.js";
import { Director } from "./Director.js";
import { Manager } from "./Manager.js";
import { Lead } from "./Lead.js";
import { Engineer } from "./Engineer.js";

const organization = new Organization();

console.log("========== ADD VALID EMPLOYEES ==========");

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

console.log("All valid employees added successfully.\n");

/* =====================================================
   1. DUPLICATE EMPLOYEE ID
   ===================================================== */

console.log("========== TEST 1: DUPLICATE ID ==========");

try {
  const duplicateEmployee = new Engineer("Duplicate", 101, "10/10/1995", 201);

  organization.addEmployee(duplicateEmployee);
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   2. ONLY ONE CEO
   ===================================================== */

console.log("========== TEST 2: MULTIPLE CEOs ==========");

try {
  const secondCEO = new CEO("Second CEO", 601, "02/20/1975");

  organization.addEmployee(secondCEO);
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   3. INVALID EMPLOYEE REFERENCE
   ===================================================== */

console.log("========== TEST 3: INVALID reportsTo ==========");

try {
  const invalidEngineer = new Engineer(
    "Invalid Engineer",
    103,
    "10/10/1995",
    999, // Employee 999 does not exist
  );

  organization.addEmployee(invalidEngineer);
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   4. INVALID REPORTING HIERARCHY
   ===================================================== */

console.log("========== TEST 4: INVALID REPORTING HIERARCHY ==========");

try {
  // Engineer should report to Lead,
  // but here Engineer is trying to report to Manager.
  const invalidEngineer = new Engineer(
    "Wrong Hierarchy",
    104,
    "11/10/1995",
    301,
  );

  organization.addEmployee(invalidEngineer);
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   5. EMPTY NAME
   ===================================================== */

console.log("========== TEST 5: EMPTY NAME ==========");

try {
  const employeeWithEmptyName = new Engineer("   ", 105, "10/10/1995", 201);

  organization.addEmployee(employeeWithEmptyName);
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   6. INVALID DATE FORMAT
   ===================================================== */

console.log("========== TEST 6: INVALID DATE FORMAT ==========");

try {
  const invalidDateEmployee = new Engineer(
    "Invalid Date",
    106,
    "1995-10-10",
    201,
  );

  organization.addEmployee(invalidDateEmployee);
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   7. INVALID DATE
   ===================================================== */

console.log("========== TEST 7: INVALID DATE VALUE ==========");

try {
  const invalidDateEmployee = new Engineer(
    "Invalid Date",
    107,
    "02/30/1995",
    201,
  );

  organization.addEmployee(invalidDateEmployee);
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   8. UPDATE NON-EXISTENT EMPLOYEE
   ===================================================== */

console.log("========== TEST 8: UPDATE NON-EXISTENT EMPLOYEE ==========");

try {
  organization.updateEmployee(999, "Unknown Employee", "01/01/1990");
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   9. UPDATE WITH EMPTY NAME
   ===================================================== */

console.log("========== TEST 9: UPDATE WITH EMPTY NAME ==========");

try {
  organization.updateEmployee(101, "   ", "06/15/1998");
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   10. UPDATE WITH INVALID DATE
   ===================================================== */

console.log("========== TEST 10: UPDATE WITH INVALID DATE ==========");

try {
  organization.updateEmployee(101, "Rahul Sharma", "2020-10-10");
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   11. DELETE NON-EXISTENT EMPLOYEE
   ===================================================== */

console.log("========== TEST 11: DELETE NON-EXISTENT EMPLOYEE ==========");

try {
  organization.removeEmployee(999);
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   12. DELETE EMPLOYEE WITH REPORTEES
   ===================================================== */

console.log("========== TEST 12: DELETE EMPLOYEE WITH REPORTEES ==========");

try {
  // Manager 301 has Lead 201 reporting to them.
  organization.removeEmployee(301);
} catch (error) {
  console.log((error as Error).message);
}

console.log();

/* =====================================================
   13. SUCCESSFUL UPDATE
   ===================================================== */

console.log("========== TEST 13: SUCCESSFUL UPDATE ==========");

organization.updateEmployee(101, "Rahul Sharma", "06/15/1998");

console.log(organization.getEmployee(101));

console.log();

/* =====================================================
   14. SUCCESSFUL DELETE
   ===================================================== */

console.log("========== TEST 14: SUCCESSFUL DELETE ==========");

organization.removeEmployee(102);

console.log("Employee 102 deleted successfully.");

console.log();

/* =====================================================
   15. GET SINGLE EMPLOYEE
   ===================================================== */

console.log("========== GET SINGLE EMPLOYEE ==========");

console.log(organization.getEmployee(101));

console.log();

/* =====================================================
   16. GET ALL EMPLOYEES
   ===================================================== */

console.log("========== GET ALL EMPLOYEES ==========");

const allEmployees = organization.getAllEmployees();

allEmployees.forEach((employee) => {
  console.log(employee);
});
