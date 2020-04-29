import { Component, OnInit, Optional, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators
} from "@angular/forms";

@Component({
  selector: "app-transaction-creation-modal",
  templateUrl: "./transaction-creation-modal.component.html",
  styleUrls: ["./transaction-creation-modal.component.scss"],
})
export class TransactionCreationModalComponent {
  private entryForm: FormGroup;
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
  public datePholder: string = "mm/dd/yyyy";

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
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    private formBuilder: FormBuilder
  ) {
    this.entryForm = formBuilder.group({
      type: new FormControl(
        "",
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      description: new FormControl(
        "",
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      category: new FormControl(
        "",
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      amount: new FormControl(
        "",
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      date: new FormControl(
        "",
        Validators.compose([Validators.required, Validators.maxLength(32)])
      )
    });
    this.msg = data.msg;
    this.action = data.action;
    if (data.loaded) {
      this.transaction.id = data.id;
      this.transaction.date = this.datePholder = data.date;
      this.transaction.description = this.dscPholder = data.description;
      this.transaction.category = this.ctgPholder = data.category;
      this.transaction.amount = this.amntPholder = data.amount;
      this.transaction.amount < 0
        ? (this.transactionType = "Expense")
        : (this.transactionType = "Income");
    }
  }
  get f() {
    return this.entryForm.controls;
  }
  public onSubmit() {
    console.log("nonada");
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
    console.log("date", this.transaction.date);
    let date = new Date(this.transaction.date);
    this.transaction.date = date.getTime();
    let amount = Math.abs(this.transaction.amount);
    this.transaction.amount =
      this.transactionType == "Expense" ? amount * -1 : amount;

    console.log(this.transaction);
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
