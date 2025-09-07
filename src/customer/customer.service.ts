import { Injectable } from '@nestjs/common';
import { Customer } from './interface/customer.interface';
import { CreateCustomerDTO } from './dto/create-customer.dto';

@Injectable()
export class CustomerService {
    private customer:Customer[]=[];
    getAllCustomers():Customer[]{
        return this.customer;
    }
    addCustomer(createCustomerDTO:CreateCustomerDTO):Customer{
        const newCustomer:Customer ={
            id:Date.now(),
            ...createCustomerDTO
        }
        this.customer.push(newCustomer);
        return newCustomer;
    }
}
