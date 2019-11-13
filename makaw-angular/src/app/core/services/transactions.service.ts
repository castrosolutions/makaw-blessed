import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

@Injectable({
  providedIn: "root"
})
export class TransactionsService {
  private baseUrl = "http://localhost:3000"; // Or whatever

  constructor(private http: HttpClient) {}

  getAllTransactions() {
    return this.http.get<any[]>(`${this.baseUrl}/transactions`);
  }

  getMyTransactions(user) {
    return this.http.get<any>(`${this.baseUrl}/transactions/${user}`);
  }
  getTransaction(id) {
    return this.http.get<any>(`${this.baseUrl}/transactions/${id}`);
  }

  addTransaction(transaction: any) {
    return this.http.post(`${this.baseUrl}/transactions`, transaction);
  }

  updateTransaction(transaction: any) {
    return this.http.put(
      `${this.baseUrl}/transactions/${transaction.id}`,
      transaction
    );
  }

  saveTransaction(transaction: any) {
    if (transaction.id) {
      return this.updateTransaction(transaction);
    } else {
      return this.addTransaction(transaction);
    }
  }

  deleteTransaction(id) {
    return this.http.delete(`${this.baseUrl}/transactions/${id}`);
  }
}
