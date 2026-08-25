class Organization {
  private employees: Map<number, Employee> = new Map();

  // CREATE
  addEmployee(employee: Employee): void {
    if (this.employees.has(employee.id)) {
      throw new Error(`Employee with ID ${employee.id} already exists`);
    }

    if (!employee.name.trim()) {
      throw new Error("Name is required");
    }

    if (!this.isValidDate(employee.dateOfBirth)) {
      throw new Error("Invalid date format");
    }

    // CEO
    if (employee instanceof CEO) {
      if (this.getCEO()) {
        throw new Error("Only one CEO is allowed");
      }

      this.employees.set(employee.id, employee);
      return;
    }

    // Every non-CEO must have a manager
    if (employee.reportsTo === undefined) {
      throw new Error(`${employee.designation} must have a reportsTo`);
    }

    // Validate reporting relationship
    const manager = this.employees.get(employee.reportsTo);

    if (!manager) {
      throw new Error(`Manager with ID ${employee.reportsTo} does not exist`);
    }

    if (employee instanceof Engineer && !(manager instanceof Lead)) {
      throw new Error("Engineer must report to a Lead");
    }

    if (employee instanceof Lead && !(manager instanceof Manager)) {
      throw new Error("Lead must report to a Manager");
    }

    if (employee instanceof Manager && !(manager instanceof Director)) {
      throw new Error("Manager must report to a Director");
    }

    if (employee instanceof Director && !(manager instanceof CEO)) {
      throw new Error("Director must report to the CEO");
    }

    // Add employee
    this.employees.set(employee.id, employee);

    // Add employee to manager's reportees
    if ("reportees" in manager) {
      manager.reportees.push(employee.id);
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
  updateEmployee(id: number, name: string, dateOfBirth: string): void {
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

    employee.name = name;
    employee.dateOfBirth = dateOfBirth;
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

  // ADD / CHANGE REPORTING RELATIONSHIP
  addReportee(employeeId: number, managerId: number): void {
    const employee = this.employees.get(employeeId);
    const newManager = this.employees.get(managerId);

    if (!employee) {
      throw new Error("Employee not found");
    }

    if (!newManager) {
      throw new Error("Manager not found");
    }

    // validate hierarchy...

    // Remove from old manager
    if (employee.reportsTo !== undefined) {
      const oldManager = this.employees.get(employee.reportsTo);

      if (oldManager && "reportees" in oldManager) {
        oldManager.reportees = oldManager.reportees.filter(
          (id) => id !== employeeId,
        );
      }
    }

    // Update relationship
    employee.reportsTo = managerId;

    // Add to new manager
    if ("reportees" in newManager) {
      newManager.reportees.push(employeeId);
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
