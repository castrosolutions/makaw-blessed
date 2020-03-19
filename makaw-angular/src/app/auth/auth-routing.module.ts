import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { RegisterComponent } from "./register/register.component";
import { NotfoundComponent } from "./notfound/notfound.component";
import { NotauthorizedComponent } from "./notauthorized/notauthorized.component";

const routes: Routes = [
  { path: "", component: RegisterComponent },
  { path: "login", component: LoginComponent },
  { path: "register", component: RegisterComponent },
  { path: "not-authorized", component: NotauthorizedComponent },
  { path: "not-found", component: NotfoundComponent }
  // { path: "**", component: NotfoundComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule {}
