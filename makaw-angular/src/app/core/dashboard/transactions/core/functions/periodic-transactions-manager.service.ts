import { Injectable } from '@angular/core';
import { Ptransaction } from '../../model/ptransaction';
import { Transaction } from '../../model/transaction';

@Injectable({
  providedIn: 'root',
})
export class PeriodicTransactionsManagerService {
  constructor() {}

  handlePeriodicTransaction(periodicTransaction: Ptransaction) {
    const today = new Date().getTime();
    if (periodicTransaction.startAt <= today)
      this.generatePreviousTransactions(periodicTransaction);
  }

  private generatePreviousTransactions(periodicTransaction: Ptransaction) {
    const today = new Date().getTime();
    let begining = periodicTransaction.startAt;
    const arrayOfTransactions: Transaction[] = [];
    while (begining <= today) {
      let transaction: Transaction;

      transaction = {
        id: (today + 1).toString(),
        date: new Date(begining),
        amount: periodicTransaction.amount,
        description: periodicTransaction.description,
        category: periodicTransaction.category,
        owner: periodicTransaction.owner,
      };
      arrayOfTransactions.push(transaction);
      begining = this.calculateNext(
        periodicTransaction.each,
        begining
      ).getTime();
    }
  }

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
