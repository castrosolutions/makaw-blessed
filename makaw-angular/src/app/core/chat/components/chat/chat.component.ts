import { Component, OnInit, OnDestroy, ChangeDetectorRef } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { AuthenticationService } from "src/app/auth/fire-auth/authentication.service";
import { ChatService } from "../../services/chat.service";
import { UserfirestoreService } from "src/app/auth/fire-store/userfirestore.service";
import { MediaMatcher } from "@angular/cdk/layout";
import { catchError, switchMap } from "rxjs/operators";
import { EMPTY, Subject, throwError } from "rxjs";
import { log } from "util";

@Component({
  selector: "app-chat",
  templateUrl: "./chat.component.html",
  styleUrls: ["./chat.component.scss"],
})
export class ChatComponent implements OnInit, OnDestroy {
  startConvesation: Boolean = true;
  subscription;
  me: any;
  users;
  userSelected;
  conversationID: string;
  textMessage: string;
  textsFromDB: any[];
  myname: any;

  mobileQuery: MediaQueryList;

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
    console.log("constructor");

    // @mediaQueries
    this.mobileQuery = media.matchMedia("(max-width: 600px)");
    this._mobileQueryListener = () => changeDetectorRef.detectChanges();
    this.mobileQuery.addListener(this._mobileQueryListener);

    // 1. Recupero mi propio usuario
    //  1.1 Recupero mi id del servicio de authSession
    //  1.2 Busco mi usuario en bbdd utilizando el id recuperado

    // 2. Recuperar solo a la gente que sigo (Filtrado por web)
    //  2.1  buscar en la base de datos la coleccion user following
    //  2.2  following = arrayId.map((id) => users.find(user => user.id == id)

    // 3. Recuperar una conversacion
    //  3.1 Recupero el id de la ruta
    //  3.2 Recupero el usuario de l bbbdd mediante el id
  }

  ngOnInit() {
    this.subscription = this.authenticationService
      .getStatus()
      .pipe(
        switchMap((status) =>
          this.userService.getUserById(status.uid).valueChanges()
        ),
        switchMap((user: any) => {
          this.me = user;
          return this.activatedRoute.params;
        }),
        switchMap((params) => {
          if (params.id !== "start-conversation") {
            return this.userService.getUserById(params.id).valueChanges();
          } else {
            this.startConvesation = true;
            return EMPTY;
          }
        })
      )
      .subscribe(
        (data) => {
          this.setThings(data);
          this.startConvesation = false;
        },
        (err) => console.log(err) // TODO HANDLE ERROR
      );
  }

  ngOnDestroy(): void {
    this.mobileQuery.removeListener(this._mobileQueryListener);
    if (this.subscription) this.subscription.unsubscribe();
  }

  getUser() {
    this.authenticationService
      .getStatus()
      .pipe(
        switchMap((status) =>
          this.userService.getUserById(status.uid).valueChanges()
        )
      )
      .subscribe(
        (data) => {
          this.me = data;
          this.dataReady = true;
        },
        (err) => console.log(err)
      );
  }

  setThings(data) {
    console.log(data);

    this.userSelected = data; // The other one dude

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
