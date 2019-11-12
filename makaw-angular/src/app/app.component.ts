import { Component, OnInit } from "@angular/core";
import { NavbarLoaderService } from "./shared/services/navbar-loader.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"]
})
export class AppComponent implements OnInit {
  title = "makaw-angular";
  itemsNavbar: any[];

  constructor(private navbarLoader: NavbarLoaderService) {}

  ngOnInit(): void {
    this.itemsNavbar = this.navbarLoader.getItemsLoaded();
  }
}
