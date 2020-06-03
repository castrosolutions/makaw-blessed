import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../fire-auth/authentication.service';
import {
  FormGroup,
  FormControl,
  Validators,
  FormBuilder,
  AbstractControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { UserdatabaseService } from '../realtime-database/userdatabase.service';
import { UserfirestoreService } from '../fire-store/userfirestore.service';
import { ProfileModelData } from 'src/app/models/profile.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  private registerForm: FormGroup;
  public genders;
  public countries;
  public jobs;
  public hide = true;

  constructor(
    private authenticationService: AuthenticationService,
    private formBuilder: FormBuilder,
    private router: Router,
    private userService: UserfirestoreService,
    private modelData: ProfileModelData
  ) {
    this.loadModelData();
    this.registerForm = formBuilder.group(
      {
        email: new FormControl(
          '',
          Validators.compose([
            Validators.required,
            Validators.email,
            Validators.maxLength(32),
          ])
        ),
        password: new FormControl(
          '',
          Validators.compose([
            Validators.required,
            Validators.maxLength(32),
            Validators.minLength(6),
          ])
        ),
        password2: new FormControl(
          '',
          Validators.compose([Validators.required])
        ),
        firstName: new FormControl(
          '',
          Validators.compose([Validators.required])
        ),
        lastName: new FormControl(
          '',
          Validators.compose([Validators.required])
        ),
        birthday: new FormControl(
          '',
          Validators.compose([Validators.required])
        ),
        username: new FormControl(
          '',
          Validators.compose([Validators.required])
        ),
        city: new FormControl(''),
        zip: new FormControl(''),
        country: new FormControl('', Validators.compose([Validators.required])),
        gender: new FormControl(''),
        proffession: new FormControl(''),
      },
      { validator: this.passwordConfirming }
    );
  }

  // It returns form controls
  get f() {
    return this.registerForm.controls;
  }

  // It checks if both passwords match
  passwordConfirming(c: AbstractControl): { invalid: boolean } {
    if (c.get('password').value !== c.get('password2').value) {
      return { invalid: true };
    }
  }

  onSubmit() {
    this.registerUser();
  }

  registerUser() {
    this.authenticationService
      .registerWithEmail(
        this.registerForm.value.email,
        this.registerForm.value.password
      )
      .then((data) => {
        this.storeUserDetails(data);
      })
      .catch((err) => {
        alert(`An error has occured when registering: ${err}`);
        this.registerForm.reset();
      });
  }

  // It uses firestore to save aditional user data
  storeUserDetails(data) {
    console.log(this.registerForm.value);
    //let user = { ...this.registerForm.value, uid: data.user.uid };
    // TODO match model
    let user = {
      email: this.registerForm.value.email,
      userName: this.registerForm.value.username,
      uid: data.user.uid,
      firstName: this.registerForm.value.firstName,
      lastName: this.registerForm.value.lastName,
      birthday: new Date(this.registerForm.value.birthday).getTime(),
      city: this.registerForm.value.city
        ? this.registerForm.value.city
        : 'null',
      zip: this.registerForm.value.zip ? this.registerForm.value.zip : 0,
      country: this.registerForm.value.country,
      gender: this.registerForm.value.gender
        ? this.registerForm.value.gender
        : 'null',
      proffession: this.registerForm.value.proffession
        ? this.registerForm.value.proffession
        : 'null',
    };
    console.log(user);

    this.userService
      .createUser(user)
      .then(() => {
        alert(`Register was succesful`);
        this.router.navigate(['login']);
      })
      .catch((err) => {
        alert(`An error has occurred when storing: ${err}`);
        this.registerForm.reset();
      });
  }

  loadModelData() {
    this.genders = this.modelData.genders;
    this.countries = this.modelData.countries;
  }
}
