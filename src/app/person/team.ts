import { Person } from "./person";

export class Team{
    id: string;
    name: string;
    isQuotations: boolean;
    isInvoices: boolean;
    teamLeader: Person;
    members: Array<Person>;

    constructor(){
        this.isQuotations = true;
        this.isInvoices = true;
        this.members = [];
    }
}