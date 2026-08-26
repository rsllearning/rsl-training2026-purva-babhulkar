export abstract class Employee {
  constructor(
    public name: string,
    public id: number,
    public dateOfBirth: string,
    public designation: string,
    public reportsTo?: number,
    public reportees: number[] = [],
  ) {}

  abstract getDetails(): void;
}
