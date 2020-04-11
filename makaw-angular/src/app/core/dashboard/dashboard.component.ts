import { Component, OnInit, HostListener } from "@angular/core";
import { UserdatabaseService } from "src/app/auth/realtime-database/userdatabase.service";
import { AuthenticationService } from "src/app/auth/fire-auth/authentication.service";
import { UserfirestoreService } from "src/app/auth/fire-store/userfirestore.service";
import * as AOS from "aos";
@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.scss"],
})
export class DashboardComponent implements OnInit {
  private user; //TODO match model
  public dataReady: Boolean = false;

  constructor(
    private userService: UserfirestoreService,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit() {
    this.getUser();

    AOS.init({
      duration: 800,
      easing: "ease-in-out",
    });
  }

  // @HostListener("scroll", ["$event"])
  // doSomethingOnScroll($event: Event) {
  //   //let scrollOffset = $event.srcElement;
  //   console.log("scroll: ");
  // }

  ngAfterViewInit() {}
  getUser() {
    let userID: string = this.authenticationService.currentUserId;

    this.userService
      .getUserById(userID)
      .valueChanges()
      .subscribe(
        (data) => {
          this.user = data;
          this.dataReady = true;
        },
        (err) => console.log(err)
      );
  }
}
