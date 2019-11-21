import {
  Component,
  OnInit,
  Input,
  ViewChild,
  Output,
  EventEmitter
} from "@angular/core";
import { MatPaginator, MatTableDataSource, MatSort } from "@angular/material";

@Component({
  selector: "app-table",
  templateUrl: "./table.component.html",
  styleUrls: ["./table.component.scss"]
})
export class TableComponent implements OnInit {
  @Input() receivedColumns: any[];
  @Input() receivedRows: any[];

  @Output() updatedRows = new EventEmitter<any>();
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  myDataSource;
  displayedColumns: any[] = ["action"];

  ngOnInit() {
    this.displayedColumns = this.receivedColumns.concat(this.displayedColumns);
    this.myDataSource = new MatTableDataSource<any>(this.receivedRows);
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
