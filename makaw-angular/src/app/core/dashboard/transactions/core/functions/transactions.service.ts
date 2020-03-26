import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class TransactionsService {
  private jsFormater = date => new Date(date);
  private sorter = _array => _array.sort();
  constructor() {}

  /**
   * Given an array which contains dates. This function is going to group these dates based
   * on the characteristics needed and it's going to return an array with non repited dates
   * based on that condition
   *
   * For example:
   *  Entry -> Group by Date: 1/1/12 1/1/12 3/11/13
   *  Exit -> 1/1/12  3/11/13
   *
   *  Entry -> Group by month: 1/1/12 1/1/12 3/11/13
   *  Exit -> 1/12 11/13
   *
   *  The function has not idea how the grouping is performed. It recieves that logic via function (callback)
   *  What this function knows is how to handle the transactions structure to perform the grouping operations
   */
  groupByDates(dateFormater, transactions) {
    let groupedDates = [];

    let datesMaped = transactions.map(transaction => transaction.date);
    let sortedDates = this.sorter(datesMaped);
    let formatedDates = sortedDates.map(date => this.jsFormater(date));
    let selectedFormatDates = formatedDates.map(dateFormater);

    groupedDates = selectedFormatDates.filter(
      (v, i) => selectedFormatDates.indexOf(v) === i
    );
    return groupedDates;
    let _dates = groupedDates;
  }

  /**
   *
   * @param transactions
   * @param dateFormater
   *
   *  It recieves an array of transactions = [{}, {}, {}]
   *  Transactions contains dates in miliseconds
   *  It returns dates on a special format.
   *
   *  Entry -> transaction {
   *  date: miliseconds
   * }
   *
   * Exit -> transaction {
   * date: formatedDate
   * }
   *
   */
  transactionsDateFormater(transactions, dateFormater) {
    const formater = (transaction, dateFormater) => {
      let newTransaction = {
        ...transaction,
        date: dateFormater(transaction.date)
      };
      return newTransaction;
    };

    return transactions.map(transaction => formater(transaction, dateFormater));
  }

  /**
   *  It recieves: formated dates and transactions
   *  It returns an array of transactions summed by date* (formatedDates)
   */
  groupTransactionsByDates(formatedDates, transactionsFormated) {
    let groupedTransactions: any[] = [];
    let _dates = formatedDates;

    // This is not necesary anymore but it could be great keep this if its necessary in the future
    // let groupedExpenses: any[] = [];
    // let groupedIncomes: any[] = [];
    // let _arrayExpenses = transactionsFormated.filter(
    //   transaction => transaction.type == "Expense"
    // );
    // let _arrayIncomes = transactionsFormated.filter(
    //   transaction => transaction.type == "Income"
    // );

    // for (let i = 0; i < formatedDates.length; i++) {
    //   groupedExpenses[i] = _arrayExpenses.reduce(
    //     (sum, record) =>
    //       record.date !== _dates[i] ? sum : sum + record.amount,
    //     0
    //   );
    // }

    // for (let i = 0; i < formatedDates.length; i++) {
    //   groupedIncomes[i] = _arrayIncomes.reduce(
    //     (sum, record) =>
    //       record.date !== _dates[i] ? sum : sum + record.amount,
    //     0
    //   );
    // }
    var acumulator = 0;
    for (let i = 0; i < formatedDates.length; i++) {
      groupedTransactions[i] = transactionsFormated.reduce(
        (sum, record) => {
          if (record.date == _dates[i]) {
            acumulator = sum + record.amount;
            return acumulator;
          } else return sum;
        },

        acumulator
      );
    }
    this.lineChartData[0].data = groupedTransactions;
  }
}
