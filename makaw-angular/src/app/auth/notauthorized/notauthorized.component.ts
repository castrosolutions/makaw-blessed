import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: "app-notauthorized",
  templateUrl: "./notauthorized.component.html",
  styleUrls: ["./notauthorized.component.scss"]
})
export class NotauthorizedComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit() {
    setTimeout(() => this.router.navigate(["/"]), 5000);
  }
}
