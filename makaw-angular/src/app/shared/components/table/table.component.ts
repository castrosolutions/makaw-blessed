import {
  Component,
  OnInit,
  Input,
  ViewChild,
  Output,
  EventEmitter,
  ChangeDetectionStrategy
} from "@angular/core";
import { MatPaginator, MatTableDataSource, MatSort } from "@angular/material";
import { Observable } from "rxjs";

@Component({
  selector: "app-table",
  templateUrl: "./table.component.html",
  styleUrls: ["./table.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TableComponent implements OnInit {
  @Input() receivedColumns: any[];
  @Input() receivedRows: Observable<any[]>;

  @Output() updatedRows = new EventEmitter<any>();
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  public rows;
  public myDataSource;
  displayedColumns: any[] = ["action"];

  ngOnInit() {
    console.log(`Table Rows:${this.rows}, observable ${this.receivedRows}`);
    // Receiving columns
    this.displayedColumns = this.receivedColumns.concat(this.displayedColumns);

    // Receiving rows
    this.receivedRows.subscribe(rows => {
      this.rows = rows;
      this.myDataSource = new MatTableDataSource<any>(this.rows);
    });

    // table features
    this.myDataSource.paginator = this.paginator;
    this.myDataSource.sort = this.sort;
  }
  constructor() {}
  openDialog(action, obj) {
    obj.action = action;
    console.log(obj);
  }
  delete(obj) {
    this.updatedRows.emit(obj);
    console.log("Borrando", obj);
  }
}
