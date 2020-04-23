import { Injectable } from "@angular/core";
import { ItemNavbar } from "../models/item-navbar";

@Injectable({
  providedIn: "root",
})
export class NavbarLoaderService {
  itemsNavbar: ItemNavbar[];

  constructor() {
    let dashboard: ItemNavbar = {
      label: "Dashboard",
      logo: "dashboard",
      route: "dashboard",
    };

    let feed: ItemNavbar = {
      label: "Feed",
      logo: "home",
      route: "feed",
    };

    let chat: ItemNavbar = {
      label: "Chat",
      logo: "chat_bubble_outline",
      route: "chat/start-conversation",
    };

    let users: ItemNavbar = {
      label: "Users",
      logo: "people_alt",
      route: "people",
    };

    let profile: ItemNavbar = {
      label: "Profile",
      logo: "account_circle",
      route: "profile",
    };

    let settings: ItemNavbar = {
      label: "Settings",
      logo: "build",
      route: "settings",
    };

    let signOut: ItemNavbar = {
      label: "Sign Out",
      logo: "meeting_room",
      route: "sign-out",
    };

    this.itemsNavbar = [
      dashboard,
      feed,
      chat,
      users,
      profile,
      settings,
      signOut,
    ];
  }

  getItemsLoaded() {
    return this.itemsNavbar;
  }
}
