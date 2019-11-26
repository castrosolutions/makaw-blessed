import { Component, OnInit, Optional, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";

@Component({
  selector: "app-transaction-creation-modal",
  templateUrl: "./transaction-creation-modal.component.html",
  styleUrls: ["./transaction-creation-modal.component.scss"]
})
export class TransactionCreationModalComponent {
  // Modal stuff
  public action: string;
  public local_data: any;
  public msg: string;
  public isNew: boolean = false;

  // Logic implementation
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
    public dialogRef: MatDialogRef<TransactionCreationModalComponent>,
    //@Optional() is used to prevent error if no data is passed
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.msg = data.msg;
    this.action = data.action;
    // this.msg = data.msg;
    // this.action = data.action;
    // delete data.msg;
    // delete data.action;
    // this.local_data = Object.assign({}, data);
  }

  doAction() {
    this.dialogRef.close({ event: this.action, data: this.transaction });
  }

  closeDialog() {
    this.dialogRef.close({ event: "Cancel" });
  }
}
