import {Permission} from '../permission/permission';

export class Role{
	id: string;
	name: string;
	description: string;
	permissions: Permission[];
}