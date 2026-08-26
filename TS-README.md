## Project Setup and Installation Steps

1. Create the TypeScript files for the project.
2. Compile the `main.ts` file using the following command:

`npx tsc main.ts`

3. This will generate the corresponding JavaScript file, `main.js`.
4. Run the generated JavaScript file using:

`node main.js`

5. The program will now execute and display the output in the terminal.

## Execution Commands

```bash
npx tsc main.ts
node main.js
```

## Project Structure Explanation

The project is divided into separate files based on the responsibilities of each class.

- `main.ts` – Entry point of the application. It creates the organization and employees and tests the CRUD operations.
- `organization.ts` – Contains the `Organization` class and handles adding, retrieving, updating, and deleting employees.
- `Employee.ts` – Contains the base `Employee` class.
- `Ceo.ts` – Contains the `CEO` class.
- `Director.ts` – Contains the `Director` class.
- `Manager.ts` – Contains the `Manager` class.
- `Lead.ts` – Contains the `Lead` class.
- `Engineer.ts` – Contains the `Engineer` class.

The `Organization` class maintains all employees using a `Map`, where the employee ID is used as the key.

## Brief Explanation of the Design Approach and Assumptions

The application uses an object-oriented approach where different employee roles are represented using separate classes.

The `Organization` class is responsible for managing employees and maintaining the organization's rules. A `Map` is used to store employees because employee IDs need to be unique and it also makes finding an employee by ID simple.

The application supports all basic CRUD operations:

- **Create** – Add a new employee.
- **Read** – Retrieve one employee or all employees.
- **Update** – Update an existing employee.
- **Delete** – Remove an employee.

The application also validates important rules such as:

- Employee IDs must be unique.
- Only one CEO can exist.
- Employees must have valid reporting relationships.
- An employee cannot report to a non-existent employee.
- Required fields cannot be empty.
- Dates must follow the `MM/DD/YYYY` format.
- An employee with reportees cannot be deleted.

The reporting hierarchy is assumed to be:

```bash
CEO
 ↓
Director
 ↓
Manager
 ↓
Lead
 ↓
Engineer
```

Each employee, except the CEO, must report to the appropriate level above them in this hierarchy.
