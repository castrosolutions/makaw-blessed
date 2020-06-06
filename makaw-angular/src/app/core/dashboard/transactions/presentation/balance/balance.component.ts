import {
  Component,
  OnInit,
  Input,
  Output,
  ChangeDetectionStrategy,
  EventEmitter,
  OnDestroy,
} from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { DateManagerService } from 'src/app/shared/services/date-manager/date-manager.service';
import { TransactionsService } from '../../core/functions/transactions.service';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'makaw-balance',
  templateUrl: './balance.component.html',
  styleUrls: ['./balance.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BalanceComponent implements OnInit, OnDestroy {
  public balance: number;
  public transactions;
  private destroyed$ = new Subject();
  @Input() transaction$: Observable<any[]>;
  @Output() balanceOutput = new EventEmitter<any>();

  constructor(
    private readonly transactionCalculationLibrary: TransactionsService,
    private readonly datesManagerLibrary: DateManagerService
  ) {}

  ngOnInit() {
    this.transaction$
      .pipe(takeUntil(this.destroyed$))
      .subscribe((transactions) => {
        this.transactions = transactions;
        this.calculateBalance();
      });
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

    this.balance = this.transactionCalculationLibrary.getBalance(
      this.transactionCalculationLibrary.groupByDates(this.transactions),
      acumulatedByDates
    );

    this.balanceOutput.emit(this.balance);
  }
}
