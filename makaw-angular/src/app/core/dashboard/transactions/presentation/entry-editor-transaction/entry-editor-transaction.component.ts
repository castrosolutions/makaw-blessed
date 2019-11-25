import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-entry-editor-transaction",
  templateUrl: "./entry-editor-transaction.component.html",
  styleUrls: ["./entry-editor-transaction.component.scss"]
})
export class EntryEditorTransactionComponent implements OnInit {
  constructor(private router: ActivatedRoute) {}

  ngOnInit() {}
}
