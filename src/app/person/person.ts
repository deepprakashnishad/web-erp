import {Role} from './../role/role';
import {Permission} from '../permission/permission';

export class Person{
	id: string;
	name: string;
	mobile: string;
	email: string;
	role: Role;
	permissions: Permission[];
	status: string;
}