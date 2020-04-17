import { Component, OnInit, OnDestroy, ChangeDetectorRef } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { AuthenticationService } from "src/app/auth/fire-auth/authentication.service";
import { ChatService } from "../../services/chat.service";
import { UserfirestoreService } from "src/app/auth/fire-store/userfirestore.service";
import { MediaMatcher } from "@angular/cdk/layout";
import { catchError } from "rxjs/operators";
import { EMPTY, Subject } from "rxjs";
import { log } from "util";

@Component({
  selector: "app-chat",
  templateUrl: "./chat.component.html",
  styleUrls: ["./chat.component.scss"],
})
export class ChatComponent implements OnInit, OnDestroy {
  startConvesation: Boolean = true;
  me: any;
  users;
  user;
  conversationID: string;
  textMessage: string;
  textsFromDB: any[];
  myname: any;

  mobileQuery: MediaQueryList;

  fillerNav = Array.from({ length: 50 }, (_, i) => `Nav Item ${i + 1}`);

  fillerContent = Array.from(
    { length: 50 },
    () =>
      `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
       labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
       laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
       voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
       cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`
  );

  searchString: string = "";
  dataReady: boolean = true;
  users$ = this.userService.users$.pipe(
    catchError((err) => {
      this.errorMessageSubject.next(err);
      return EMPTY;
    })
  );

  private errorMessageSubject = new Subject<string>();
  errorMessage$ = this.errorMessageSubject.asObservable();

  private _mobileQueryListener: () => void;

  constructor(
    private activatedRoute: ActivatedRoute,
    private userService: UserfirestoreService,
    private chatService: ChatService,
    private authenticationService: AuthenticationService,
    private changeDetectorRef: ChangeDetectorRef,
    private media: MediaMatcher
  ) {
    this.mobileQuery = media.matchMedia("(max-width: 600px)");
    this._mobileQueryListener = () => changeDetectorRef.detectChanges();
    this.mobileQuery.addListener(this._mobileQueryListener);

    this.activatedRoute.params.subscribe((params) => {
      // undefined
      if (params.id !== "start-conversation") {
        this.userService
          .getUserById(params.id)
          .valueChanges()
          .subscribe(
            (data) => this.setThings(data),
            (err) => console.log(err) // TODO HANDLE ERROR
          );
      } else {
        this.user = {
          firstName: "Start a conversation",
        };
      }
    });
  }

  ngOnInit() {
    // this.updateScroll();
  }
  ngOnDestroy(): void {
    this.mobileQuery.removeListener(this._mobileQueryListener);
  }

  getUser() {
    // TODO change double subscribe
    this.authenticationService.getStatus().subscribe((status) => {
      this.userService
        .getUserById(status.uid)
        .valueChanges()
        .subscribe(
          (data) => {
            this.user = data;
            this.dataReady = true;
          },
          (err) => console.log(err)
        );
    });
    // let userID: string = this.authenticationService.currentUserId;
  }

  setThings(data) {
    this.user = data; // The other one dude
    console.log(this.user);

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
