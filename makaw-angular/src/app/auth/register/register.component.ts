import { Component, OnInit } from "@angular/core";
import { AuthenticationService } from "../authentication.service";
import {
  FormGroup,
  FormControl,
  Validators,
  FormBuilder,
  AbstractControl
} from "@angular/forms";

@Component({
  selector: "app-register",
  templateUrl: "./register.component.html",
  styleUrls: ["./register.component.scss"]
})
export class RegisterComponent implements OnInit {
  form: FormGroup;
  email = "";
  constructor(
    private authenticationService: AuthenticationService,
    private formBuilder: FormBuilder
  ) {
    this.form = formBuilder.group(
      {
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
        ),
        password2: new FormControl(
          "",
          Validators.compose([Validators.required])
        ),
        firstName: new FormControl(
          "",
          Validators.compose([Validators.required])
        ),
        lastName: new FormControl(
          "",
          Validators.compose([Validators.required])
        ),
        birthday: new FormControl("", Validators.compose([Validators.required]))
      },
      { validator: this.passwordConfirming }
    );
  }
  get f() {
    return this.form.controls;
  }
  passwordConfirming(c: AbstractControl): { invalid: boolean } {
    console.log(c.get("password").value);
    console.log(c.get("password2").value);

    if (c.get("password").value !== c.get("password2").value) {
      return { invalid: true };
    }
  }

  onSubmit() {
    console.log("model-based form submitted");
    console.log(this.form);
  }

  ngOnInit() {}
}
