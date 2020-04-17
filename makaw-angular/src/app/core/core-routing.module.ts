import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./components/home/home.component";
import { FeedComponent } from "./components/feed/feed.component";
import { ChatComponent } from "./chat/components/chat/chat.component";
import { UsersComponent } from "./users/users.component";
import { ProfileComponent } from "./components/profile/profile.component";
import { SettingsComponent } from "./components/settings/settings.component";
import { SignOutComponent } from "./components/sign-out/sign-out.component";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { AuthenticationGuard } from "../auth/guards/authentication.guard";
import { NotFoundComponent } from "../shared/components/not-found/not-found.component";

const routes: Routes = [
  { path: "", component: DashboardComponent },
  {
    path: "dashboard",
    component: DashboardComponent,
    canActivate: [AuthenticationGuard],
  },
  { path: "feed", component: FeedComponent },
  { path: "chat/:id", component: ChatComponent },
  { path: "people", component: UsersComponent },
  { path: "profile", component: ProfileComponent },
  { path: "settings", component: SettingsComponent },
  { path: "sign-out", component: SignOutComponent },
  { path: "**", component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CoreRoutingModule {}
