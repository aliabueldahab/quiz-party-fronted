import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  userResponseData: any;
  errorMessage: string | null = null;
  regsiterFormData!: FormGroup;
  movie: any;

  constructor(
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private toastr: ToastrService
  ) {
    this.regsiterFormData = fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  submit() {
    if (this.regsiterFormData.valid) {
      const fromdata = this.regsiterFormData.value;
      this.authService.register(fromdata).subscribe({
        next: (res) => {
          this.userResponseData = res;

          if (this.userResponseData.token) {
            localStorage.setItem('token', res.token);
            localStorage.setItem('user', JSON.stringify(this.userResponseData));
            this.toastr.success('Registered successfully!', '', {
              toastClass: 'custom-discord-toast',
            });
            this.router.navigate(['room/lobby']);
          }
        },
        error: (err) => {
          this.toastr.error(err, '', {
            toastClass: 'custom-error-toast',
            timeOut: 3000,
          });
        },
      });
    }
  }

  sendUserDataInRegister() {}
}
