import { Component, OnInit } from "@angular/core";
import { AuthenticationService } from "../fire-auth/authentication.service";
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators
} from "@angular/forms";
import { Router } from "@angular/router";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"]
})
export class LoginComponent {
  private loginForm: FormGroup;
  private error: boolean = false;
  private succ: boolean = false;

  constructor(
    private authenticationService: AuthenticationService,
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    this.loginForm = formBuilder.group({
      email: new FormControl(
        "",
        Validators.compose([
          Validators.required,
          Validators.email,
          Validators.maxLength(32)
        ])
      ),
      password: new FormControl(
        "",
        Validators.compose([
          Validators.required,
          Validators.maxLength(32),
          Validators.minLength(6)
        ])
      )
    });
  }

  onSubmit() {
    this.login();
  }

  login() {
    this.authenticationService
      .loginWithEmail(this.loginForm.value.email, this.loginForm.value.password)
      .then(() => {
        this.succ = true;
        // this.succSrting = `Login ${this.succSrting}`;
        this.router.navigate(["dashboard"]);
      })
      .catch(err => {
        alert(`An error has occurred: ${err}`);
        this.error = true; // Manage the red output
      });
  }
}
