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
import { Observable, Subject, BehaviorSubject } from 'rxjs';
import { DateManagerService } from 'src/app/shared/services/date-manager/date-manager.service';
import { TransactionsService } from '../../../core/functions/transactions.service';
import { takeUntil } from 'rxjs/operators';
import { MatDialog } from '@angular/material';
import { SetTargetModalComponent } from '../set-target-modal/set-target-modal.component';

const TABLE_BALANCE_HEADERS = [
  {
    name: 'amount',
    displayName: 'transactions.Amount',
    type: 'number',
  },
  {
    name: 'dateFormated',
    displayName: 'transactions.Date',
    type: 'FormatedDates',
  },
];
@Component({
  selector: 'makaw-balance',
  templateUrl: './balance.component.html',
  styleUrls: ['./balance.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BalanceComponent implements OnInit, OnDestroy, OnChanges {
  @Input() transaction$: Observable<any[]>;
  @Input() requestTarget: boolean;
  @Output() balanceOutput = new EventEmitter<any>();

  public balance: number;
  public transactions;
  private destroyed$ = new Subject();

  public dataSet: any[] = [];
  public dataSet$ = new BehaviorSubject<any[]>([]);
  public existDataSet = false;
  public tableHeaders = TABLE_BALANCE_HEADERS;
  public titleTableAcumulated = 'transactions.acumulated';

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
        this._calculateBalance();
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

  private _calculateBalance() {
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

    this.existDataSet = this._createDataSet(dates, acumulatedByDates);
    this.balance = this.transactionCalculationLibrary.getBalance(
      this.transactionCalculationLibrary.groupByDates(this.transactions),
      acumulatedByDates
    );

    this.balanceOutput.emit(this.balance);
  }

  private _createDataSet(dates, acumulated): boolean {
    if (dates.length !== acumulated.length || dates.length === 0) {
      this.dataSet = [];
      this.dataSet$.next(this.dataSet);
      return false;
    }

    for (let i = 0; i < dates.length; i++) {
      const item = {
        dateFormated: dates[i],
        amount: acumulated[i],
      };
      this.dataSet.push(item);
    }
    this.dataSet = this.dataSet.reverse();
    this.dataSet$.next(this.dataSet);
    return true;
  }
}
