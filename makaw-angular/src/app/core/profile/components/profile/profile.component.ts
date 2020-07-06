import { Component, OnInit, Input } from '@angular/core';
import { User } from 'src/app/models/user';
import {
  Post,
  Message,
  Comment,
  Like,
} from 'src/app/core/feed/models/feed-model';
import { Status } from './../../constants';
import { FeedService } from 'src/app/core/feed/services/feed.service';

@Component({
  selector: 'makaw-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  @Input() currentStatus: string;
  @Input() currentUser: User;
  @Input() posts: Post[];
  @Input() targetUser: User;
  public status = Status;

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    // debugger;
  }

  constructor(private readonly feedService: FeedService) {}

  deletePost(post: Post) {
    this._deletePost(post);
  }

  private _deletePost(post: Post) {
    if (this.currentStatus === this.status.Owner) {
      this.feedService.deletePost(post.id);
    }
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
}
