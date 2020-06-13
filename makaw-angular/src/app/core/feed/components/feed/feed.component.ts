import { Component, OnInit } from '@angular/core';
import { FeedService } from '../../services/feed.service';
import { catchError, takeUntil, switchMap } from 'rxjs/operators';
import { EMPTY, Subject } from 'rxjs';
import * as AOS from 'aos';
import { AuthenticationService } from 'src/app/auth/fire-auth/authentication.service';
import { UserfirestoreService } from 'src/app/auth/fire-store/userfirestore.service';
import { User } from 'src/app/models/user';
import { Comment, Message } from '../../models/feed-model';

@Component({
  selector: 'makaw-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.scss'],
})
export class FeedComponent implements OnInit {
  private destroyed$ = new Subject();
  private currentUser: User;

  panelOpenState = false;
  hover = false;
  inputVar = '';

  posts$ = this.feedService.posts$.pipe(
    catchError((err) => {
      console.log('rosa melano ', err);
      this.errorMessageSubject.next(err);
      return EMPTY;
    })
  );

  private errorMessageSubject = new Subject<string>();
  errorMessage$ = this.errorMessageSubject.asObservable();

  constructor(
    private readonly feedService: FeedService,
    private readonly authenticationService: AuthenticationService,
    private readonly userService: UserfirestoreService
  ) {
    this.authenticationService
      .getStatus()
      .pipe(
        takeUntil(this.destroyed$),
        switchMap((status) =>
          this.userService.getUserById(status.uid).valueChanges()
        )
      )
      .subscribe((user: User) => {
        this.currentUser = user;
      });
  }

  ngOnInit() {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
    });
  }

  sendComment(message: Message) {
    const comment: Comment = {
      content: message.content,
      owner: this.currentUser.uid,
      author: this.currentUser.firstName,
      date: message.date,
    };

    this.feedService.commentPost(message.postId, comment);
  }

  sendLikeEvent() {}

  restartDelay() {
    this.hover = true;
  }
}
