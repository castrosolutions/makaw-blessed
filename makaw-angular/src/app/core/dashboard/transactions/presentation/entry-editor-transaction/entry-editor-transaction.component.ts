import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { FormGroup, FormBuilder } from "@angular/forms";
import { TransactionsFacade } from "../../abstraction/transactions-facade";
import { Transaction } from "../../model/transaction";

@Component({
  selector: "app-entry-editor-transaction",
  templateUrl: "./entry-editor-transaction.component.html",
  styleUrls: ["./entry-editor-transaction.component.scss"]
})
export class EntryEditorTransactionComponent implements OnInit {
  public new: boolean = false;
  public dscMgs: string = "Description";
  public dscPholder: string = "i.e: New jacket";
  public ctgMgs: string = "Category";
  public ctgPholder: string = "i.e: Leisure";
  public amntMgs: string = "Amount";
  public amntPholder: string = "35.25";
  public dateMgs: string = "Date";
  public transaction: any = {};
  public transactionType: string = "";
  public options: string = "";

  constructor(
    private router: ActivatedRoute,
    private transactionsFacade: TransactionsFacade,
    private nav: Router
  ) {}

  ngOnInit() {}

  valuesNow() {
    console.log(this.options);
  }

  save() {
    console.log(this.transaction);
    this.transactionsFacade.addTransaction(this.transaction);
    // let newtransaction = {
    //   id: new Date().getMilliseconds(),
    //   date: new Date(),
    //   amount: 200,
    //   category: "blalabla",
    //   description: "Descr"
    // };
    // this.transactionsFacade.addTransaction(newtransaction);
    this.nav.navigate(["/dashboard"]);
  }
}
