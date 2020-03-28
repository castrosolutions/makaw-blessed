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
  /* Painting methods */

  paintIncomes() {
    this.transactionService.this.updateStates("Incomes");
    this.paintGraph(this.currentDateFilter, _arrayIncomes);
  }

  paintByMonth() {
    this.paintGraph(this.dateManagerService.datesFomraterByMonth);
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

  paintGraph(paint) {}
}
