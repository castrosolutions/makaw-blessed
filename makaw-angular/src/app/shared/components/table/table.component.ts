import { Component, OnInit, Input, ViewChild } from "@angular/core";
import { MatPaginator, MatTableDataSource, MatSort } from "@angular/material";

@Component({
  selector: "app-table",
  templateUrl: "./table.component.html",
  styleUrls: ["./table.component.scss"]
})
export class TableComponent implements OnInit {
  @Input() receivedColumns: any[];
  @Input() receivedRows: any[];
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  myDataSource;
  displayedColumns: any[] = ["action"];

  ngOnInit() {
    console.log(this.receivedColumns);
    this.displayedColumns = this.receivedColumns.concat(this.displayedColumns);

    console.log(this.displayedColumns);

    this.myDataSource = new MatTableDataSource<any>(this.receivedRows);
    this.myDataSource.paginator = this.paginator;
    this.myDataSource.sort = this.sort;
  }
  constructor() {}
  openDialog(action, obj) {
    obj.action = action;
    console.log(obj);
  }
}
