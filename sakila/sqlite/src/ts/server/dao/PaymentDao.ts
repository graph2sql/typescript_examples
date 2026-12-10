import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { CustomerRefInput, Payment, PaymentInput, RentalRefInput, SortOrder, StaffRefInput } from '../../model/GraphQLModel.js';

import CustomerEntity from '../entities/CustomerEntity.js';
import PaymentEntity from '../entities/PaymentEntity.js';
import RentalEntity from '../entities/RentalEntity.js';
import StaffEntity from '../entities/StaffEntity.js';

import PaymentMapping from '../mappings/PaymentMapping.js';

import { IAppContext } from '../AppContext.js';
import IPaymentDao from './IPaymentDao.js';

export default class PaymentDao implements IPaymentDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createPayment(paymentInput: PaymentInput): Promise<Payment | null> {
		const repository = this.manager.getRepository(PaymentEntity);
		const paymentEntity: PaymentEntity = this.createPaymentEntity(paymentInput);
		const entity: PaymentEntity = await repository.save(paymentEntity);
		const findEntity: PaymentEntity | null = await this.findOnePaymentEntityByPaymentId(entity.paymentId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyPaymentEntity(findEntity);
	}

	public async deletePaymentByCustomerId(customerId: CustomerRefInput): Promise<number> {
		const repository = this.manager.getRepository(PaymentEntity);
		const result: DeleteResult = await repository.delete({
			customerId: Equal(customerId.customerId)
		});

		return result.affected ?? 0;
	}

	public async deletePaymentByPaymentId(paymentId: number): Promise<number> {
		const repository = this.manager.getRepository(PaymentEntity);
		const result: DeleteResult = await repository.delete({
			paymentId: Equal(paymentId)
		});

		return result.affected ?? 0;
	}

	public async deletePaymentByRentalId(rentalId: RentalRefInput): Promise<number> {
		const repository = this.manager.getRepository(PaymentEntity);
		const result: DeleteResult = await repository.delete({
			rentalId: Equal(rentalId.rentalId)
		});

		return result.affected ?? 0;
	}

	public async deletePaymentByStaffId(staffId: StaffRefInput): Promise<number> {
		const repository = this.manager.getRepository(PaymentEntity);
		const result: DeleteResult = await repository.delete({
			staffId: Equal(staffId.staffId)
		});

		return result.affected ?? 0;
	}

	public async readPaymentByCustomerIdPageAfter(customerId: CustomerRefInput, limit: number): Promise<Payment[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PaymentEntity[] = await this.findManyPaymentEntityByCustomerId(customerId, limit, false);

		return entities.map(entity => this.copyPaymentEntity(entity));
	}

	public async readPaymentByCustomerIdPageFrom(customerId: CustomerRefInput, limit: number): Promise<Payment[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PaymentEntity[] = await this.findManyPaymentEntityByCustomerId(customerId, limit, true);

		return entities.map(entity => this.copyPaymentEntity(entity));
	}

	public async readPaymentByPage(start: number, limit: number, order: SortOrder[]): Promise<Payment[]> {
		const repository = this.manager.getRepository(PaymentEntity);
		let findOptions: FindManyOptions<PaymentEntity> = {
			skip: start,
			take: limit
		};

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		if (order.length > 0) {
			findOptions.order = {};
			order.forEach((sortOrder: SortOrder) => {
				const key = sortOrder.columnName;
				const direction = sortOrder.ascending ? "ASC" : "DESC";

				switch (key) {
					default:
						throw new Error("Invalid sort key: " + key);
					case "amount":
						findOptions.order!.amount = direction;
						break
					case "customerId":
						findOptions!.order!.customerId = { customerId: direction };
						break;
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
					case "paymentDate":
						findOptions.order!.paymentDate = direction;
						break
					case "paymentId":
						findOptions.order!.paymentId = direction;
						break
					case "rentalId":
						findOptions!.order!.rentalId = { rentalId: direction };
						break;
					case "staffId":
						findOptions!.order!.staffId = { staffId: direction };
						break;
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyPaymentEntity(entity));
	}

	public async readPaymentByPaymentId(paymentId: number): Promise<Payment | null> {
		const entity: PaymentEntity | null = await this.findOnePaymentEntityByPaymentId(paymentId, false);

		if (entity == null) {
			return null;
		}

		return this.copyPaymentEntity(entity);
	}

	public async readPaymentByPaymentIdPageAfter(paymentId: number, limit: number): Promise<Payment[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PaymentEntity[] = await this.findManyPaymentEntityByPaymentId(paymentId, limit, false);

		return entities.map(entity => this.copyPaymentEntity(entity));
	}

	public async readPaymentByPaymentIdPageFrom(paymentId: number, limit: number): Promise<Payment[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PaymentEntity[] = await this.findManyPaymentEntityByPaymentId(paymentId, limit, true);

		return entities.map(entity => this.copyPaymentEntity(entity));
	}

	public async readPaymentByRentalIdPageAfter(rentalId: RentalRefInput, limit: number): Promise<Payment[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PaymentEntity[] = await this.findManyPaymentEntityByRentalId(rentalId, limit, false);

		return entities.map(entity => this.copyPaymentEntity(entity));
	}

	public async readPaymentByRentalIdPageFrom(rentalId: RentalRefInput, limit: number): Promise<Payment[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PaymentEntity[] = await this.findManyPaymentEntityByRentalId(rentalId, limit, true);

		return entities.map(entity => this.copyPaymentEntity(entity));
	}

	public async readPaymentByStaffIdPageAfter(staffId: StaffRefInput, limit: number): Promise<Payment[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PaymentEntity[] = await this.findManyPaymentEntityByStaffId(staffId, limit, false);

		return entities.map(entity => this.copyPaymentEntity(entity));
	}

	public async readPaymentByStaffIdPageFrom(staffId: StaffRefInput, limit: number): Promise<Payment[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PaymentEntity[] = await this.findManyPaymentEntityByStaffId(staffId, limit, true);

		return entities.map(entity => this.copyPaymentEntity(entity));
	}

	public async readPaymentCount(): Promise<number> {
		const repository = this.manager.getRepository(PaymentEntity);

		return await repository.count();
	}

	public async updatePayment(paymentInput: PaymentInput): Promise<Payment | null> {
		const repository = this.manager.getRepository(PaymentEntity);
		const findEntity: PaymentEntity | null = await this.findOnePaymentEntityByPaymentId(paymentInput.paymentId!, true);

		if (findEntity == null) {
			return null;
		}

		const updatePaymentEntity: PaymentEntity = this.updatePaymentEntity(paymentInput, findEntity);
		const entity: PaymentEntity = await repository.save(updatePaymentEntity);
		const result: PaymentEntity | null = await this.findOnePaymentEntityByPaymentId(entity.paymentId, false);

		if (result == null) {
			return null;
		}

		return this.copyPaymentEntity(result);
	}

	protected copyPaymentEntity(paymentEntity: PaymentEntity): Payment {
		const payment: Payment = PaymentMapping.fromEntity(paymentEntity);

		return payment;
	}

	protected createPaymentEntity(paymentInput: PaymentInput): PaymentEntity {
		const paymentEntity: PaymentEntity = new PaymentEntity();

		return this.updatePaymentEntity(paymentInput, paymentEntity);
	}

	protected async findManyPaymentEntityByCustomerId(customerId: CustomerRefInput, limit: number, from: boolean): Promise<PaymentEntity[]> {
		const repository = this.manager.getRepository(PaymentEntity);
		let findOptions: FindManyOptions<PaymentEntity> = {
			take: limit,
			order: {
				customerId: { customerId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				customerId: MoreThanOrEqual(customerId.customerId)
			}
		}
		else {
			findOptions.where = {
				customerId: MoreThan(customerId.customerId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyPaymentEntityByPaymentId(paymentId: number, limit: number, from: boolean): Promise<PaymentEntity[]> {
		const repository = this.manager.getRepository(PaymentEntity);
		let findOptions: FindManyOptions<PaymentEntity> = {
			take: limit,
			order: {
				paymentId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				paymentId: MoreThanOrEqual(paymentId)
			}
		}
		else {
			findOptions.where = {
				paymentId: MoreThan(paymentId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyPaymentEntityByRentalId(rentalId: RentalRefInput, limit: number, from: boolean): Promise<PaymentEntity[]> {
		const repository = this.manager.getRepository(PaymentEntity);
		let findOptions: FindManyOptions<PaymentEntity> = {
			take: limit,
			order: {
				rentalId: { rentalId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				rentalId: MoreThanOrEqual(rentalId.rentalId)
			}
		}
		else {
			findOptions.where = {
				rentalId: MoreThan(rentalId.rentalId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyPaymentEntityByStaffId(staffId: StaffRefInput, limit: number, from: boolean): Promise<PaymentEntity[]> {
		const repository = this.manager.getRepository(PaymentEntity);
		let findOptions: FindManyOptions<PaymentEntity> = {
			take: limit,
			order: {
				staffId: { staffId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				staffId: MoreThanOrEqual(staffId.staffId)
			}
		}
		else {
			findOptions.where = {
				staffId: MoreThan(staffId.staffId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOnePaymentEntityByPaymentId(paymentId: number, includeCascade: boolean): Promise<PaymentEntity | null> {
		const repository = this.manager.getRepository(PaymentEntity);
		let findOptions: FindOneOptions<PaymentEntity> = {
			order: {
				paymentId: "ASC"
			}
		};

		findOptions.where = {
			paymentId: Equal(paymentId)
		}

		return await repository.findOne(findOptions);
	}

	protected getPaymentRelations(): FindOptionsRelations<PaymentEntity> {
		return {
		}
	}

	protected updatePaymentEntity(paymentInput: PaymentInput, paymentEntity: PaymentEntity): PaymentEntity {
		return PaymentMapping.updateEntity(paymentInput, paymentEntity);
	}

}
