import { Component, OnInit, Input, Output, EventEmitter } from "@angular/core";

@Component({
  selector: "chat-detail",
  templateUrl: "./chat-detail.component.html",
  styleUrls: ["./chat-detail.component.scss"],
})
export class ChatDetailComponent implements OnInit {
  @Input() receiver;
  @Input() sender;
  @Input() conversation;
  @Output() messageEvent = new EventEmitter<string>();
  private textMessage = "";

  constructor() {}

  ngOnInit() {}

  sendMessage() {
    this.messageEvent.emit(this.textMessage);
    this.textMessage = "";
  }
}
