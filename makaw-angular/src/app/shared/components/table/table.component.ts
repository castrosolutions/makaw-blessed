import { Component, OnInit, Input, ViewChild } from "@angular/core";
import { MatPaginator, MatTableDataSource } from "@angular/material";

@Component({
  selector: "app-table",
  templateUrl: "./table.component.html",
  styleUrls: ["./table.component.scss"]
})
export class TableComponent implements OnInit {
  @Input() receivedColumns: any[];
  @Input() receivedRows: any[];
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;

  myDataSource;
  ngOnInit() {
    this.myDataSource = new MatTableDataSource<any>(this.receivedRows);
    this.myDataSource.paginator = this.paginator;
  }
  constructor() {}
}
