import { CountryGroup } from "src/app/shared/components/address/country-group";
import { Country } from "src/app/shared/components/address/country";

export class FiscalPosition{
    id: string;
    name: string;
    legalNotes: string;
    isActive: boolean;
    detectAutomatically: boolean;
    vatRequired: boolean;
    countryGroup: string;
    country: string;
    fromZip: string;
    toZip: string;
    arrTaxMap: Array<any>;
    arrTaxAccountMap: Array<any>;
}