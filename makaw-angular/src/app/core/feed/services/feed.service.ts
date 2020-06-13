import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/firestore';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { Comment, Post } from '../models/feed-model';

@Injectable({
  providedIn: 'root',
})
export class FeedService {
  constructor(private angularFireStore: AngularFirestore) {}

  posts$ = this.angularFireStore
    .collection(`posts`)
    .valueChanges({ idField: 'id' })
    .pipe(catchError(this.handleError));

  createPost(post) {
    return this.angularFireStore.collection(`posts/${post.Id}/`).add(post);
  }

  commentPost(postId: string, comment: Comment) {
    return this.angularFireStore
      .collection(`posts/${postId}/comments`)
      .doc(`${comment.date}`)
      .set(comment);
  }

  // Likes
  updatePost(id, fields) {
    return this.angularFireStore
      .collection(`users`)
      .doc(`${id}`)
      .update(fields);
  }

  getComments(id) {
    return this.angularFireStore
      .collection(`/posts/${id}/comments`)
      .valueChanges();
  }

  getLikes(id) {
    return this.angularFireStore
      .collection(`/posts/${id}/likes`)
      .valueChanges();
  }

  private handleError(err: any) {
    // in a real world app, we may send the server to some remote logging infrastructure
    // instead of just logging it to the console
    let errorMessage: string;
    if (err.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
      errorMessage = `An error occurred: ${err.error.message}`;
    } else {
      // The backend returned an unsuccessful response code.
      // The response body may contain clues as to what went wrong,
      errorMessage = `Backend returned code ${err}`;
    }
    console.log(err);
    return throwError(errorMessage);
  }
}
