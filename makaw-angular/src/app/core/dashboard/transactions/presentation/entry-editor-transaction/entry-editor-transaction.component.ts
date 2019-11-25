import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { FormGroup, FormBuilder } from "@angular/forms";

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
  public transaction: any = {};
  public transactionType: string = "";
  public options: string = "";

  constructor(private router: ActivatedRoute) {}

  ngOnInit() {}

  valuesNow() {
    console.log(this.options);
  }
}
