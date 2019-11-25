import { Component, OnInit } from "@angular/core";
import { TransactionsFacade } from "../abstraction/transactions-facade";
import { Observable } from "rxjs";
import { Transaction } from "../model/transaction";
import { TransactionsJsonServerService } from "../core/services/json_server/transactions-json-server.service";
import { Router } from "@angular/router";

@Component({
  selector: "app-transactions",
  templateUrl: "./transactions.component.html",
  styleUrls: ["./transactions.component.scss"]
})
export class TransactionsComponent implements OnInit {
  public loading: boolean = false;
  public ready: boolean = false;
  public isUpdating$: Observable<boolean>;
  public transaction$: Observable<Transaction[]>;
  public transactions: Transaction[] = [];
  public tableHeaders = ["date", "description", "amount"];

  constructor(
    private transactionsFacade: TransactionsFacade,
    private router: Router
  ) {
    //this.isUpdating$ = transactionsFacade.isUpdating$();
  }

  ngOnInit() {
    this.loading = true;
    this.transactionsFacade.loadTransactions();
    this.transaction$ = this.transactionsFacade.getTransactions$();
    console.log("Ooobservable" + this.transaction$);

    this.transaction$.subscribe(transactions => {
      this.transactions = transactions;
      console.log("Transactioons " + this.transactions);
      this.ready = true;
      this.loading = false;
    });
  }

  deleteTransaction(transaction: Transaction) {
    console.log(`2 Borrando ${transaction}`);
    this.transactionsFacade.deleteTransaction(transaction);
    console.log(`Eoooo` + this.transactions);
  }

  updateTransaction(transaction: Transaction) {
    let id = transaction.id;
    this.router.navigate(["/transactions/" + id]);
  }
  createTransaction() {
    this.router.navigate(["/transactions/new"]);
  }
}
