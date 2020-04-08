import { Component, OnInit } from "@angular/core";
import { TransactionsFacade } from "../abstraction/transactions-facade";
import { Observable } from "rxjs";
import { Transaction } from "../model/transaction";
import { TransactionsJsonServerService } from "../core/services/json_server/transactions-json-server.service";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material";
import { TransactionCreationModalComponent } from "./transaction-creation-modal/transaction-creation-modal.component";
import { TransactionDeleteModalComponent } from "./transaction-delete-modal/transaction-delete-modal.component";
import * as AOS from "aos";

@Component({
  selector: "app-transactions",
  templateUrl: "./transactions.component.html",
  styleUrls: ["./transactions.component.scss"],
})
export class TransactionsComponent implements OnInit {
  private aos: any;
  public loading: boolean = false;
  public ready: boolean = false;
  public transactionsLoaded = false;
  public isUpdating$: Observable<boolean>;
  public transaction$: Observable<Transaction[]>;
  public transactions: Transaction[] = [];
  public tableHeaders = ["date", "description", "amount"];
  public tableHeaders3 = [
    {
      name: "date",
      displayName: "Date",
      type: "date",
    },
    {
      name: "description",
      displayName: "Description",
      type: "string",
    },
    {
      name: "amount",
      displayName: "Amount",
      type: "number",
    },
  ];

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

    console.log(this.transaction$);

    this.transaction$.subscribe((transactions) => {
      this.transactions = transactions;
      console.log("Transactions " + this.transactions.length);
      this.ready = true;
      this.loading = false;
      AOS.init();
      // this.ngAfterViewInit();
    });
  }

  // ngAfterViewInit() {
  //   AOS.init();
  // }

  deleteTransaction(transaction: Transaction) {
    let data = JSON.parse(JSON.stringify(transaction));
    data.msg = "Are you sure you want to delete this?";
    data.action = "Delete";
    const dialogRef = this.dialog.open(TransactionDeleteModalComponent, {
      width: "500px",
      data: data,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result.event == "Delete") {
        console.log(`${result.data}`);
        this.transactionsFacade.deleteTransaction(result.data);
      }
    });

    console.log(`Eoooo` + this.transactions);
  }

  updateTransaction(transaction: Transaction) {
    let data = JSON.parse(JSON.stringify(transaction));
    data.msg = "Edit transaction";
    data.action = "Edit";
    data.loaded = true;

    const dialogRef = this.dialog.open(TransactionCreationModalComponent, {
      width: "500px",
      data: data,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result.event == "Edit") {
        console.log(result.data);

        this.transactionsFacade.updateTransactions(result.data);
      }
    });
  }
  createTransaction() {
    let newtransaction: any = {};
    newtransaction.action = "Create";
    newtransaction.msg = "Create transaction";
    newtransaction.loaded = false;
    const dialogRef = this.dialog.open(TransactionCreationModalComponent, {
      width: "500px",
      data: newtransaction,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result.event == "Create") {
        this.transactionsFacade.addTransaction(result.data);
      }
    });
  }
}
