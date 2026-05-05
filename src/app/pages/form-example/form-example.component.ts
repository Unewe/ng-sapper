import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UsersStore } from '../../store/user.store';

@Component({
  selector: 'app-form-example.component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-example.component.html',
  styleUrl: './form-example.component.css',
})
export class FormExampleComponent {
  usersStore = inject(UsersStore);

  userForm = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),

    address: new FormGroup({
      street: new FormControl(''),
      city: new FormControl(''),
    }),
  });

  onSubmit() {
    console.log(this.userForm.getRawValue());
    this.usersStore.addUser(this.userForm.getRawValue());
  }
}
