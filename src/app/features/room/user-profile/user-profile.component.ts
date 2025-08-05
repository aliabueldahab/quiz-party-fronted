import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { RoomService } from 'src/app/core/services/room.service';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss'],
})
export class UserProfileComponent {
  dataToresetusername!: FormGroup;
  dataToreserpassword!: FormGroup;
  realUsername = localStorage.getItem('username');
  constructor(
    private fb: FormBuilder,
    private userservice: RoomService,
    private toastr: ToastrService,
    private router: Router
  ) {
    (this.dataToresetusername = fb.group({
      username: this.realUsername,
      newusername: ['', Validators.required],
      currentpassword: ['', Validators.required],
    })),
      (this.dataToreserpassword = fb.group({
        username: this.realUsername,
        currentpassword: ['', Validators.required],
        newpassword: ['', Validators.required],
      }));
  }

  submitpassword() {
    if (this.dataToreserpassword.valid) {
      const resetFormData = this.dataToreserpassword.value;
      this.userservice.resetepassword(resetFormData).subscribe({
        next: (res: any) => {
          const successMessage = res.message;
          this.toastr.success(successMessage, '', {
            toastClass: 'custom-discord-toast',
          });
          this.router.navigate(['auth/login']);
        },
        error: (err) => {
          const errorMessage =
            err.error?.error || 'Something went wrong. Please try again.';
          this.toastr.error(errorMessage, '', {
            toastClass: 'custom-error-toast',
            timeOut: 3000,
          });
        },
      });
    }
  }

  submit() {
    if (this.dataToresetusername.valid) {
      const resetFormData = this.dataToresetusername.value;
      this.userservice.reseteUsername(resetFormData).subscribe({
        next: (res: any) => {
          const successMessage = res.message;
          localStorage.setItem('username', resetFormData.newusername);
          console.log(successMessage);
          this.toastr.success(successMessage, '', {
            toastClass: 'custom-discord-toast',
          });
          this.router.navigate(['room/lobby']);
        },
        error: (err) => {
          const errorMessage =
            err.error?.error || 'Something went wrong. Please try again.';
          this.toastr.error(errorMessage, '', {
            toastClass: 'custom-error-toast',
            timeOut: 3000,
          });
        },
      });
    }
  }
}
