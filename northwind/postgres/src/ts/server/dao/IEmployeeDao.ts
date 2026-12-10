import { Employee, EmployeeInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IEmployeeDao {
	createEmployee(employeeInput: EmployeeInput): Promise<Employee | null>;
	deleteEmployeeByEmployeeId(employeeId: number): Promise<number>;
	readEmployeeByEmployeeId(employeeId: number): Promise<Employee | null>;
	readEmployeeByEmployeeIdPageAfter(employeeId: number, limit: number): Promise<Employee[]>;
	readEmployeeByEmployeeIdPageFrom(employeeId: number, limit: number): Promise<Employee[]>;
	readEmployeeByPage(start: number, limit: number, order: SortOrder[]): Promise<Employee[]>;
	readEmployeeCount(): Promise<number>;
	updateEmployee(employeeInput: EmployeeInput): Promise<Employee | null>;
}
