import { Component, OnInit, Input } from "@angular/core";
import { log } from "util";

@Component({
  selector: "makaw-card",
  templateUrl: "./card.component.html",
  styleUrls: ["./card.component.scss"]
})
export class CardComponent implements OnInit {
  @Input() title;
  public color;
  constructor() {}

  ngOnInit() {
    this.color = this.title.color;
    console.log(this.color);

    console.log(this.title);
  }
}
