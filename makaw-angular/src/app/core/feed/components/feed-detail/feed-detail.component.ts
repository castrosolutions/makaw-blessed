import {
  Component,
  OnInit,
  Input,
  OnDestroy,
  Output,
  EventEmitter,
} from '@angular/core';
import { FeedService } from '../../services/feed.service';
import { Like, Message } from '../../models/feed-model';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'makaw-feed-detail',
  templateUrl: './feed-detail.component.html',
  styleUrls: ['./feed-detail.component.scss'],
})
export class FeedDetailComponent implements OnInit, OnDestroy {
  @Input() postId: any;
  @Output() sendComment = new EventEmitter<any>();
  @Output() sendLikeEvent = new EventEmitter<any>();

  private destroyed$ = new Subject();

  public comments: Comment[];
  public likes: Like[];
  public commentsLoaded = false;
  public likesLoaded = false;
  public textMessage = '';

  constructor(private readonly feedService: FeedService) {}

  ngOnInit() {
    this.feedService
      .getComments(this.postId)
      .pipe(takeUntil(this.destroyed$))
      .subscribe((comments: Comment[]) => {
        this.comments = comments;
        this.commentsLoaded = true;
        console.log(this.comments);
      });

    this.feedService
      .getLikes(this.postId)
      .pipe(takeUntil(this.destroyed$))
      .subscribe((likes: Like[]) => {
        this.likes = likes;
        this.likesLoaded = true;
        console.log(this.likes);
      });
  }

  public isDataLoaded() {
    return this.commentsLoaded && this.likesLoaded;
  }

  public sendMessage() {
    if (this.textMessage.length > 0 && this.textMessage.length < 400) {
      const message: Message = {
        content: this.textMessage,
        postId: this.postId,
        date: new Date().getTime(),
      };
      this.sendComment.emit(message);
      this.textMessage = '';
    }
  }

  public sendLike() {
    this.sendLikeEvent.emit(this.postId);
  }

  ngOnDestroy() {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}
