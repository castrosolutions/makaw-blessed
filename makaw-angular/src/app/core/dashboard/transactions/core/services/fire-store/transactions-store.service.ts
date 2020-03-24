import { Injectable, OnInit } from "@angular/core";
import {
  AngularFirestore,
  AngularFirestoreDocument
} from "@angular/fire/firestore";
import { Observable } from "rxjs";
import { Transaction } from "../../../model/transaction";
import { AuthenticationService } from "src/app/auth/fire-auth/authentication.service";
import { log } from "util";

@Injectable({
  providedIn: "root"
})
export class TransactionsStoreService implements OnInit {
  private currentUserID: string;
  constructor(
    private angularFireStore: AngularFirestore,
    private authenticationService: AuthenticationService
  ) {
    console.log("OnInit");

    this.getUser();
  }

  ngOnInit() {
    console.log("OnInit");

    this.getUser();
  }
  getUser() {
    console.log("getUser");

    this.currentUserID = this.authenticationService.currentUserId;
  }

  private getTransactionsFromEveryOne() {
    return this.angularFireStore.collection(`transactions`).snapshotChanges();
  }

  addTransaction(transaction: Transaction) {
    transaction.tid = this.currentUserID;
    return this.angularFireStore.collection(`transactions`).add(transaction);
  }

  getTransaction(id) {
    return this.angularFireStore
      .collection(`transactions/${this.currentUserID}/`)
      .doc(id)
      .snapshotChanges();
  }

  getAllTransactions() {
    return this.angularFireStore
      .collection(`transactions`, ref =>
        ref.where("tid", "==", this.currentUserID)
      )
      .valueChanges();

    // data => {
    //   data.forEach(function(doc) {
    //     console.log(doc.data());
    //   });
    // }

    // return this.AngularFireStore.collection(`/transactions`).snapshotChanges();
  }

  updateTransaction(transaction: Transaction) {
    return this.angularFireStore
      .collection(`transactions`)
      .doc(transaction.id)
      .set(transaction);
  }

  deleteTransaction(transaction) {
    return this.angularFireStore
      .doc(`transactions/${this.currentUserID}/${transaction}`)
      .delete();
  }
}
