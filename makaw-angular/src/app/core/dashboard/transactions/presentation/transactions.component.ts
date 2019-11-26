import { Component, OnInit } from "@angular/core";
import { TransactionsFacade } from "../abstraction/transactions-facade";
import { Observable } from "rxjs";
import { Transaction } from "../model/transaction";
import { TransactionsJsonServerService } from "../core/services/json_server/transactions-json-server.service";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material";
import { TransactionCreationModalComponent } from "./transaction-creation-modal/transaction-creation-modal.component";

@Component({
  selector: "app-transactions",
  templateUrl: "./transactions.component.html",
  styleUrls: ["./transactions.component.scss"]
})
export class TransactionsComponent implements OnInit {
  public loading: boolean = false;
  public ready: boolean = false;
  public transactionsLoaded = false;
  public isUpdating$: Observable<boolean>;
  public transaction$: Observable<Transaction[]>;
  public transactions: Transaction[] = [];
  public tableHeaders = ["date", "description", "amount"];

  constructor(
    private transactionsFacade: TransactionsFacade,
    private router: Router,
    public dialog: MatDialog
  ) {
    //this.isUpdating$ = transactionsFacade.isUpdating$();
  }

  ngOnInit() {
    this.loading = true;
    this.transactionsFacade.loadTransactions();
    this.transaction$ = this.transactionsFacade.getTransactions$();
    this.transactionsLoaded = true;

    console.log("Ooobservable" + this.transaction$);

    this.transaction$.subscribe(transactions => {
      this.transactions = transactions;
      console.log("Transactions " + this.transactions.length);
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
    let newtransaction: any = {};
    // let newtransaction = {
    //   id: new Date().getMilliseconds(),
    //   date: new Date(),
    //   amount: 200,
    //   category: "blalabla",
    //   description: "Descr"
    // };
    // newtransaction.id = new Date().getMilliseconds();
    // newtransaction.date = new Date();
    // newtransaction.amount = 200;
    // newtransaction.category = "blababa";
    // newtransaction.description = "desct";
    newtransaction.action = "Create";
    newtransaction.msg = "Create transaction";
    const dialogRef = this.dialog.open(TransactionCreationModalComponent, {
      width: "500px",
      data: newtransaction
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result.event == "Create") {
        this.transactionsFacade.addTransaction(result.data);
      }
    });
    // this.transactionsFacade.addTransaction(newtransaction);
  }
}
