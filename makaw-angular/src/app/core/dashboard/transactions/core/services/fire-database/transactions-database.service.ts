import { Injectable, OnInit } from "@angular/core";
import { Transaction } from "../../../model/transaction";
import { AngularFireDatabase } from "@angular/fire/database";
import "firebase/database";
import { AuthenticationService } from "src/app/auth/fire-auth/authentication.service";

@Injectable({
  providedIn: "root"
})
export class TransactionsDatabaseService implements OnInit {
  private currentUserID: string;
  constructor(
    private angularFireDataBase: AngularFireDatabase,
    private authenticationService: AuthenticationService
  ) {}
  ngOnInit() {
    this.getUser();
  }
  getUser() {
    this.currentUserID = this.authenticationService.currentUserId;
  }

  getAllTransactions() {
    return this.angularFireDataBase.object(
      `/users/${this.currentUserID}/transactions`
    );
  }

  getTransaction(id) {
    return this.angularFireDataBase.object(
      `/users/${this.currentUserID}/transactions/${id}`
    );
  }

  addTransaction(transaction: Transaction) {
    return this.angularFireDataBase
      .object(`/users/${this.currentUserID}/transactions/${transaction.id}`)
      .set(transaction);
  }

  updateTransaction(transaction: Transaction) {
    return this.angularFireDataBase
      .object(`/users/${this.currentUserID}/transactions/${transaction.id}`)
      .update(transaction);
  }

  deleteTransaction(transaction: Transaction) {
    return this.angularFireDataBase
      .object(`/users/${this.currentUserID}/transactions/${transaction.id}`)
      .remove();
  }
}
