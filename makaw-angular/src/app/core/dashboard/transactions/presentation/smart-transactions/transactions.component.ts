import { Component, OnInit, OnDestroy } from '@angular/core';
import { TransactionsFacade } from '../../abstraction/transactions-facade';
import { Observable, Subject } from 'rxjs';
import { Transaction } from '../../model/transaction';
import { MatDialog } from '@angular/material';
import { TransactionCreationModalComponent } from '../transaction-creation-modal/transaction-creation-modal.component';
import { TransactionDeleteModalComponent } from '../transaction-delete-modal/transaction-delete-modal.component';

import { PeriodicTransactionCreationModalComponent } from '../periodic-transaction-creation-modal/periodic-transaction-creation-modal.component';
import { takeUntil } from 'rxjs/operators';
import { Ptransaction } from '../../model/ptransaction';

@Component({
  selector: 'makaw-transactions',
  templateUrl: './transactions.component.html',
})
export class TransactionsComponent implements OnInit, OnDestroy {
  public loading = false;
  public ready = false;
  public transactionsLoaded = false;
  public isUpdating$: Observable<boolean>;
  public transaction$: Observable<Transaction[]>;
  public ptransaction$: Observable<Ptransaction[]>;
  public transactions: Transaction[] = [];
  public ptransactions: Ptransaction[] = [];
  private destroyed$ = new Subject();

  public tableHeaders = [
    {
      name: 'date',
      displayName: 'transactions.Date',
      type: 'date',
    },
    {
      name: 'category',
      displayName: 'transactions.Category',
      type: 'string',
    },
    {
      name: 'description',
      displayName: 'transactions.Description',
      type: 'string',
    },
    {
      name: 'amount',
      displayName: 'transactions.Amount',
      type: 'number',
    },
  ];

  public tableHeadersPtransactions = [
    {
      name: 'startAt',
      displayName: 'transactions.startAt',
      type: 'date',
    },
    {
      name: 'each',
      displayName: 'transactions.each',
      type: 'days',
    },
    {
      name: 'endAt',
      displayName: 'transactions.endAt',
      type: 'date',
    },
    {
      name: 'description',
      displayName: 'transactions.Description',
      type: 'string',
    },
    {
      name: 'amount',
      displayName: 'transactions.Amount',
      type: 'number',
    },
  ];

  public actionsPast = {
    title: 'transactions.action',
    add: 'transactions.addPunctual',
    edit: 'transactions.edit',
    delete: 'transactions.delete',
  };

  public actionsPeriodic = {
    title: 'transactions.action',
    add: 'transactions.addPeriodic',
    edit: 'transactions.edit',
    delete: 'transactions.delete',
  };

  public titleTableTransaction = 'transactions.past';
  public titleTablePeriodicTransaction = 'transactions.periodic';

  constructor(
    private transactionsFacade: TransactionsFacade,
    public dialog: MatDialog
  ) {
    // this.isUpdating$ = transactionsFacade.isUpdating$();
  }

  ngOnInit() {
    this.loading = true;
    this.transactionsFacade.loadData();
    this.transaction$ = this.transactionsFacade.getTransactions$();
    this.ptransaction$ = this.transactionsFacade.getPTransactions$();
    this.transactionsLoaded = true;

    this.transaction$
      .pipe(takeUntil(this.destroyed$))
      .subscribe((transactions) => {
        this.transactions = transactions;
        debugger;
        console.log(transactions);
        this.ready = true;
        this.loading = false;
      });

    this.ptransaction$
      .pipe(takeUntil(this.destroyed$))
      .subscribe((ptransactions) => {
        debugger;
        this.ptransactions = ptransactions;
      });
  }

  ngOnDestroy() {
    this.destroyed$.next();
    this.destroyed$.complete();
    this.transactionsFacade.stopSubscription();
  }

  deleteTransaction(transaction: Transaction) {
    const data = JSON.parse(JSON.stringify(transaction));
    data.msg = 'Are you sure you want to delete this?';
    data.action = 'Delete';
    const dialogRef = this.dialog.open(TransactionDeleteModalComponent, {
      width: '500px',
      data: data,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result.event === 'Delete') {
        console.log(`${result.data}`);
        this.transactionsFacade.deleteTransaction(result.data);
      }
    });
  }

  updateTransaction(transaction: Transaction) {
    const data = JSON.parse(JSON.stringify(transaction));
    data.msg = 'Edit transaction';
    data.action = 'Edit';
    data.loaded = true;

    const dialogRef = this.dialog.open(TransactionCreationModalComponent, {
      width: '500px',
      data: data,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result.event === 'Edit') {
        console.log(result.data);

        this.transactionsFacade.updateTransactions(result.data);
      }
    });
  }

  createTransaction() {
    const newtransaction: any = {};
    newtransaction.action = 'Create';
    newtransaction.msg = 'transactions.addPunctual';
    newtransaction.loaded = false;
    const dialogRef = this.dialog.open(TransactionCreationModalComponent, {
      width: '500px',
      data: newtransaction,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result.event === 'Create')
        this.transactionsFacade.addTransaction(result.data);
    });
  }

  createPeriodicTransaction() {
    const newtransaction: any = {};
    newtransaction.action = 'Create';
    newtransaction.msg = 'transactions.addPeriodic';
    newtransaction.loaded = false;
    const dialogRef = this.dialog.open(
      PeriodicTransactionCreationModalComponent,
      {
        width: '500px',
        data: newtransaction,
      }
    );

    dialogRef.afterClosed().subscribe((result) => {
      if (result.event === 'Create')
        this.transactionsFacade.addPTransaction(result.data);
    });
  }
}
