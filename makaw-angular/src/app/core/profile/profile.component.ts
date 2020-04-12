import { Component, OnInit } from "@angular/core";
import { UserfirestoreService } from "src/app/auth/fire-store/userfirestore.service";
import { AuthenticationService } from "src/app/auth/fire-auth/authentication.service";

@Component({
  selector: "app-profile",
  templateUrl: "./profile.component.html",
  styleUrls: ["./profile.component.scss"],
})
export class ProfileComponent implements OnInit {
  private user; //TODO match model
  public dataReady: Boolean = false;

  constructor(
    private userService: UserfirestoreService,
    private authenticationService: AuthenticationService
  ) {
    this.getUser();
  }

  ngOnInit() {}

  getUser() {
    // TODO change double subscribe
    this.authenticationService.getStatus().subscribe((status) => {
      this.userService
        .getUserById(status.uid)
        .valueChanges()
        .subscribe(
          (data) => {
            this.user = data;
            this.dataReady = true;
          },
          (err) => console.log(err)
        );
    });
    // let userID: string = this.authenticationService.currentUserId;
  }
}
