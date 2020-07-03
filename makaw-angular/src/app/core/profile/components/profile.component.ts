import { AuthenticationService } from 'src/app/auth/fire-auth/authentication.service';
import { Component, OnInit } from '@angular/core';
import { FeedService } from '../../feed/services/feed.service';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import { ProfileService } from '../services/profile.service';
import { User } from 'src/app/models/user';
import { UserfirestoreService } from 'src/app/auth/fire-store/userfirestore.service';
import * as AOS from 'aos';
import { Observable } from 'rxjs';
import { Post, Comment, Message, Like } from '../../feed/models/feed-model';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'makaw-profile-specific',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponentSpecific implements OnInit {
  private user: User;
  public croppedImage: any = '';
  public dataReady = false;
  public imageChangedEvent: any = '';
  public pictureURL: any = '';
  public posts$;

  constructor(
    private readonly authenticationService: AuthenticationService,
    private readonly feedService: FeedService,
    private readonly profileService: ProfileService,
    private readonly userService: UserfirestoreService
  ) {
    this.getUser();
  }

  ngOnInit() {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
    });
  }

  private getUser() {
    this.authenticationService
      .getStatus()
      .pipe(
        switchMap((status) =>
          this.userService.getUserById(status.uid).valueChanges()
        ),
        switchMap((user: User) => {
          this.user = user;
          this.dataReady = true;
          return (this.posts$ = this.feedService.getUserPost(this.user.uid));
        })
      )
      .subscribe();
  }

  sendComment(message: Message) {
    const comment: Comment = {
      content: message.content,
      owner: message.owner,
      author: message.author,
      date: message.date,
    };
    this.feedService.commentPost(message.postId, comment);
  }

  sendLikeEvent(likeInput: any) {
    const like: Like = {
      uid: likeInput.uid,
    };
    this.feedService.likePost(likeInput.post, like);
  }

  sendUnlikeEvent(likeInput: any) {
    const like: Like = {
      uid: likeInput.uid,
    };
    this.feedService.unlikePost(likeInput.post, like);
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
