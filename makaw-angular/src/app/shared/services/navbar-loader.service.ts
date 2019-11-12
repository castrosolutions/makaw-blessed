import { Injectable } from "@angular/core";
import { ItemNavbar } from "../models/item-navbar";

@Injectable({
  providedIn: "root"
})
export class NavbarLoaderService {
  itemsNavbar: ItemNavbar[];

  constructor() {
    let dashboard: ItemNavbar = {
      label: "Dashboard",
      logo: "dashboard"
    };

    let feed: ItemNavbar = {
      label: "Feed",
      logo: "home"
    };

    let chat: ItemNavbar = {
      label: "Chat",
      logo: "chat_bubble_outline"
    };

    let users: ItemNavbar = {
      label: "Users",
      logo: "people_alt"
    };

    let profile: ItemNavbar = {
      label: "Profile",
      logo: "account_circle"
    };

    let settings: ItemNavbar = {
      label: "Settings",
      logo: "build"
    };

    let signOut: ItemNavbar = {
      label: "Sign Out",
      logo: "meeting_room"
    };

    this.itemsNavbar = [
      dashboard,
      feed,
      chat,
      users,
      profile,
      settings,
      signOut
    ];
  }

  getItemsLoaded() {
    return this.itemsNavbar;
  }
}
