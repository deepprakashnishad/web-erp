import { Currency } from "../currency/currency";
import {State} from './state';
export class Country{
    id: string;
    name: string;
    code: string;
    currency: Currency;
    states: Array<State>;
    callingCode: string;
}