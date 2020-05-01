import { Component, OnInit, Optional, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-transaction-creation-modal',
  templateUrl: './transaction-creation-modal.component.html',
  styleUrls: ['./transaction-creation-modal.component.scss'],
})
export class TransactionCreationModalComponent {
  private entryForm: FormGroup;
  // Modal stuff
  public action: string;
  public localdata: any;
  public msg: string;
  public isNew = false;

  // Logic implementation
  public new = false;
  public dscMgs = 'Description';
  public dscPholder = 'i.e: New jacket';
  public ctgMgs = 'Category';
  public ctgPholder = 'i.e: Leisure';
  public amntMgs = 'Amount';
  public amntPholder = '35.25';
  public dateMgs = 'Date';
  public datePholder = 'mm/dd/yyyy';

  public transaction: any = {};
  public transactionType = '';
  public transactionDate = '';
  public options = '';
  public emptyValues = false;
  public emptyMgs = 'Please fulfil all the fields';
  public invalidDate = false;
  public invalidDateMgs = 'The format date is not correct';

  constructor(
    public dialogRef: MatDialogRef<TransactionCreationModalComponent>,
    // @Optional() is used to prevent error if no data is passed
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    private formBuilder: FormBuilder
  ) {
    dialogRef.disableClose = true;
    this.entryForm = formBuilder.group({
      type: new FormControl(
        data.amount ? (data.amount < 0 ? 'Expense' : 'Income') : '',
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      description: new FormControl(
        data.description ? data.description : '',
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      category: new FormControl(
        data.category ? data.category : '',
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      amount: new FormControl(
        data.amount ? data.amount : '',
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      date: new FormControl(
        data.date ? data.date : '',
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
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
        ? (this.transactionType = 'Expense')
        : (this.transactionType = 'Income');
    }
  }
  get f() {
    return this.entryForm.controls;
  }

  public onSubmit() {
    this.doAction();
  }

  doAction() {
    if (this.entryForm.valid) {
      this.manageDataInput();
      this.dialogRef.close({ event: this.action, data: this.transaction });
    }
  }

  closeDialog() {
    this.dialogRef.close({ event: 'Cancel' });
  }

  private manageDataInput() {
    const date = new Date(this.transaction.date);
    this.transaction.date = date.getTime();
    const amount = Math.abs(this.transaction.amount);
    this.transaction.amount =
      this.transactionType === 'Expense' ? amount * -1 : amount;
  }
}
