import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { CoreRoutingModule } from "./core-routing.module";
import { LanguageTranslationModule } from "../shared/modules/language-translation/language-translation.module";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { NgxLoadingModule } from "ngx-loading";
import { HttpClientModule } from "@angular/common/http";
import { HomeComponent } from "./components/home/home.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import { MatCardModule } from "@angular/material/card";
import { FeedComponent } from "./components/feed/feed.component";
import { ChatComponent } from "./components/chat/chat.component";
import { UsersComponent } from "./components/users/users.component";
import { ProfileComponent } from "./components/profile/profile.component";
import { SettingsComponent } from "./components/settings/settings.component";
import { SignOutComponent } from "./components/sign-out/sign-out.component";
import { SharedModule } from "../shared/shared.module";
import { TransactionsComponent } from "./components/dashboard/transactions/transactions.component";

@NgModule({
  declarations: [
    HomeComponent,
    DashboardComponent,
    FeedComponent,
    ChatComponent,
    UsersComponent,
    ProfileComponent,
    SettingsComponent,
    SignOutComponent,
    TransactionsComponent
  ],
  imports: [
    CommonModule,
    CoreRoutingModule,
    TranslateModule,
    HttpClientModule,
    NgxLoadingModule.forRoot({}),
    MatCardModule,
    SharedModule
  ]
})
export class CoreModule {}
