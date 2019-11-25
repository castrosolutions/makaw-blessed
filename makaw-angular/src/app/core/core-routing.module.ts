import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./components/home/home.component";
import { FeedComponent } from "./components/feed/feed.component";
import { ChatComponent } from "./components/chat/chat.component";
import { UsersComponent } from "./components/users/users.component";
import { ProfileComponent } from "./components/profile/profile.component";
import { SettingsComponent } from "./components/settings/settings.component";
import { SignOutComponent } from "./components/sign-out/sign-out.component";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { EntryEditorTransactionComponent } from "./dashboard/transactions/presentation/entry-editor-transaction/entry-editor-transaction.component";

const routes: Routes = [
  { path: "", component: DashboardComponent },
  { path: "dashboard", component: DashboardComponent },
  { path: "transactions/:id", component: EntryEditorTransactionComponent },
  { path: "feed", component: FeedComponent },
  { path: "chat", component: ChatComponent },
  { path: "people", component: UsersComponent },
  { path: "profile", component: ProfileComponent },
  { path: "settings", component: SettingsComponent },
  { path: "sign-out", component: SignOutComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoreRoutingModule {}
