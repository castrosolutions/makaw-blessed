import { Injectable } from "@angular/core";
import { AngularFirestore } from "@angular/fire/firestore";

@Injectable({
  providedIn: "root"
})
export class UserfirestoreService {
  constructor(private angularFireStore: AngularFirestore) {}

  getUsers() {
    return this.angularFireStore.collection(`users`).snapshotChanges();
  }

  getUserById(uId) {
    return this.angularFireStore.doc(`/users/${uId}`);
  }

  createUser(user) {
    //return this.angularFireStore.collection(`users`).add(user);
    return this.angularFireStore
      .collection(`users`)
      .doc(`${user.uid}`)
      .set(user);
  }

  editUser(user) {
    return this.angularFireStore.doc(`users/${user.id}`).update(user);
  }

  deleteUser(user) {
    return this.angularFireStore.doc(`users/${user.id}`).delete();
  }
}
