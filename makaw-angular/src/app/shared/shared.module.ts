import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TableComponent } from "./components/table/table.component";
import { MatTableModule, MatTableDataSource } from "@angular/material/table";
import { MatPaginatorModule, MatPaginator } from "@angular/material/paginator";
import { LanguageTranslationModule } from "../shared/modules/language-translation/language-translation.module";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { HttpClientModule } from "@angular/common/http";
import {
  MatSortModule,
  MatIconModule,
  MatButtonModule,
  MatDialogModule,
  MatFormFieldModule,
  MatInputModule
} from "@angular/material";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { DialogBoxComponent } from "./components/dialog-box/dialog-box.component";
import { FormsModule } from "@angular/forms";

@NgModule({
  declarations: [TableComponent, DialogBoxComponent],
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    TranslateModule,
    HttpClientModule,
    MatPaginatorModule,
    FormsModule
  ],
  entryComponents: [DialogBoxComponent],
  exports: [TableComponent]
})
export class SharedModule {}
