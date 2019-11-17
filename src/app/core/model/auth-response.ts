import {Role} from './role';
import {Resource} from './resource';

export class AuthResponse {
  name: string;
  id: number;
  mobile: string;
  email: string;
  status: string;
  token: string;
  role: Role;
  resources: Array<Resource>;

  constructor(id: number, title: string, mobile: string, email: string,
    status: string, token: string, role: Role, resources?: Array<Resource>) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.mobile = mobile;
    this.status = status;
    this.token = token;
    this.role = role;
    this.resources = resources || [];
  }

  addResource(resource: Resource): void {
    this.resources.push(resource);
  }
}
