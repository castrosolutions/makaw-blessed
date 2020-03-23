import { Injectable, OnInit } from "@angular/core";
import {
  AngularFirestore,
  AngularFirestoreDocument
} from "@angular/fire/firestore";
import { Observable } from "rxjs";
import { Transaction } from "../../../model/transaction";
import { AuthenticationService } from "src/app/auth/authentication.service";

@Injectable({
  providedIn: "root"
})
export class TransactionsStoreService implements OnInit {
  private currentUserID: string;
  constructor(
    private firestore: AngularFirestore,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit() {
    this.getUser();
  }
  getUser() {
    this.currentUserID = this.authenticationService.currentUserId;
  }

  addTransaction(transaction: Transaction) {
    return this.firestore
      .collection(`/transactions/${this.currentUserID}/`)
      .add(transaction);
  }

  getTransaction(id) {
    return this.firestore
      .collection(`/transactions/${this.currentUserID}/`)
      .doc(id)
      .snapshotChanges();
  }

  getAllTransactions() {
    return this.firestore
      .collection(`/transactions/${this.currentUserID}/`)
      .snapshotChanges();
  }

  updateTransaction(transaction: Transaction) {
    return this.firestore
      .collection(`/transactions/${this.currentUserID}/`)
      .doc(transaction.id)
      .set(transaction);
  }

  deleteTransaction(transaction) {
    return this.firestore
      .collection(`/transactions/${this.currentUserID}/`)
      .doc(transaction.id)
      .delete();
  }
}
