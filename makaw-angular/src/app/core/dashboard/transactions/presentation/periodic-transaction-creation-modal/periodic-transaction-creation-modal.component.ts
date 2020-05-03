import { Component, OnInit, Optional, Inject, OnDestroy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { Ptransaction } from '../../model/ptransaction';
import { debounceTime, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'makaw-periodic-transaction-creation',
  templateUrl: './periodic-transaction-creation-modal.component.html',
  styleUrls: ['./periodic-transaction-creation-modal.component.scss'],
})
export class PeriodicTransactionCreationModalComponent
  implements OnInit, OnDestroy {
  private destroyed$ = new Subject();
  private entryForm: FormGroup;
  public action: string;
  public headerMessage: string;
  public cancel = false;
  public ptransaction: Ptransaction;
  public today: Date;
  public tomorrow: Date;
  public times = [
    { label: 'transactions.eachDay', value: 1 },
    { label: 'transactions.eachTwoDays', value: 2 },
    { label: 'transactions.eachWeak', value: 7 },
    { label: 'transactions.each2Weaks', value: 14 },
    { label: 'transactions.eachMonth', value: 30 },
    { label: 'transactions.each2Months', value: 60 },
    { label: 'transactions.each3Months', value: 90 },
    { label: 'transactions.each4Months', value: 120 },
    { label: 'transactions.each6Months', value: 180 },
    { label: 'transactions.annually', value: 365 },
  ];

  constructor(
    public dialogRef: MatDialogRef<PeriodicTransactionCreationModalComponent>,
    // @Optional() is used to prevent error if no data is passed
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    private formBuilder: FormBuilder
  ) {
    this.today = new Date();
    this.tomorrow = new Date(new Date().getTime() + 86400000);
    dialogRef.disableClose = true;
    this.headerMessage = this.data.msg;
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
      startAt: new FormControl(
        data.startAt ? data.startAt : '',
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      each: new FormControl(
        data.each ? data.each : '',
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
      endAt: new FormControl(
        data.endAt ? data.endAt : '',
        Validators.compose([Validators.required, Validators.maxLength(32)])
      ),
    });
  }

  ngOnInit() {
    const datesControl = this.entryForm.get('each');
    datesControl.valueChanges
      .pipe(debounceTime(1000), takeUntil(this.destroyed$))
      .subscribe((value) => this.datesValidator());
  }

  ngOnDestroy() {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  datesValidator() {
    const c = this.entryForm;
    const startTime = c.get('startAt').value
      ? new Date(c.get('startAt').value)
      : this.today;
    const endTime = new Date(c.get('endAt').value);
    let minimunTime;
    switch (c.get('each').value) {
      case 1:
        minimunTime = new Date(
          `${startTime.getMonth() + 1}/${
            startTime.getDate() + 1
          }/${startTime.getFullYear()}`
        );
        this.tomorrow = minimunTime;
        break;
      case 2:
        minimunTime = new Date(
          `${startTime.getMonth() + 1}/${
            startTime.getDate() + 2
          }/${startTime.getFullYear()}`
        );
        this.tomorrow = minimunTime;
        break;
      case 7:
        minimunTime = new Date(
          `${startTime.getMonth() + 1}/${
            startTime.getDate() + 7
          }/${startTime.getFullYear()}`
        );
        this.tomorrow = minimunTime;
        break;
      case 14:
        minimunTime = new Date(
          `${startTime.getMonth() + 1}/${
            startTime.getDate() + 14
          }/${startTime.getFullYear()}`
        );
        this.tomorrow = minimunTime;
        break;
      case 30:
        minimunTime = new Date(
          `${
            startTime.getMonth() + 2
          }/${startTime.getDate()}/${startTime.getFullYear()}`
        );
        this.tomorrow = minimunTime;
        break;
      case 60:
        minimunTime = new Date(
          `${
            startTime.getMonth() + 3
          }/${startTime.getDate()}/${startTime.getFullYear()}`
        );
        this.tomorrow = minimunTime;
        break;
      case 90:
        minimunTime = new Date(
          `${
            startTime.getMonth() + 4
          }/${startTime.getDate()}/${startTime.getFullYear()}`
        );
        this.tomorrow = minimunTime;
        break;
      case 120:
        minimunTime = new Date(
          `${
            startTime.getMonth() + 5
          }/${startTime.getDate()}/${startTime.getFullYear()}`
        );
        this.tomorrow = minimunTime;
        break;
      case 180:
        minimunTime = new Date(
          `${
            startTime.getMonth() + 7
          }/${startTime.getDate()}/${startTime.getFullYear()}`
        );
        this.tomorrow = minimunTime;
        break;
      case 365:
        minimunTime = new Date(
          `${startTime.getMonth() + 1}/${startTime.getDate()}/${
            startTime.getFullYear() + 1
          }`
        );
        this.tomorrow = minimunTime;
        break;

      default:
        return { invalid: true };
        break;
    }
  }

  get f() {
    return this.entryForm.controls;
  }

  public onSubmit() {
    if (!this.cancel) this.doAction();
  }

  doAction() {
    if (this.entryForm.valid) {
      this.manageDataInput();
      this.dialogRef.close({ event: this.action, data: this.ptransaction });
    }
  }

  closeDialog() {
    this.cancel = true;
    this.dialogRef.close({ event: 'Cancel' });
  }

  private manageDataInput() {
    const startAt = new Date(this.entryForm.value.startAt);
    const endAt = new Date(this.entryForm.value.endAt);

    this.ptransaction.startAt = startAt.getTime();
    this.ptransaction.each = this.entryForm.value.each;
    this.ptransaction.endAt = endAt.getTime();
    const amount = Math.abs(this.entryForm.value.amount);
    this.ptransaction.amount =
      this.entryForm.value.type === 'Expense' ? amount * -1 : amount;
    this.ptransaction.id = this.data.id ? this.data.id : undefined;
    this.ptransaction.description = this.entryForm.value.description;

    this.action = this.data.action;
  }
}
