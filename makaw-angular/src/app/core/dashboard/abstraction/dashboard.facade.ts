import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { ScoreManager } from '../core/functions/score-manager.service';
import { AuthenticationService } from 'src/app/auth/fire-auth/authentication.service';
import { UserfirestoreService } from 'src/app/auth/fire-store/userfirestore.service';
import { switchMap, takeUntil, take, map } from 'rxjs/operators';
import { DashboardState } from '../core/state/dashboard.state';

@Injectable({
  providedIn: 'root',
})
export class DashboardFacade {
  private destroyed$ = new Subject();
  private uid: any;

  constructor(
    private readonly scoreManager: ScoreManager,
    private readonly userService: UserfirestoreService,
    private readonly authenticationService: AuthenticationService,
    private dashboardState: DashboardState
  ) {}

  loadData() {
    this.loadUser();
    this.loadScore();
  }

  loadUser() {
    this.authenticationService
      .getStatus()
      .pipe(
        takeUntil(this.destroyed$),
        switchMap((status) => {
          this.uid = status.uid;
          return this.userService.getUserById(this.uid).valueChanges();
        })
      )
      .subscribe(
        (user: any) => {
          this.dashboardState.setCurrentUser$(user);
          this.dashboardState.setBalance$(user.savings);
          this.destroyed$.next();
          this.destroyed$.complete();
        },
        (err) => console.log(err)
      );
  }

  loadScore() {
    this.userService
      .getUsers()
      .pipe(
        take(1),
        map((users: any) => users.map((user) => user.savings))
      )
      .subscribe(
        (allSavings: number[]) => {
          console.log(allSavings);
          this.scoreManager.setSavings$(allSavings);
        },
        (error) => console.log(error)
      );
  }

  getScore$(): Observable<number> {
    return this.scoreManager.getScore$();
  }

  getUser$() {
    return this.dashboardState.getCurrentUser$();
  }

  getBalance$() {
    return this.dashboardState.getBalance$();
  }

  setBalance$(balance: number) {
    return this.dashboardState.setBalance$(balance);
  }

  calculateScore(previousUserSavings: number, currentUserSavings: number) {
    this.setBalance$(currentUserSavings);
    this.userService.editUserField(this.uid, { savings: currentUserSavings });

    return this.scoreManager.calculateScore(
      previousUserSavings,
      currentUserSavings
    );
  }
}
