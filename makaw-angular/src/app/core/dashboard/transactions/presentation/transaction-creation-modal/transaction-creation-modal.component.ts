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
  public transactionDate: string = "";
  public options: string = "";
  public emptyValues: boolean = false;
  public emptyMgs: string = "Please fulfil all the fields";
  public invalidDate: boolean = false;
  public invalidDateMgs: string = "The format date is not correct";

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
    if (this.validateData())
      this.dialogRef.close({ event: this.action, data: this.transaction });
  }

  closeDialog() {
    this.dialogRef.close({ event: "Cancel" });
  }

  private validateData() {
    if (this.emptyFields()) return false;

    console.log("false");

    console.log(
      "1" +
        this.transaction.date +
        "2" +
        this.transaction.amount +
        "3" +
        this.transaction.description +
        "4" +
        this.transaction.category
    );
    return true;
  }

  private emptyFields(): boolean {
    if (
      this.transaction.date == undefined ||
      this.transaction.amount == undefined ||
      this.transaction.description == undefined ||
      this.transaction.category == undefined ||
      this.transactionType == ""
    ) {
      this.emptyValues = true;
      return true;
    } else {
      this.emptyValues = false;
      return false;
    }
  }
}
