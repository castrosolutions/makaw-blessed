import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";

// Third party library
import { LanguageTranslationModule } from "./shared/modules/language-translation/language-translation.module";
import { TranslateModule } from "@ngx-translate/core";
import { NavbarComponent } from "./shared/components/navbar/navbar.component";
import { HttpClientModule } from "@angular/common/http";

//Angular Material
import { MatMenuModule } from "@angular/material/menu";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";

@NgModule({
  declarations: [AppComponent, NavbarComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LanguageTranslationModule,
    TranslateModule,
    HttpClientModule,
    MatMenuModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
