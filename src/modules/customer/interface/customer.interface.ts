import type { IPagination } from "../../../common/interface/pagination.interface";
import type { CustomerEntity } from "../entity/coutomer.entity";

export interface ICustomer {
  customers: CustomerEntity[];
  pagination: IPagination;
}