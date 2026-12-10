import * as crypto from 'crypto';

import { Actor, ActorFilmActorInput, ActorInfoInput, ActorInput, ActorRefInput, Address, AddressCustomerInput, AddressInput, AddressRefInput, AddressStaffInput, AddressStoreInput, Category, CategoryFilmCategoryInput, CategoryInput, CategoryRefInput, City, CityAddressInput, CityInput, CityRefInput, Country, CountryCityInput, CountryInput, CountryRefInput, Customer, CustomerInput, CustomerListInput, CustomerPaymentInput, CustomerRefInput, CustomerRentalInput, Film, FilmActor, FilmActorInput, FilmCategory, FilmCategoryInput, FilmFilmActorInput, FilmFilmCategoryInput, FilmInput, FilmInventoryInput, FilmListInput, FilmRefInput, FilmText, FilmTextInput, Inventory, InventoryInput, InventoryRefInput, InventoryRentalInput, Language, LanguageFilmInput, LanguageInput, LanguageRefInput, NicerButSlowerFilmListInput, Payment, PaymentInput, Rental, RentalInput, RentalPaymentInput, RentalRefInput, SalesByFilmCategoryInput, SalesByStoreInput, SortOrder, Staff, StaffInput, StaffListInput, StaffPaymentInput, StaffRefInput, StaffRentalInput, Store, StoreCustomerInput, StoreInput, StoreInventoryInput, StoreRefInput, StoreStaffInput } from '../model/GraphQLModel.js';

export function randomBoolean(): boolean {
	return Math.random() >= 0.5;
}

function randomDate(): Date {
	const now = Date.now();
	const oneDayMS = 24 * 60 * 60 * 1000;
	const randomTime = Math.floor(randomNumber(now - (oneDayMS * 365), now));

	return new Date(randomTime);
}

export function randomDecimal(precision: number, scale: number): number {
	const max = Math.pow(10, precision - scale) - 1;

	return Number(randomNumber(1, max).toFixed(scale));
}

export function randomFixed(precision: number, scale: number): number {
	const safePrecision = precision > 15 ? 15 : precision;
	const safeScale = Math.max(0, Math.min(scale, safePrecision - 1));
	const min = 10 ** -safeScale;
	const max = 10 ** (safePrecision - safeScale);

	return Number(randomNumber(min, max).toFixed(safeScale));
}

export function randomFloat(): number {
	return randomNumber(1, 10000);
}

export function randomInteger(): number {
	return Math.floor(randomNumber(1, 1000));
}

export function randomTiny(): number {
	return Math.floor(randomNumber(1, 127));
}

function randomNumber(min: number, max: number): number {
	return Math.random() * (max - min) + min;
}

export function randomFixedString(length: number): string {
	const chars: string[] = [...new Array(26)].map((x, index) => String.fromCharCode(97 + index));
	let result = "";

	[...Array(length)].forEach(x => {
		result += chars[(Math.floor(Math.random() * chars.length))];
	})
	return result;
}

export function randomString(): string {
	return randomFixedString(10);
}

function randomUUID(): string {
	return crypto.randomUUID();
}

export function copyActorInput(actor: Actor): ActorInput {
	const actorInput: ActorInput = {
		actorId: actor.actorId,
		firstName: actor.firstName,
		lastName: actor.lastName,
		lastUpdate: actor.lastUpdate,
		filmActor: actor.filmActor.map(filmActor => {
			return {
				lastUpdate: filmActor.lastUpdate,
				filmId: {
					filmId: filmActor.filmId.filmId
				}
			}
		})
	};

	return actorInput;
}

export function copyAddressInput(address: Address): AddressInput {
	const addressInput: AddressInput = {
		addressId: address.addressId,
		address: address.address,
		address2: address.address2,
		district: address.district,
		postalCode: address.postalCode,
		phone: address.phone,
		lastUpdate: address.lastUpdate,
		cityId: {
			cityId: address.cityId.cityId
		},
		customer: address.customer.map(customer => {
			return {
				customerId: customer.customerId,
				firstName: customer.firstName,
				lastName: customer.lastName,
				email: customer.email,
				active: customer.active,
				createDate: customer.createDate,
				lastUpdate: customer.lastUpdate,
				storeId: {
					storeId: customer.storeId.storeId
				},
				payment: customer.payment.map(payment => {
					return {
						paymentId: payment.paymentId,
						amount: payment.amount,
						paymentDate: payment.paymentDate,
						lastUpdate: payment.lastUpdate,
						rentalId: {
							rentalId: payment.rentalId!.rentalId
						},
						staffId: {
							staffId: payment.staffId.staffId
						}
					}
				}),
				rental: customer.rental.map(rental => {
					return {
						rentalId: rental.rentalId,
						rentalDate: rental.rentalDate,
						returnDate: rental.returnDate,
						lastUpdate: rental.lastUpdate,
						payment: rental.payment!.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								customerId: {
									customerId: payment.customerId.customerId
								},
								staffId: {
									staffId: payment.staffId.staffId
								}
							}
						}),
						inventoryId: {
							inventoryId: rental.inventoryId.inventoryId
						},
						staffId: {
							staffId: rental.staffId.staffId
						}
					}
				})
			}
		}),
		staff: address.staff.map(staff => {
			return {
				staffId: staff.staffId,
				firstName: staff.firstName,
				lastName: staff.lastName,
				picture: staff.picture,
				email: staff.email,
				active: staff.active,
				username: staff.username,
				password: staff.password,
				lastUpdate: staff.lastUpdate,
				payment: staff.payment.map(payment => {
					return {
						paymentId: payment.paymentId,
						amount: payment.amount,
						paymentDate: payment.paymentDate,
						lastUpdate: payment.lastUpdate,
						customerId: {
							customerId: payment.customerId.customerId
						},
						rentalId: {
							rentalId: payment.rentalId!.rentalId
						}
					}
				}),
				rental: staff.rental.map(rental => {
					return {
						rentalId: rental.rentalId,
						rentalDate: rental.rentalDate,
						returnDate: rental.returnDate,
						lastUpdate: rental.lastUpdate,
						payment: rental.payment!.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								customerId: {
									customerId: payment.customerId.customerId
								},
								staffId: {
									staffId: payment.staffId.staffId
								}
							}
						}),
						customerId: {
							customerId: rental.customerId.customerId
						},
						inventoryId: {
							inventoryId: rental.inventoryId.inventoryId
						}
					}
				}),
				storeId: {
					storeId: staff.storeId.storeId
				}
			}
		}),
		store: address.store.map(store => {
			return {
				storeId: store.storeId,
				lastUpdate: store.lastUpdate,
				customer: store.customer.map(customer => {
					return {
						customerId: customer.customerId,
						firstName: customer.firstName,
						lastName: customer.lastName,
						email: customer.email,
						active: customer.active,
						createDate: customer.createDate,
						lastUpdate: customer.lastUpdate,
						addressId: {
							addressId: customer.addressId.addressId
						},
						payment: customer.payment.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								rentalId: {
									rentalId: payment.rentalId!.rentalId
								},
								staffId: {
									staffId: payment.staffId.staffId
								}
							}
						}),
						rental: customer.rental.map(rental => {
							return {
								rentalId: rental.rentalId,
								rentalDate: rental.rentalDate,
								returnDate: rental.returnDate,
								lastUpdate: rental.lastUpdate,
								payment: rental.payment!.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										customerId: {
											customerId: payment.customerId.customerId
										},
										staffId: {
											staffId: payment.staffId.staffId
										}
									}
								}),
								inventoryId: {
									inventoryId: rental.inventoryId.inventoryId
								},
								staffId: {
									staffId: rental.staffId.staffId
								}
							}
						})
					}
				}),
				inventory: store.inventory.map(inventory => {
					return {
						inventoryId: inventory.inventoryId,
						lastUpdate: inventory.lastUpdate,
						filmId: {
							filmId: inventory.filmId.filmId
						},
						rental: inventory.rental.map(rental => {
							return {
								rentalId: rental.rentalId,
								rentalDate: rental.rentalDate,
								returnDate: rental.returnDate,
								lastUpdate: rental.lastUpdate,
								payment: rental.payment!.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										customerId: {
											customerId: payment.customerId.customerId
										},
										staffId: {
											staffId: payment.staffId.staffId
										}
									}
								}),
								customerId: {
									customerId: rental.customerId.customerId
								},
								staffId: {
									staffId: rental.staffId.staffId
								}
							}
						})
					}
				}),
				staff: store.staff.map(staff => {
					return {
						staffId: staff.staffId,
						firstName: staff.firstName,
						lastName: staff.lastName,
						picture: staff.picture,
						email: staff.email,
						active: staff.active,
						username: staff.username,
						password: staff.password,
						lastUpdate: staff.lastUpdate,
						payment: staff.payment.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								customerId: {
									customerId: payment.customerId.customerId
								},
								rentalId: {
									rentalId: payment.rentalId!.rentalId
								}
							}
						}),
						rental: staff.rental.map(rental => {
							return {
								rentalId: rental.rentalId,
								rentalDate: rental.rentalDate,
								returnDate: rental.returnDate,
								lastUpdate: rental.lastUpdate,
								payment: rental.payment!.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										customerId: {
											customerId: payment.customerId.customerId
										},
										staffId: {
											staffId: payment.staffId.staffId
										}
									}
								}),
								customerId: {
									customerId: rental.customerId.customerId
								},
								inventoryId: {
									inventoryId: rental.inventoryId.inventoryId
								}
							}
						}),
						addressId: {
							addressId: staff.addressId.addressId
						}
					}
				}),
				managerStaffId: undefined
			}
		})
	};

	return addressInput;
}

export function copyCategoryInput(category: Category): CategoryInput {
	const categoryInput: CategoryInput = {
		categoryId: category.categoryId,
		name: category.name,
		lastUpdate: category.lastUpdate,
		filmCategory: category.filmCategory.map(filmCategory => {
			return {
				lastUpdate: filmCategory.lastUpdate,
				filmId: {
					filmId: filmCategory.filmId.filmId
				}
			}
		})
	};

	return categoryInput;
}

export function copyCityInput(city: City): CityInput {
	const cityInput: CityInput = {
		cityId: city.cityId,
		city: city.city,
		lastUpdate: city.lastUpdate,
		address: city.address.map(address => {
			return {
				addressId: address.addressId,
				address: address.address,
				address2: address.address2,
				district: address.district,
				postalCode: address.postalCode,
				phone: address.phone,
				lastUpdate: address.lastUpdate,
				customer: address.customer.map(customer => {
					return {
						customerId: customer.customerId,
						firstName: customer.firstName,
						lastName: customer.lastName,
						email: customer.email,
						active: customer.active,
						createDate: customer.createDate,
						lastUpdate: customer.lastUpdate,
						storeId: {
							storeId: customer.storeId.storeId
						},
						payment: customer.payment.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								rentalId: {
									rentalId: payment.rentalId!.rentalId
								},
								staffId: {
									staffId: payment.staffId.staffId
								}
							}
						}),
						rental: customer.rental.map(rental => {
							return {
								rentalId: rental.rentalId,
								rentalDate: rental.rentalDate,
								returnDate: rental.returnDate,
								lastUpdate: rental.lastUpdate,
								payment: rental.payment!.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										customerId: {
											customerId: payment.customerId.customerId
										},
										staffId: {
											staffId: payment.staffId.staffId
										}
									}
								}),
								inventoryId: {
									inventoryId: rental.inventoryId.inventoryId
								},
								staffId: {
									staffId: rental.staffId.staffId
								}
							}
						})
					}
				}),
				staff: address.staff.map(staff => {
					return {
						staffId: staff.staffId,
						firstName: staff.firstName,
						lastName: staff.lastName,
						picture: staff.picture,
						email: staff.email,
						active: staff.active,
						username: staff.username,
						password: staff.password,
						lastUpdate: staff.lastUpdate,
						payment: staff.payment.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								customerId: {
									customerId: payment.customerId.customerId
								},
								rentalId: {
									rentalId: payment.rentalId!.rentalId
								}
							}
						}),
						rental: staff.rental.map(rental => {
							return {
								rentalId: rental.rentalId,
								rentalDate: rental.rentalDate,
								returnDate: rental.returnDate,
								lastUpdate: rental.lastUpdate,
								payment: rental.payment!.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										customerId: {
											customerId: payment.customerId.customerId
										},
										staffId: {
											staffId: payment.staffId.staffId
										}
									}
								}),
								customerId: {
									customerId: rental.customerId.customerId
								},
								inventoryId: {
									inventoryId: rental.inventoryId.inventoryId
								}
							}
						}),
						storeId: {
							storeId: staff.storeId.storeId
						}
					}
				}),
				store: address.store.map(store => {
					return {
						storeId: store.storeId,
						lastUpdate: store.lastUpdate,
						customer: store.customer.map(customer => {
							return {
								customerId: customer.customerId,
								firstName: customer.firstName,
								lastName: customer.lastName,
								email: customer.email,
								active: customer.active,
								createDate: customer.createDate,
								lastUpdate: customer.lastUpdate,
								addressId: {
									addressId: customer.addressId.addressId
								},
								payment: customer.payment.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										rentalId: {
											rentalId: payment.rentalId!.rentalId
										},
										staffId: {
											staffId: payment.staffId.staffId
										}
									}
								}),
								rental: customer.rental.map(rental => {
									return {
										rentalId: rental.rentalId,
										rentalDate: rental.rentalDate,
										returnDate: rental.returnDate,
										lastUpdate: rental.lastUpdate,
										payment: rental.payment!.map(payment => {
											return {
												paymentId: payment.paymentId,
												amount: payment.amount,
												paymentDate: payment.paymentDate,
												lastUpdate: payment.lastUpdate,
												customerId: {
													customerId: payment.customerId.customerId
												},
												staffId: {
													staffId: payment.staffId.staffId
												}
											}
										}),
										inventoryId: {
											inventoryId: rental.inventoryId.inventoryId
										},
										staffId: {
											staffId: rental.staffId.staffId
										}
									}
								})
							}
						}),
						inventory: store.inventory.map(inventory => {
							return {
								inventoryId: inventory.inventoryId,
								lastUpdate: inventory.lastUpdate,
								filmId: {
									filmId: inventory.filmId.filmId
								},
								rental: inventory.rental.map(rental => {
									return {
										rentalId: rental.rentalId,
										rentalDate: rental.rentalDate,
										returnDate: rental.returnDate,
										lastUpdate: rental.lastUpdate,
										payment: rental.payment!.map(payment => {
											return {
												paymentId: payment.paymentId,
												amount: payment.amount,
												paymentDate: payment.paymentDate,
												lastUpdate: payment.lastUpdate,
												customerId: {
													customerId: payment.customerId.customerId
												},
												staffId: {
													staffId: payment.staffId.staffId
												}
											}
										}),
										customerId: {
											customerId: rental.customerId.customerId
										},
										staffId: {
											staffId: rental.staffId.staffId
										}
									}
								})
							}
						}),
						staff: store.staff.map(staff => {
							return {
								staffId: staff.staffId,
								firstName: staff.firstName,
								lastName: staff.lastName,
								picture: staff.picture,
								email: staff.email,
								active: staff.active,
								username: staff.username,
								password: staff.password,
								lastUpdate: staff.lastUpdate,
								payment: staff.payment.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										customerId: {
											customerId: payment.customerId.customerId
										},
										rentalId: {
											rentalId: payment.rentalId!.rentalId
										}
									}
								}),
								rental: staff.rental.map(rental => {
									return {
										rentalId: rental.rentalId,
										rentalDate: rental.rentalDate,
										returnDate: rental.returnDate,
										lastUpdate: rental.lastUpdate,
										payment: rental.payment!.map(payment => {
											return {
												paymentId: payment.paymentId,
												amount: payment.amount,
												paymentDate: payment.paymentDate,
												lastUpdate: payment.lastUpdate,
												customerId: {
													customerId: payment.customerId.customerId
												},
												staffId: {
													staffId: payment.staffId.staffId
												}
											}
										}),
										customerId: {
											customerId: rental.customerId.customerId
										},
										inventoryId: {
											inventoryId: rental.inventoryId.inventoryId
										}
									}
								}),
								addressId: {
									addressId: staff.addressId.addressId
								}
							}
						}),
						managerStaffId: undefined
					}
				})
			}
		}),
		countryId: {
			countryId: city.countryId.countryId
		}
	};

	return cityInput;
}

export function copyCountryInput(country: Country): CountryInput {
	const countryInput: CountryInput = {
		countryId: country.countryId,
		country: country.country,
		lastUpdate: country.lastUpdate,
		city: country.city.map(city => {
			return {
				cityId: city.cityId,
				city: city.city,
				lastUpdate: city.lastUpdate,
				address: city.address.map(address => {
					return {
						addressId: address.addressId,
						address: address.address,
						address2: address.address2,
						district: address.district,
						postalCode: address.postalCode,
						phone: address.phone,
						lastUpdate: address.lastUpdate,
						customer: address.customer.map(customer => {
							return {
								customerId: customer.customerId,
								firstName: customer.firstName,
								lastName: customer.lastName,
								email: customer.email,
								active: customer.active,
								createDate: customer.createDate,
								lastUpdate: customer.lastUpdate,
								storeId: {
									storeId: customer.storeId.storeId
								},
								payment: customer.payment.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										rentalId: {
											rentalId: payment.rentalId!.rentalId
										},
										staffId: {
											staffId: payment.staffId.staffId
										}
									}
								}),
								rental: customer.rental.map(rental => {
									return {
										rentalId: rental.rentalId,
										rentalDate: rental.rentalDate,
										returnDate: rental.returnDate,
										lastUpdate: rental.lastUpdate,
										payment: rental.payment!.map(payment => {
											return {
												paymentId: payment.paymentId,
												amount: payment.amount,
												paymentDate: payment.paymentDate,
												lastUpdate: payment.lastUpdate,
												customerId: {
													customerId: payment.customerId.customerId
												},
												staffId: {
													staffId: payment.staffId.staffId
												}
											}
										}),
										inventoryId: {
											inventoryId: rental.inventoryId.inventoryId
										},
										staffId: {
											staffId: rental.staffId.staffId
										}
									}
								})
							}
						}),
						staff: address.staff.map(staff => {
							return {
								staffId: staff.staffId,
								firstName: staff.firstName,
								lastName: staff.lastName,
								picture: staff.picture,
								email: staff.email,
								active: staff.active,
								username: staff.username,
								password: staff.password,
								lastUpdate: staff.lastUpdate,
								payment: staff.payment.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										customerId: {
											customerId: payment.customerId.customerId
										},
										rentalId: {
											rentalId: payment.rentalId!.rentalId
										}
									}
								}),
								rental: staff.rental.map(rental => {
									return {
										rentalId: rental.rentalId,
										rentalDate: rental.rentalDate,
										returnDate: rental.returnDate,
										lastUpdate: rental.lastUpdate,
										payment: rental.payment!.map(payment => {
											return {
												paymentId: payment.paymentId,
												amount: payment.amount,
												paymentDate: payment.paymentDate,
												lastUpdate: payment.lastUpdate,
												customerId: {
													customerId: payment.customerId.customerId
												},
												staffId: {
													staffId: payment.staffId.staffId
												}
											}
										}),
										customerId: {
											customerId: rental.customerId.customerId
										},
										inventoryId: {
											inventoryId: rental.inventoryId.inventoryId
										}
									}
								}),
								storeId: {
									storeId: staff.storeId.storeId
								}
							}
						}),
						store: address.store.map(store => {
							return {
								storeId: store.storeId,
								lastUpdate: store.lastUpdate,
								customer: store.customer.map(customer => {
									return {
										customerId: customer.customerId,
										firstName: customer.firstName,
										lastName: customer.lastName,
										email: customer.email,
										active: customer.active,
										createDate: customer.createDate,
										lastUpdate: customer.lastUpdate,
										addressId: {
											addressId: customer.addressId.addressId
										},
										payment: customer.payment.map(payment => {
											return {
												paymentId: payment.paymentId,
												amount: payment.amount,
												paymentDate: payment.paymentDate,
												lastUpdate: payment.lastUpdate,
												rentalId: {
													rentalId: payment.rentalId!.rentalId
												},
												staffId: {
													staffId: payment.staffId.staffId
												}
											}
										}),
										rental: customer.rental.map(rental => {
											return {
												rentalId: rental.rentalId,
												rentalDate: rental.rentalDate,
												returnDate: rental.returnDate,
												lastUpdate: rental.lastUpdate,
												payment: rental.payment!.map(payment => {
													return {
														paymentId: payment.paymentId,
														amount: payment.amount,
														paymentDate: payment.paymentDate,
														lastUpdate: payment.lastUpdate,
														customerId: {
															customerId: payment.customerId.customerId
														},
														staffId: {
															staffId: payment.staffId.staffId
														}
													}
												}),
												inventoryId: {
													inventoryId: rental.inventoryId.inventoryId
												},
												staffId: {
													staffId: rental.staffId.staffId
												}
											}
										})
									}
								}),
								inventory: store.inventory.map(inventory => {
									return {
										inventoryId: inventory.inventoryId,
										lastUpdate: inventory.lastUpdate,
										filmId: {
											filmId: inventory.filmId.filmId
										},
										rental: inventory.rental.map(rental => {
											return {
												rentalId: rental.rentalId,
												rentalDate: rental.rentalDate,
												returnDate: rental.returnDate,
												lastUpdate: rental.lastUpdate,
												payment: rental.payment!.map(payment => {
													return {
														paymentId: payment.paymentId,
														amount: payment.amount,
														paymentDate: payment.paymentDate,
														lastUpdate: payment.lastUpdate,
														customerId: {
															customerId: payment.customerId.customerId
														},
														staffId: {
															staffId: payment.staffId.staffId
														}
													}
												}),
												customerId: {
													customerId: rental.customerId.customerId
												},
												staffId: {
													staffId: rental.staffId.staffId
												}
											}
										})
									}
								}),
								staff: store.staff.map(staff => {
									return {
										staffId: staff.staffId,
										firstName: staff.firstName,
										lastName: staff.lastName,
										picture: staff.picture,
										email: staff.email,
										active: staff.active,
										username: staff.username,
										password: staff.password,
										lastUpdate: staff.lastUpdate,
										payment: staff.payment.map(payment => {
											return {
												paymentId: payment.paymentId,
												amount: payment.amount,
												paymentDate: payment.paymentDate,
												lastUpdate: payment.lastUpdate,
												customerId: {
													customerId: payment.customerId.customerId
												},
												rentalId: {
													rentalId: payment.rentalId!.rentalId
												}
											}
										}),
										rental: staff.rental.map(rental => {
											return {
												rentalId: rental.rentalId,
												rentalDate: rental.rentalDate,
												returnDate: rental.returnDate,
												lastUpdate: rental.lastUpdate,
												payment: rental.payment!.map(payment => {
													return {
														paymentId: payment.paymentId,
														amount: payment.amount,
														paymentDate: payment.paymentDate,
														lastUpdate: payment.lastUpdate,
														customerId: {
															customerId: payment.customerId.customerId
														},
														staffId: {
															staffId: payment.staffId.staffId
														}
													}
												}),
												customerId: {
													customerId: rental.customerId.customerId
												},
												inventoryId: {
													inventoryId: rental.inventoryId.inventoryId
												}
											}
										}),
										addressId: {
											addressId: staff.addressId.addressId
										}
									}
								}),
								managerStaffId: undefined
							}
						})
					}
				})
			}
		})
	};

	return countryInput;
}

export function copyCustomerInput(customer: Customer): CustomerInput {
	const customerInput: CustomerInput = {
		customerId: customer.customerId,
		firstName: customer.firstName,
		lastName: customer.lastName,
		email: customer.email,
		active: customer.active,
		createDate: customer.createDate,
		lastUpdate: customer.lastUpdate,
		addressId: {
			addressId: customer.addressId.addressId
		},
		storeId: {
			storeId: customer.storeId.storeId
		},
		payment: customer.payment.map(payment => {
			return {
				paymentId: payment.paymentId,
				amount: payment.amount,
				paymentDate: payment.paymentDate,
				lastUpdate: payment.lastUpdate,
				rentalId: {
					rentalId: payment.rentalId!.rentalId
				},
				staffId: {
					staffId: payment.staffId.staffId
				}
			}
		}),
		rental: customer.rental.map(rental => {
			return {
				rentalId: rental.rentalId,
				rentalDate: rental.rentalDate,
				returnDate: rental.returnDate,
				lastUpdate: rental.lastUpdate,
				payment: rental.payment!.map(payment => {
					return {
						paymentId: payment.paymentId,
						amount: payment.amount,
						paymentDate: payment.paymentDate,
						lastUpdate: payment.lastUpdate,
						customerId: {
							customerId: payment.customerId.customerId
						},
						staffId: {
							staffId: payment.staffId.staffId
						}
					}
				}),
				inventoryId: {
					inventoryId: rental.inventoryId.inventoryId
				},
				staffId: {
					staffId: rental.staffId.staffId
				}
			}
		})
	};

	return customerInput;
}

export function copyFilmInput(film: Film): FilmInput {
	const filmInput: FilmInput = {
		filmId: film.filmId,
		title: film.title,
		description: film.description,
		releaseYear: film.releaseYear,
		rentalDuration: film.rentalDuration,
		rentalRate: film.rentalRate,
		length: film.length,
		replacementCost: film.replacementCost,
		rating: film.rating,
		specialFeatures: [...film.specialFeatures!],
		lastUpdate: film.lastUpdate,
		originalLanguageId: {
			languageId: film.originalLanguageId!.languageId
		},
		languageId: {
			languageId: film.languageId.languageId
		},
		filmActor: film.filmActor.map(filmActor => {
			return {
				lastUpdate: filmActor.lastUpdate,
				actorId: {
					actorId: filmActor.actorId.actorId
				}
			}
		}),
		filmCategory: film.filmCategory.map(filmCategory => {
			return {
				lastUpdate: filmCategory.lastUpdate,
				categoryId: {
					categoryId: filmCategory.categoryId.categoryId
				}
			}
		}),
		inventory: film.inventory.map(inventory => {
			return {
				inventoryId: inventory.inventoryId,
				lastUpdate: inventory.lastUpdate,
				storeId: {
					storeId: inventory.storeId.storeId
				},
				rental: inventory.rental.map(rental => {
					return {
						rentalId: rental.rentalId,
						rentalDate: rental.rentalDate,
						returnDate: rental.returnDate,
						lastUpdate: rental.lastUpdate,
						payment: rental.payment!.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								customerId: {
									customerId: payment.customerId.customerId
								},
								staffId: {
									staffId: payment.staffId.staffId
								}
							}
						}),
						customerId: {
							customerId: rental.customerId.customerId
						},
						staffId: {
							staffId: rental.staffId.staffId
						}
					}
				})
			}
		})
	};

	return filmInput;
}

export function copyFilmActorInput(filmActor: FilmActor): FilmActorInput {
	const filmActorInput: FilmActorInput = {
		lastUpdate: filmActor.lastUpdate,
		actorId: {
			actorId: filmActor.actorId.actorId
		},
		filmId: {
			filmId: filmActor.filmId.filmId
		}
	};

	return filmActorInput;
}

export function copyFilmCategoryInput(filmCategory: FilmCategory): FilmCategoryInput {
	const filmCategoryInput: FilmCategoryInput = {
		lastUpdate: filmCategory.lastUpdate,
		filmId: {
			filmId: filmCategory.filmId.filmId
		},
		categoryId: {
			categoryId: filmCategory.categoryId.categoryId
		}
	};

	return filmCategoryInput;
}

export function copyFilmTextInput(filmText: FilmText): FilmTextInput {
	const filmTextInput: FilmTextInput = {
		filmId: filmText.filmId,
		title: filmText.title,
		description: filmText.description
	};

	return filmTextInput;
}

export function copyInventoryInput(inventory: Inventory): InventoryInput {
	const inventoryInput: InventoryInput = {
		inventoryId: inventory.inventoryId,
		lastUpdate: inventory.lastUpdate,
		storeId: {
			storeId: inventory.storeId.storeId
		},
		filmId: {
			filmId: inventory.filmId.filmId
		},
		rental: inventory.rental.map(rental => {
			return {
				rentalId: rental.rentalId,
				rentalDate: rental.rentalDate,
				returnDate: rental.returnDate,
				lastUpdate: rental.lastUpdate,
				payment: rental.payment!.map(payment => {
					return {
						paymentId: payment.paymentId,
						amount: payment.amount,
						paymentDate: payment.paymentDate,
						lastUpdate: payment.lastUpdate,
						customerId: {
							customerId: payment.customerId.customerId
						},
						staffId: {
							staffId: payment.staffId.staffId
						}
					}
				}),
				customerId: {
					customerId: rental.customerId.customerId
				},
				staffId: {
					staffId: rental.staffId.staffId
				}
			}
		})
	};

	return inventoryInput;
}

export function copyLanguageInput(language: Language): LanguageInput {
	const languageInput: LanguageInput = {
		languageId: language.languageId,
		name: language.name,
		lastUpdate: language.lastUpdate,
		film: language.film!.map(film => {
			return {
				filmId: film.filmId,
				title: film.title,
				description: film.description,
				releaseYear: film.releaseYear,
				rentalDuration: film.rentalDuration,
				rentalRate: film.rentalRate,
				length: film.length,
				replacementCost: film.replacementCost,
				rating: film.rating,
				specialFeatures: [...film.specialFeatures!],
				lastUpdate: film.lastUpdate,
				filmActor: film.filmActor.map(filmActor => {
					return {
						lastUpdate: filmActor.lastUpdate,
						actorId: {
							actorId: filmActor.actorId.actorId
						}
					}
				}),
				filmCategory: film.filmCategory.map(filmCategory => {
					return {
						lastUpdate: filmCategory.lastUpdate,
						categoryId: {
							categoryId: filmCategory.categoryId.categoryId
						}
					}
				}),
				inventory: film.inventory.map(inventory => {
					return {
						inventoryId: inventory.inventoryId,
						lastUpdate: inventory.lastUpdate,
						storeId: {
							storeId: inventory.storeId.storeId
						},
						rental: inventory.rental.map(rental => {
							return {
								rentalId: rental.rentalId,
								rentalDate: rental.rentalDate,
								returnDate: rental.returnDate,
								lastUpdate: rental.lastUpdate,
								payment: rental.payment!.map(payment => {
									return {
										paymentId: payment.paymentId,
										amount: payment.amount,
										paymentDate: payment.paymentDate,
										lastUpdate: payment.lastUpdate,
										customerId: {
											customerId: payment.customerId.customerId
										},
										staffId: {
											staffId: payment.staffId.staffId
										}
									}
								}),
								customerId: {
									customerId: rental.customerId.customerId
								},
								staffId: {
									staffId: rental.staffId.staffId
								}
							}
						})
					}
				})
			}
		})
	};

	return languageInput;
}

export function copyPaymentInput(payment: Payment): PaymentInput {
	const paymentInput: PaymentInput = {
		paymentId: payment.paymentId,
		amount: payment.amount,
		paymentDate: payment.paymentDate,
		lastUpdate: payment.lastUpdate,
		customerId: {
			customerId: payment.customerId.customerId
		},
		rentalId: {
			rentalId: payment.rentalId!.rentalId
		},
		staffId: {
			staffId: payment.staffId.staffId
		}
	};

	return paymentInput;
}

export function copyRentalInput(rental: Rental): RentalInput {
	const rentalInput: RentalInput = {
		rentalId: rental.rentalId,
		rentalDate: rental.rentalDate,
		returnDate: rental.returnDate,
		lastUpdate: rental.lastUpdate,
		payment: rental.payment!.map(payment => {
			return {
				paymentId: payment.paymentId,
				amount: payment.amount,
				paymentDate: payment.paymentDate,
				lastUpdate: payment.lastUpdate,
				customerId: {
					customerId: payment.customerId.customerId
				},
				staffId: {
					staffId: payment.staffId.staffId
				}
			}
		}),
		customerId: {
			customerId: rental.customerId.customerId
		},
		inventoryId: {
			inventoryId: rental.inventoryId.inventoryId
		},
		staffId: {
			staffId: rental.staffId.staffId
		}
	};

	return rentalInput;
}

export function copyStaffInput(staff: Staff): StaffInput {
	const staffInput: StaffInput = {
		staffId: staff.staffId,
		firstName: staff.firstName,
		lastName: staff.lastName,
		picture: staff.picture,
		email: staff.email,
		active: staff.active,
		username: staff.username,
		password: staff.password,
		lastUpdate: staff.lastUpdate,
		payment: staff.payment.map(payment => {
			return {
				paymentId: payment.paymentId,
				amount: payment.amount,
				paymentDate: payment.paymentDate,
				lastUpdate: payment.lastUpdate,
				customerId: {
					customerId: payment.customerId.customerId
				},
				rentalId: {
					rentalId: payment.rentalId!.rentalId
				}
			}
		}),
		rental: staff.rental.map(rental => {
			return {
				rentalId: rental.rentalId,
				rentalDate: rental.rentalDate,
				returnDate: rental.returnDate,
				lastUpdate: rental.lastUpdate,
				payment: rental.payment!.map(payment => {
					return {
						paymentId: payment.paymentId,
						amount: payment.amount,
						paymentDate: payment.paymentDate,
						lastUpdate: payment.lastUpdate,
						customerId: {
							customerId: payment.customerId.customerId
						},
						staffId: {
							staffId: payment.staffId.staffId
						}
					}
				}),
				customerId: {
					customerId: rental.customerId.customerId
				},
				inventoryId: {
					inventoryId: rental.inventoryId.inventoryId
				}
			}
		}),
		addressId: {
			addressId: staff.addressId.addressId
		},
		storeId: {
			storeId: staff.storeId.storeId
		}
	};

	return staffInput;
}

export function copyStoreInput(store: Store): StoreInput {
	const storeInput: StoreInput = {
		storeId: store.storeId,
		lastUpdate: store.lastUpdate,
		customer: store.customer.map(customer => {
			return {
				customerId: customer.customerId,
				firstName: customer.firstName,
				lastName: customer.lastName,
				email: customer.email,
				active: customer.active,
				createDate: customer.createDate,
				lastUpdate: customer.lastUpdate,
				addressId: {
					addressId: customer.addressId.addressId
				},
				payment: customer.payment.map(payment => {
					return {
						paymentId: payment.paymentId,
						amount: payment.amount,
						paymentDate: payment.paymentDate,
						lastUpdate: payment.lastUpdate,
						rentalId: {
							rentalId: payment.rentalId!.rentalId
						},
						staffId: {
							staffId: payment.staffId.staffId
						}
					}
				}),
				rental: customer.rental.map(rental => {
					return {
						rentalId: rental.rentalId,
						rentalDate: rental.rentalDate,
						returnDate: rental.returnDate,
						lastUpdate: rental.lastUpdate,
						payment: rental.payment!.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								customerId: {
									customerId: payment.customerId.customerId
								},
								staffId: {
									staffId: payment.staffId.staffId
								}
							}
						}),
						inventoryId: {
							inventoryId: rental.inventoryId.inventoryId
						},
						staffId: {
							staffId: rental.staffId.staffId
						}
					}
				})
			}
		}),
		inventory: store.inventory.map(inventory => {
			return {
				inventoryId: inventory.inventoryId,
				lastUpdate: inventory.lastUpdate,
				filmId: {
					filmId: inventory.filmId.filmId
				},
				rental: inventory.rental.map(rental => {
					return {
						rentalId: rental.rentalId,
						rentalDate: rental.rentalDate,
						returnDate: rental.returnDate,
						lastUpdate: rental.lastUpdate,
						payment: rental.payment!.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								customerId: {
									customerId: payment.customerId.customerId
								},
								staffId: {
									staffId: payment.staffId.staffId
								}
							}
						}),
						customerId: {
							customerId: rental.customerId.customerId
						},
						staffId: {
							staffId: rental.staffId.staffId
						}
					}
				})
			}
		}),
		staff: store.staff.map(staff => {
			return {
				staffId: staff.staffId,
				firstName: staff.firstName,
				lastName: staff.lastName,
				picture: staff.picture,
				email: staff.email,
				active: staff.active,
				username: staff.username,
				password: staff.password,
				lastUpdate: staff.lastUpdate,
				payment: staff.payment.map(payment => {
					return {
						paymentId: payment.paymentId,
						amount: payment.amount,
						paymentDate: payment.paymentDate,
						lastUpdate: payment.lastUpdate,
						customerId: {
							customerId: payment.customerId.customerId
						},
						rentalId: {
							rentalId: payment.rentalId!.rentalId
						}
					}
				}),
				rental: staff.rental.map(rental => {
					return {
						rentalId: rental.rentalId,
						rentalDate: rental.rentalDate,
						returnDate: rental.returnDate,
						lastUpdate: rental.lastUpdate,
						payment: rental.payment!.map(payment => {
							return {
								paymentId: payment.paymentId,
								amount: payment.amount,
								paymentDate: payment.paymentDate,
								lastUpdate: payment.lastUpdate,
								customerId: {
									customerId: payment.customerId.customerId
								},
								staffId: {
									staffId: payment.staffId.staffId
								}
							}
						}),
						customerId: {
							customerId: rental.customerId.customerId
						},
						inventoryId: {
							inventoryId: rental.inventoryId.inventoryId
						}
					}
				}),
				addressId: {
					addressId: staff.addressId.addressId
				}
			}
		}),
		managerStaffId: undefined,
		addressId: {
			addressId: store.addressId.addressId
		}
	};

	return storeInput;
}

export function createActorInput(): ActorInput {
	return {
		actorId: undefined,
		firstName: randomFixedString(45),
		lastName: randomFixedString(45),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		filmActor: []
	};
}

export function createAddressInput(): AddressInput {
	return {
		addressId: undefined,
		address: randomFixedString(50),
		address2: randomFixedString(50),
		district: randomFixedString(20),
		postalCode: randomFixedString(10),
		phone: randomFixedString(20),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		cityId: {
			cityId: randomInteger()
		},
		customer: [],
		staff: [],
		store: []
	};
}

export function createCategoryInput(): CategoryInput {
	return {
		categoryId: undefined,
		name: randomFixedString(25),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		filmCategory: []
	};
}

export function createCityInput(): CityInput {
	return {
		cityId: undefined,
		city: randomFixedString(50),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		address: [],
		countryId: {
			countryId: randomInteger()
		}
	};
}

export function createCountryInput(): CountryInput {
	return {
		countryId: undefined,
		country: randomFixedString(50),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		city: []
	};
}

export function createCustomerInput(): CustomerInput {
	return {
		customerId: undefined,
		firstName: randomFixedString(45),
		lastName: randomFixedString(45),
		email: randomFixedString(50),
		active: 1,
		createDate: new Date(new Date().setMilliseconds(0)),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		addressId: {
			addressId: randomInteger()
		},
		storeId: {
			storeId: randomInteger()
		},
		payment: [],
		rental: []
	};
}

export function createFilmInput(): FilmInput {
	return {
		filmId: undefined,
		title: randomFixedString(255),
		description: randomFixedString(255),
		releaseYear: 2000,
		rentalDuration: 3,
		rentalRate: 9.99,
		length: randomInteger(),
		replacementCost: 19.99,
		rating: "G",
		specialFeatures: [ "Trailers"],
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		originalLanguageId: {
			languageId: randomInteger()
		},
		languageId: {
			languageId: randomInteger()
		},
		filmActor: [],
		filmCategory: [],
		inventory: []
	};
}

export function createFilmActorInput(): FilmActorInput {
	return {
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		actorId: {
			actorId: randomInteger()
		},
		filmId: {
			filmId: randomInteger()
		}
	};
}

export function createFilmCategoryInput(): FilmCategoryInput {
	return {
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		filmId: {
			filmId: randomInteger()
		},
		categoryId: {
			categoryId: randomInteger()
		}
	};
}

export function createFilmTextInput(): FilmTextInput {
	return {
		filmId: randomInteger(),
		title: randomFixedString(255),
		description: randomFixedString(255)
	};
}

export function createInventoryInput(): InventoryInput {
	return {
		inventoryId: undefined,
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		storeId: {
			storeId: randomInteger()
		},
		filmId: {
			filmId: randomInteger()
		},
		rental: []
	};
}

export function createLanguageInput(): LanguageInput {
	return {
		languageId: undefined,
		name: randomFixedString(20),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		film: []
	};
}

export function createPaymentInput(): PaymentInput {
	return {
		paymentId: undefined,
		amount: randomFixed(5, 2),
		paymentDate: new Date(new Date().setMilliseconds(0)),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		customerId: {
			customerId: randomInteger()
		},
		rentalId: {
			rentalId: randomInteger()
		},
		staffId: {
			staffId: randomInteger()
		}
	};
}

export function createRentalInput(): RentalInput {
	return {
		rentalId: undefined,
		rentalDate: new Date(new Date().setMilliseconds(0)),
		returnDate: new Date(new Date().setMilliseconds(0)),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		payment: [],
		customerId: {
			customerId: randomInteger()
		},
		inventoryId: {
			inventoryId: randomInteger()
		},
		staffId: {
			staffId: randomInteger()
		}
	};
}

export function createStaffInput(): StaffInput {
	return {
		staffId: undefined,
		firstName: randomFixedString(45),
		lastName: randomFixedString(45),
		picture: "Blob",
		email: randomFixedString(50),
		active: 1,
		username: randomFixedString(16),
		password: randomFixedString(40),
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		payment: [],
		rental: [],
		addressId: {
			addressId: randomInteger()
		},
		storeId: {
			storeId: randomInteger()
		}
	};
}

export function createStoreInput(): StoreInput {
	return {
		storeId: undefined,
		lastUpdate: new Date(new Date().setMilliseconds(0)),
		customer: [],
		inventory: [],
		staff: [],
		managerStaffId: undefined,
		addressId: {
			addressId: randomInteger()
		}
	};
}

