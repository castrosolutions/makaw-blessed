import { Component, OnInit, Input } from "@angular/core";
import { Observable } from "rxjs";
import { log } from "util";
import { DateManagerService } from "src/app/shared/services/date-manager/date-manager.service";

@Component({
  selector: "app-areachart",
  templateUrl: "./areachart.component.html",
  styleUrls: ["./areachart.component.scss"]
})
export class AreachartComponent implements OnInit {
  @Input() transaction$: Observable<any[]>;
  public transactions;

  private dates: any[];
  private currentFormatedDate;
  private currentAmount = 0;

  // Presets for charts
  private lineChartData = [{ data: [], label: "Balance" }];
  public lineChartLabels = [];
  public lineChartOptions = {
    responsive: true,

    annotation: {
      annotations: [
        {
          type: "line",
          mode: "vertical",
          scaleID: "x-axis-0",
          value: "18/2/2020",
          borderColor: "orange",
          borderWidth: 2,
          label: {
            enabled: true,
            fontColor: "orange",
            content: "LineAnno"
          }
        }
      ]
    }
  };
  public lineChartColors = [
    {
      borderColor: "blue",
      backgroundColor: "rgba(0,0,255,0.3)"
    }
  ];
  public lineChartLegend = true;
  public lineChartType = "line";
  public lineChartPlugins = [];
  public chartReady: boolean = false;
  private datesFormater = date => new Date(date);
  private sorter = _array => _array.sort();

  constructor(private dateManagerService: DateManagerService) {}

  ngOnInit() {
    console.log("pieChart");

    this.transaction$.subscribe(transactions => {
      console.log(`PieChart! ${transactions}`);
      this.transactions = transactions;
      this.paintByDay();
    });
  }

  /* Painting methods */
  paintByYear() {
    this.paintGraph(this.dateManagerService.datesFormaterByYear);
  }
  paintByMonth() {
    this.paintGraph(this.dateManagerService.datesFomraterByMonth);
  }
  paintByDay() {
    this.paintGraph(this.dateManagerService.datesFormaterByDay);
  }

  paintGraph(callback) {
    let datesMaped = this.transactions.map(transaction => transaction.date);
    let sortedDates = this.sorter(datesMaped);
    let formatedDates = sortedDates.map(date => this.datesFormater(date));

    let selectedFormatDates = formatedDates.map(callback);

    this.dates = selectedFormatDates.filter(
      (v, i) => selectedFormatDates.indexOf(v) === i
    );
    let _dates = this.dates;

    let groupedExpenses: any[] = [];
    let groupedIncomes: any[] = [];
    let groupedTransactions: any[] = [];

    //Dates formated
    const stringToDate = (transaction, subCallback) => {
      let newTransaction = {
        ...transaction,
        date: subCallback(transaction.date)
      };

      return newTransaction;
    };
    let transactionsFormated = this.transactions.map(transaction =>
      stringToDate(transaction, callback)
    );
    let _arrayExpenses = transactionsFormated.filter(
      transaction => transaction.type == "Expense"
    );
    let _arrayIncomes = transactionsFormated.filter(
      transaction => transaction.type == "Income"
    );

    for (let i = 0; i < this.dates.length; i++) {
      groupedExpenses[i] = _arrayExpenses.reduce(
        (sum, record) =>
          record.date !== _dates[i] ? sum : sum + record.amount,
        0
      );
    }

    for (let i = 0; i < this.dates.length; i++) {
      groupedIncomes[i] = _arrayIncomes.reduce(
        (sum, record) =>
          record.date !== _dates[i] ? sum : sum + record.amount,
        0
      );
    }
    var acumulator = 0;
    for (let i = 0; i < this.dates.length; i++) {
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

    /* CURRENT STATS */

    let currentDate = new Date();
    this.currentFormatedDate = callback(currentDate);

    for (let i = 0; i < groupedTransactions.length; i++) {
      if (currentDate.getTime() > formatedDates[i].getTime()) {
        this.currentAmount = groupedTransactions[i];
      }
    }

    this.chartReady = true;
  }
}
