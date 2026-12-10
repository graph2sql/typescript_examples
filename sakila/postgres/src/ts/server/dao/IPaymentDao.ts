import { CustomerRefInput, Payment, PaymentInput, RentalRefInput, SortOrder, StaffRefInput } from '../../model/GraphQLModel.js';

export default interface IPaymentDao {
	createPayment(paymentInput: PaymentInput): Promise<Payment | null>;
	deletePaymentByCustomerId(customerId: CustomerRefInput): Promise<number>;
	deletePaymentByPaymentId(paymentId: number): Promise<number>;
	deletePaymentByRentalId(rentalId: RentalRefInput): Promise<number>;
	deletePaymentByStaffId(staffId: StaffRefInput): Promise<number>;
	readPaymentByCustomerIdPageAfter(customerId: CustomerRefInput, limit: number): Promise<Payment[]>;
	readPaymentByCustomerIdPageFrom(customerId: CustomerRefInput, limit: number): Promise<Payment[]>;
	readPaymentByPage(start: number, limit: number, order: SortOrder[]): Promise<Payment[]>;
	readPaymentByPaymentId(paymentId: number): Promise<Payment | null>;
	readPaymentByPaymentIdPageAfter(paymentId: number, limit: number): Promise<Payment[]>;
	readPaymentByPaymentIdPageFrom(paymentId: number, limit: number): Promise<Payment[]>;
	readPaymentByRentalIdPageAfter(rentalId: RentalRefInput, limit: number): Promise<Payment[]>;
	readPaymentByRentalIdPageFrom(rentalId: RentalRefInput, limit: number): Promise<Payment[]>;
	readPaymentByStaffIdPageAfter(staffId: StaffRefInput, limit: number): Promise<Payment[]>;
	readPaymentByStaffIdPageFrom(staffId: StaffRefInput, limit: number): Promise<Payment[]>;
	readPaymentCount(): Promise<number>;
	updatePayment(paymentInput: PaymentInput): Promise<Payment | null>;
}
