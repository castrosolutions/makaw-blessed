import { Component, OnInit } from "@angular/core";
import { UserfirestoreService } from "src/app/auth/fire-store/userfirestore.service";
import { AuthenticationService } from "src/app/auth/fire-auth/authentication.service";
import { ImageCroppedEvent } from "ngx-image-cropper";
import * as AOS from "aos";

import { ProfileService } from "./profile.service";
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
    private authenticationService: AuthenticationService,
    private profileService: ProfileService
  ) {
    this.getUser();
  }
  imageChangedEvent: any = "";
  croppedImage: any = "";
  pictureURL: any = "";

  ngOnInit() {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
    });
  }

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

  updatePhoto() {
    this.profileService.updatePhoto(this.user.uid);
  }

  fileChangeEvent(event: any): void {
    this.imageChangedEvent = event;
    this.profileService.fileChangeEvent(event);
  }
  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage = event.base64;
    this.profileService.imageCropped(event);
  }
}
