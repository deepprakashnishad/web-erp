import { Directive, Input/*, Validator*/ } from '@angular/core';
import { NG_VALIDATORS, AbstractControl, ValidatorFn } from '@angular/forms';

export function optionSelectedValidator() : ValidatorFn {
  return (c: AbstractControl) => {
    
    let isValid = c.value !== undefined && c.value !=null && c.value !="";

    if(isValid) {
        return null;
    } else {
    	return {
        'required':{value: c.value}
        	/*isSelected: {
            	valid: false
        	}*/
    	};
  	}
  }
}

@Directive({
  selector: '[appMustSelectOption]',
  providers: [{provide: NG_VALIDATORS, 
  		useExisting: MustSelectOptionDirective, 
  		multi: true}]
})
export class MustSelectOptionDirective /*implements Validator*/{

	@Input('appSelectedOption') selectedOption: any;

  constructor() { }

  validate(control: AbstractControl): {[key: string]: any} | null {
  	return this.selectedOption? 
  		/*optionSelectedValidator(new any(this.selectedOption))(control)*/null:null;
  }

}
