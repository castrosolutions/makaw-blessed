import { Injectable } from "@angular/core";
import { AngularFireDatabase } from "@angular/fire/database";
import "firebase/database";

@Injectable({
  providedIn: "root"
})
export class UserdatabaseService {
  constructor(private angularFireDataBase: AngularFireDatabase) {}
  getUsers() {
    /*   return this.users; */

    return this.angularFireDataBase.list("/users");
  }

  getUserById(uId) {
    return this.angularFireDataBase.object(`/users/${uId}`);
  }

  createUser(user) {
    return this.angularFireDataBase.object(`/users/${user.uid}`).set(user);
  }

  editUser(user) {
    return this.angularFireDataBase.object(`/users/${user.uid}`).set(user);
  }
}
