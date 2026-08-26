import { CEO } from "./Ceo";
import { Manager } from "./Manager";
import { Engineer } from "./Engineer";
import { Employee } from "./Employees";
import { Lead } from "./Lead";
import { Director } from "./Director";

export class Organization {
  private employees: Map<number, Employee> = new Map();

  addEmployee(employee: Employee): void {
    // 1. ID must be unique
    if (this.employees.has(employee.id)) {
      throw new Error(`Employee with ID ${employee.id} already exists`);
    }

    // 2. Validate common fields
    if (!employee.name.trim()) {
      throw new Error("Employee name is required");
    }

    if (!this.isValidDate(employee.dateOfBirth)) {
      throw new Error("Date must be in MM/DD/YYYY format");
    }

    // 3. CEO-specific validation
    if (employee instanceof CEO) {
      if (employee.reportsTo !== undefined) {
        throw new Error("CEO cannot report to another employee");
      }

      if (this.getCEO()) {
        throw new Error("Organization can have only one CEO");
      }
    }

    // 4. Non-CEO must have a manager
    if (!(employee instanceof CEO)) {
      if (employee.reportsTo === undefined) {
        throw new Error("Non-CEO employee must report to someone");
      }

      const manager = this.employees.get(employee.reportsTo);

      if (!manager) {
        throw new Error(`Manager with ID ${employee.reportsTo} not found`);
      }

      // 5. Validate reporting hierarchy
      this.validateReportingRelationship(employee, manager);
    }

    // 6. Add employee
    this.employees.set(employee.id, employee);

    // 7. Add employee to manager's reportees
    if (employee.reportsTo !== undefined) {
      const manager = this.employees.get(employee.reportsTo);

      if (manager && "reportees" in manager) {
        manager.reportees.push(employee.id);
      }
    }
  }

  // READ - single employee
  getEmployee(id: number): Employee | undefined {
    return this.employees.get(id);
  }

  // READ - all employees
  getAllEmployees(): Employee[] {
    return Array.from(this.employees.values());
  }

  // UPDATE
  updateEmployee(
    id: number,
    name: string,
    dateOfBirth: string,
    reportsTo?: number,
  ): void {
    const employee = this.employees.get(id);

    if (!employee) {
      throw new Error(`Employee with ID ${id} not found`);
    }

    if (!name.trim()) {
      throw new Error("Employee name is required");
    }

    if (!this.isValidDate(dateOfBirth)) {
      throw new Error("Date must be in MM/DD/YYYY format");
    }

    // CEO cannot change reporting relationship
    if (employee instanceof CEO) {
      if (reportsTo !== undefined) {
        throw new Error("CEO cannot report to another employee");
      }
    }

    // Validate new reporting relationship
    if (reportsTo !== undefined) {
      const newManager = this.employees.get(reportsTo);

      if (!newManager) {
        throw new Error(`Employee with ID ${reportsTo} not found`);
      }

      this.validateReportingRelationship(employee, newManager);
    }

    // Remove from old manager
    if (employee.reportsTo !== undefined) {
      const oldManager = this.employees.get(employee.reportsTo);

      if (oldManager && "reportees" in oldManager) {
        oldManager.reportees = oldManager.reportees.filter(
          (employeeId) => employeeId !== id,
        );
      }
    }

    // Update employee
    employee.name = name;
    employee.dateOfBirth = dateOfBirth;
    employee.reportsTo = reportsTo;

    // Add to new manager
    if (reportsTo !== undefined) {
      const newManager = this.employees.get(reportsTo);

      if (newManager && "reportees" in newManager) {
        newManager.reportees.push(id);
      }
    }
  }

  // DELETE
  removeEmployee(id: number): void {
    const employee = this.employees.get(id);

    if (!employee) {
      throw new Error(`Employee with ID ${id} not found`);
    }

    // Cannot delete someone who has reportees
    if ("reportees" in employee && employee.reportees.length > 0) {
      throw new Error(
        `Cannot delete ${employee.name} because they have reportees`,
      );
    }

    // Remove from current manager's reportees
    if (employee.reportsTo !== undefined) {
      const manager = this.employees.get(employee.reportsTo);

      if (manager && "reportees" in manager) {
        manager.reportees = manager.reportees.filter(
          (id) => id !== employee.id,
        );
      }
    }

    this.employees.delete(id);
  }

  private validateReportingRelationship(
    employee: Employee,
    manager: Employee,
  ): void {
    // CEO cannot report to anyone
    if (employee instanceof CEO) {
      throw new Error("CEO cannot report to another employee");
    }

    // Director must report to CEO
    if (employee instanceof Director && !(manager instanceof CEO)) {
      throw new Error("Director must report to the CEO");
    }

    // Manager must report to Director
    if (employee instanceof Manager && !(manager instanceof Director)) {
      throw new Error("Manager must report to a Director");
    }

    // Lead must report to Manager
    if (employee instanceof Lead && !(manager instanceof Manager)) {
      throw new Error("Lead must report to a Manager");
    }

    // Engineer must report to Lead
    if (employee instanceof Engineer && !(manager instanceof Lead)) {
      throw new Error("Engineer must report to a Lead");
    }
  }

  // Find CEO
  private getCEO(): CEO | undefined {
    return Array.from(this.employees.values()).find(
      (employee) => employee instanceof CEO,
    ) as CEO | undefined;
  }

  // Validate MM/DD/YYYY
  private isValidDate(date: string): boolean {
    const regex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/;

    if (!regex.test(date)) {
      return false;
    }

    const [month, day, year] = date.split("/").map(Number);
    const parsedDate = new Date(year, month - 1, day);

    return (
      parsedDate.getFullYear() === year &&
      parsedDate.getMonth() === month - 1 &&
      parsedDate.getDate() === day
    );
  }
}
