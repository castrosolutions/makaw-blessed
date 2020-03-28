import { Component, OnInit, Input } from "@angular/core";
import { Observable } from "rxjs";
import { DateManagerService } from "src/app/shared/services/date-manager/date-manager.service";
import { TransactionsService } from "../../../core/functions/transactions.service";

@Component({
  selector: "app-piechart",
  templateUrl: "./piechart.component.html",
  styleUrls: ["./piechart.component.scss"]
})
export class PiechartComponent implements OnInit {
  @Input() transaction$: Observable<any[]>;
  public transactions;

  /* PieChart */
  public pieChartLabels = [
    "Health",
    "Home",
    "Basics",
    "Learning",
    "Party",
    "Car",
    "Market"
  ];
  public pieChartData: number[] = [1, 2, 3, 4, 5, 6, 7];
  public pieChartType = "pie";
  public pieChartColors = [
    {
      backgroundColor: [
        "rgba(255,0,0,0.3)",
        "rgba(0,255,0,0.3)",
        "rgba(0,0,255,0.3)",
        "rgba(255,0,255,0.3)",
        "rgba(255,255,0,0.3)",
        "rgba(255,115,0,0.3)",
        "rgba(255,115,0,0.3)",
        "rgba(255,0,255,0.3)",
        "rgba(100,0,255,0.3)"
      ]
    }
  ];
  private currentDateFilter = false;
  private incomeState = false;
  private expenseState = false;
  private bothState = true;

  constructor(
    private dateManagerService: DateManagerService,
    private transactionService: TransactionsService
  ) {}

  ngOnInit() {
    console.log("PieChart");

    this.transaction$.subscribe(transactions => {
      this.transactions = transactions;
      this.paintBoth();
    });
  }
  /* Types */

  paintIncomes() {
    this.updateStates("Incomes");
    let _arrayIncomes = this.transactionService.getIncomes(this.transactions);
    this.paintGraph(this.currentDateFilter, _arrayIncomes);
  }

  paintExpenses() {
    this.updateStates("Expenses");
    let _arrayExpenses = this.transactionService.getExpenses(this.transactions);
    this.paintGraph(this.currentDateFilter, _arrayExpenses);
  }

  paintBoth() {
    debugger;
    this.updateStates("Both");
    this.paintGraph(this.currentDateFilter, this.transactions);
  }

  updateStates(state) {
    switch (state) {
      case "Incomes":
        this.incomeState = true;
        this.expenseState = false;
        this.bothState = false;

        break;
      case "Expenses":
        this.incomeState = false;
        this.expenseState = true;
        this.bothState = false;

        break;
      case "Both":
        this.incomeState = false;
        this.expenseState = false;
        this.bothState = true;

        break;

      default:
        break;
    }
  }

  changeTypeBasedOnTheState() {
    if (this.incomeState) this.paintIncomes();
    if (this.expenseState) this.paintExpenses();
    if (this.bothState) this.paintBoth();
  }

  /* Dates */

  paintTotal() {
    this.currentDateFilter = false;
    this.changeTypeBasedOnTheState();
  }

  paintByMonth() {
    this.currentDateFilter = true;
    this.changeTypeBasedOnTheState();
  }

  paintGraph(paintByMonth, transactions) {
    debugger;
    this.pieChartLabels = this.transactionService.getAllCategories(
      transactions
    );
    debugger;
    if (paintByMonth) {
      this.monthlyPieLabels(transactions);
      this.monthAccounts(transactions);
      debugger;
    } else {
      this.simpleAccounts(transactions);
      debugger;
    }
  }

  simpleAccounts(arrayFiltered) {
    let pieChartData: any[] = [];

    for (let i = 0; i < this.pieChartLabels.length; i++) {
      let activityAmount = 0;
      for (let j = 0; j < arrayFiltered.length; j++) {
        if (this.pieChartLabels[i] === arrayFiltered[j].category) {
          activityAmount += arrayFiltered[j].amount;
          pieChartData[i] = activityAmount;
        }
      }
    }
    debugger;
    this.pieChartData = pieChartData;
    debugger;
  }

  monthAccounts(arrayFiltered) {
    let pieChartData: any[] = [];
    let currentMonth = new Date().getMonth() + 1;

    for (let i = 0; i < this.pieChartLabels.length; i++) {
      let activityAmount = 0;
      for (let j = 0; j < arrayFiltered.length; j++) {
        let monthRecorded = new Date(arrayFiltered[j].date).getMonth() + 1;
        if (
          monthRecorded == currentMonth &&
          this.pieChartLabels[i] === arrayFiltered[j].category
        ) {
          activityAmount += arrayFiltered[j].amount;
          pieChartData[i] = activityAmount;
        } else {
          pieChartData[i] = activityAmount;
        }
      }
    }
    this.pieChartData = pieChartData;
  }

  monthlyPieLabels(arrayFiltered) {
    let pieChartLabels: any[] = [];
    let currentMonth = new Date().getMonth() + 1;
    for (let i = 0; i < arrayFiltered.length; i++) {
      let monthRecorded = new Date(arrayFiltered[i].date).getMonth() + 1;
      for (let j = 0; j < this.pieChartLabels.length; j++) {
        if (
          monthRecorded === currentMonth &&
          !pieChartLabels.includes(arrayFiltered[i].category)
        ) {
          pieChartLabels.push(arrayFiltered[i].category);
        }
      }
    }

    this.pieChartLabels = pieChartLabels;
  }
}
