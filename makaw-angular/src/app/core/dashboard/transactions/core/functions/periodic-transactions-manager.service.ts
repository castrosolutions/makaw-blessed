import { Injectable } from '@angular/core';
import { Ptransaction } from '../../model/ptransaction';

@Injectable({
  providedIn: 'root',
})
export class PeriodicTransactionsManagerService {
  constructor() {}

  handlePeriodicTransaction(periodicTransaction: Ptransaction) {
    const today = new Date().getTime();
    if (periodicTransaction.startAt <= today)
      this.generatePreviousTransactions();
  }

  generatePreviousTransactions() {}

  calculateNext(each, baseDate) {
    const day = 86400000;
    let minimunTime;
    switch (each) {
      case 1:
        minimunTime = 1 * day;
        return new Date(baseDate.getTime() + minimunTime);
      case 2:
        minimunTime = 2 * day;
        return new Date(baseDate.getTime() + minimunTime);
      case 7:
        minimunTime = 7 * day;
        return new Date(baseDate.getTime() + minimunTime);
      case 14:
        minimunTime = 14 * day;
        return new Date(baseDate.getTime() + minimunTime);
      case 30:
        return new Date(
          `${
            baseDate.getMonth() + 2
          }/${baseDate.getDate()}/${baseDate.getFullYear()}`
        );
      case 60:
        return new Date(
          `${
            baseDate.getMonth() + 3
          }/${baseDate.getDate()}/${baseDate.getFullYear()}`
        );
      case 90:
        return new Date(
          `${
            baseDate.getMonth() + 4
          }/${baseDate.getDate()}/${baseDate.getFullYear()}`
        );
      case 120:
        return new Date(
          `${
            baseDate.getMonth() + 5
          }/${baseDate.getDate()}/${baseDate.getFullYear()}`
        );
      case 180:
        return new Date(
          `${
            baseDate.getMonth() + 7
          }/${baseDate.getDate()}/${baseDate.getFullYear()}`
        );
      case 365:
        return new Date(
          `${baseDate.getMonth() + 1}/${baseDate.getDate()}/${
            baseDate.getFullYear() + 1
          }`
        );
      default:
        return new Date();
    }
  }
}
