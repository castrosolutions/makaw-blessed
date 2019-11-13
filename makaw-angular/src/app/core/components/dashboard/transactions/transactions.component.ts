import { Component, OnInit } from "@angular/core";
import { TransactionsService } from "src/app/core/services/transactions.service";
import { Router } from "@angular/router";
import { Transaction } from "src/app/core/models/transaction";

@Component({
  selector: "app-transactions",
  templateUrl: "./transactions.component.html",
  styleUrls: ["./transactions.component.scss"]
})
export class TransactionsComponent implements OnInit {
  public transactions: Transaction[] = [];
  public tableHeaders = ["date", "description", "amount"];
  public ready: Boolean = false;
  constructor(
    private transactionsService: TransactionsService,
    private router: Router
  ) {}

  ngOnInit() {
    this.transactionsService.getAllTransactions().subscribe(data => {
      this.transactions = data;
      console.log("Transactions " + this.transactions);
      this.ready = true;
    });
  }
}
