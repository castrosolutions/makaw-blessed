import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Transaction } from "../../model/transaction";

@Injectable()
export class TransactionsState {
  private updating$ = new BehaviorSubject<boolean>(false);
  private transaction$ = new BehaviorSubject<Transaction[]>([]);

  isUpdating$() {
    return this.updating$.asObservable();
  }

  setUpdating(isUpdating: boolean) {
    this.updating$.next(isUpdating);
  }

  getTransactions$() {
    return this.transaction$.asObservable();
  }

  setTransactions$(transactions: Transaction[]) {
    this.transaction$.next(transactions);
  }

  addTransaction(transaction: Transaction) {
    console.log("Add transaction " + transaction);

    const currentValue = this.transaction$.getValue();
    this.transaction$.next([...currentValue, transaction]);
  }

  updateTransaction(updatedTransaction: Transaction) {
    const transactions = this.transaction$.getValue();
    const indexOfUpdated = transactions.findIndex(
      transaction => transaction.id === updatedTransaction.id
    );
    transactions[indexOfUpdated] = updatedTransaction;
    this.transaction$.next([...transactions]);
  }

  updateTransactionId(
    transactionToReplace: Transaction,
    addedTransactionWithId: Transaction
  ) {
    const transactions = this.transaction$.getValue();
    const updatedTransactionIndex = transactions.findIndex(
      transaction => transaction === transactionToReplace
    );
    transactions[updatedTransactionIndex] = addedTransactionWithId;
    this.transaction$.next([...transactions]);
  }

  removeTransaction(transactionRemove: Transaction) {
    const currentValue = this.transaction$.getValue();
    console.log(currentValue);
    console.log(
      currentValue.filter(transaction => transaction !== transactionRemove)
    );
    console.log(transactionRemove);

    this.transaction$.next(
      currentValue.filter(
        transaction => transaction.id !== transactionRemove.id
      )
    );
    console.log(
      `4 Borrando transaccion ${Object.keys(transactionRemove)} ${
        transactionRemove.id
      }`
    );
  }
}
