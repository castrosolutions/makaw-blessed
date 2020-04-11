import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { AuthenticationService } from "src/app/auth/fire-auth/authentication.service";
import { ChatService } from "../services/chat.service";
import { UserfirestoreService } from "src/app/auth/fire-store/userfirestore.service";

@Component({
  selector: "app-chat",
  templateUrl: "./chat.component.html",
  styleUrls: ["./chat.component.scss"],
})
export class ChatComponent implements OnInit {
  me: any;
  users;
  user;
  conversationID: string;
  textMessage: string;
  textsFromDB: any[];

  myname: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private userService: UserfirestoreService,
    private chatService: ChatService,
    private authenticationService: AuthenticationService
  ) {
    // this.user = activatedRoute.snapshot.params["uid"];
    // this.userService
    //   .getUserById(this.user)
    //   .valueChanges()
    //   .subscribe(
    //     (data) => this.setThings(data),
    //     (err) => console.log(err)
    //   );
  }

  ngOnInit() {
    // this.updateScroll();
  }

  setThings(data) {
    // this.user = data; // The other one dude
    // const myIDString = this.authenticationService.currentUserId; // Me UID from auth
    // const ids = [myIDString, this.user.uid].sort();
    // this.conversationID = ids.join("|"); //ToString
    // this.getUserLogged(); // search on DB through my UID
    // this.getConversation();
  }

  sendMessage() {
    // const message = {
    //   id: this.conversationID,
    //   timestamp: Date.now(),
    //   text: this.textMessage,
    //   sender: this.authenticationService.currentUserId,
    //   receiver: this.user.uid,
    // };
    // this.chatService.createConversation(message).then(() => {
    //   this.textMessage = "";
    //   this.updateScroll();
    // });
  }

  getConversation() {
    // this.chatService
    //   .getConversation(this.conversationID)
    //   .valueChanges()
    //   .subscribe(
    //     (data) => {
    //       this.textsFromDB = data;
    //     },
    //     (error) => {
    //       console.log(error);
    //     }
    //   );
  }

  getUserLogged() {
    // let userID = this.authenticationService.currentUserId;
    // this.userService
    //   .getUserById(userID)
    //   .valueChanges()
    //   .subscribe(
    //     (data) => (this.me = data),
    //     (err) => console.log(err)
    //   );
  }

  getlocutor(id) {
    // if (id === this.user.uid) return this.user.firstName;
    // else return this.me.firstName;
  }

  updateScroll() {
    // var element = document.getElementById("messageArea");
    // element.scrollTop = element.scrollHeight;
  }
}
