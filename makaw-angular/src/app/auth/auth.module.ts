import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { LoginComponent } from "./login/login.component";
import { RegisterComponent } from "./register/register.component";
import { AuthRoutingModule } from "./auth-routing.module";
import { LanguageTranslationModule } from "../shared/modules/language-translation/language-translation.module";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { HttpClientModule } from "@angular/common/http";
import { NgxLoadingModule } from "ngx-loading";
import { MatCardModule } from "@angular/material";
import { SharedModule } from "../shared/shared.module";
import { AngularFireAuthModule } from "@angular/fire/auth";
import { ReactiveFormsModule } from "@angular/forms";
import { AngularFireDatabaseModule } from "@angular/fire/database";
import { NotfoundComponent } from "./notfound/notfound.component";
import { NotauthorizedComponent } from "./notauthorized/notauthorized.component";

@NgModule({
  declarations: [
    LoginComponent,
    RegisterComponent,
    NotfoundComponent,
    NotauthorizedComponent,
  ],
  imports: [
    // Framework
    ReactiveFormsModule,
    // Author
    CommonModule,
    AuthRoutingModule,
    SharedModule,
    // Third dependencies
    TranslateModule,
    HttpClientModule,
    NgxLoadingModule.forRoot({}),
    MatCardModule,
    AngularFireAuthModule,
    AngularFireDatabaseModule,
  ],
})
export class AuthModule {}
