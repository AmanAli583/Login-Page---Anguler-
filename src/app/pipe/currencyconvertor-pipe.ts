import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyconvertor'
})
export class CurrencyconvertorPipe implements PipeTransform {

  transform(value: number, ...args: unknown[]): unknown {
    return value*85;
  }

}
