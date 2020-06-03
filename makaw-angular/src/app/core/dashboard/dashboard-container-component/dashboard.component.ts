import { Component, OnInit, HostListener } from '@angular/core';
import { UserdatabaseService } from 'src/app/auth/realtime-database/userdatabase.service';
import { AuthenticationService } from 'src/app/auth/fire-auth/authentication.service';
import { UserfirestoreService } from 'src/app/auth/fire-store/userfirestore.service';
import * as AOS from 'aos';
import { switchMap, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  private user; //TODO match model
  private destroyed$ = new Subject();
  public dataReady: Boolean = false;

  constructor(
    private userService: UserfirestoreService,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit() {
    this.getUser();

    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
    });
  }

  getUser() {
    this.authenticationService
      .getStatus()
      .pipe(
        switchMap((status) =>
          this.userService.getUserById(status.uid).valueChanges()
        ),
        takeUntil(this.destroyed$)
      )
      .subscribe(
        (data) => {
          this.user = data;
          this.dataReady = true;
          this.destroyed$.next();
          this.destroyed$.complete();
        },
        (err) => console.log(err)
      );
  }
}
