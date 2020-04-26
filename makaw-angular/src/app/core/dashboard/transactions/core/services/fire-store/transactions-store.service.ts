import { Injectable, OnInit, OnChanges } from "@angular/core";
import {
  AngularFirestore,
  AngularFirestoreDocument,
} from "@angular/fire/firestore";
import { Observable } from "rxjs";
import { Transaction } from "../../../model/transaction";
import { AuthenticationService } from "src/app/auth/fire-auth/authentication.service";
import { log } from "util";

@Injectable({
  providedIn: "root",
})
export class TransactionsStoreService {
  constructor(
    private angularFireStore: AngularFirestore,
    private authenticationService: AuthenticationService
  ) {}

  private getUser() {
    return this.authenticationService.currentUserId;
  }

  private getTransactionsFromEveryOne() {
    return this.angularFireStore.collection(`transactions`).snapshotChanges();
  }

  addTransaction(transaction: Transaction) {
    transaction.tid = this.getUser();
    return this.angularFireStore.collection(`transactions`).add(transaction);
  }

  getTransaction(id) {
    return this.angularFireStore
      .collection(`transactions`)
      .doc(id)
      .snapshotChanges();
  }

  getAllTransactions() {
    return this.angularFireStore
      .collection(`transactions`, (ref) =>
        ref.where("tid", "==", this.getUser())
      )
      .valueChanges();
  }

  updateTransaction(transaction: Transaction) {
    transaction.tid = this.getUser(); // It could be improved
    return this.angularFireStore
      .collection(`transactions`)
      .doc(transaction.id)
      .set(transaction);
  }

  deleteTransaction(transaction) {
    return this.angularFireStore.doc(`transactions/${transaction.id}`).delete();
  }
}
