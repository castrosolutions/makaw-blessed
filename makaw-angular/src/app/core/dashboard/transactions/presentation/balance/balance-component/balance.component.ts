import {
  Component,
  OnInit,
  Input,
  Output,
  ChangeDetectionStrategy,
  EventEmitter,
  OnDestroy,
  OnChanges,
} from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { DateManagerService } from 'src/app/shared/services/date-manager/date-manager.service';
import { TransactionsService } from '../../../core/functions/transactions.service';
import { takeUntil } from 'rxjs/operators';
import { MatDialog } from '@angular/material';
import { SetTargetModalComponent } from '../set-target-modal/set-target-modal.component';

@Component({
  selector: 'makaw-balance',
  templateUrl: './balance.component.html',
  styleUrls: ['./balance.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BalanceComponent implements OnInit, OnDestroy, OnChanges {
  public balance: number;
  public transactions;
  private destroyed$ = new Subject();
  @Input() transaction$: Observable<any[]>;
  @Input() requestTarget: boolean;
  @Output() balanceOutput = new EventEmitter<any>();

  constructor(
    private readonly transactionCalculationLibrary: TransactionsService,
    private readonly datesManagerLibrary: DateManagerService,
    public dialog: MatDialog
  ) {}

  ngOnInit() {
    this.transaction$
      .pipe(takeUntil(this.destroyed$))
      .subscribe((transactions) => {
        this.transactions = transactions;
        this.calculateBalance();
      });
    console.log(this.requestTarget);
  }

  ngOnChanges(): void {
    if (this.requestTarget) {
      const dataSentToModal: any = {};
      dataSentToModal.action = 'Request';
      dataSentToModal.msg = 'transactions.calculatePredictions';
      dataSentToModal.loaded = false;
      const dialogRef = this.dialog.open(SetTargetModalComponent, {
        width: '700px',
        data: dataSentToModal,
      });

      //   dialogRef.afterClosed().subscribe((result) => {
      //     if (result.event === 'Request') this.getPredictions(result.data);
      //   });
      // }
    }
  }

  ngOnDestroy() {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  private calculateBalance() {
    const dates = this.transactionCalculationLibrary.groupAndFormatByDates(
      this.datesManagerLibrary.datesFormaterByDay,
      this.transactions
    );
    const transactionsFormated = this.transactionCalculationLibrary.transactionsDateFormater(
      this.datesManagerLibrary.datesFormaterByDay,
      this.transactions
    );

    const acumulatedByDates = this.transactionCalculationLibrary.calculateAcumulatedByDates(
      dates,
      transactionsFormated
    );

    debugger;

    this.balance = this.transactionCalculationLibrary.getBalance(
      this.transactionCalculationLibrary.groupByDates(this.transactions),
      acumulatedByDates
    );

    this.balanceOutput.emit(this.balance);
  }
}
