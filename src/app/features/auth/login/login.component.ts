import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginFormData!: FormGroup;
  username!: string;
  constructor(
    private authservice: AuthService,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private router: Router
  ) {
    this.loginFormData = fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required]],
    });
  }

  submit() {
    const formData = this.loginFormData.value;
    this.authservice.login(formData).subscribe({
      next: (res) => {
        const dataFromResponse = res;
        this.username = dataFromResponse.username;
        localStorage.setItem('username', this.username);
        localStorage.setItem('user', JSON.stringify(dataFromResponse));
        if (dataFromResponse.token) {
          localStorage.setItem('token', res.token);
          this.toastr.success('login successfully!', '', {
            toastClass: 'custom-discord-toast',
          });
          console.log(dataFromResponse);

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
