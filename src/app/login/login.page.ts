import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
})
export class LoginPage {
  loading = false;
  showPassword = false;

  form = this.fb.group({
    identifier: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]],
    remember: [true],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private toast: ToastController,
    private router: Router,
  ) {}

  async login() {
    if (this.form.invalid) {
      (await this.toast.create({ message: 'Please fill in your details', duration: 1200 })).present();
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    const { identifier, password, remember } = this.form.getRawValue();
    const res = await this.auth.login(identifier!, password!, !!remember);
    this.loading = false;

    if (!res?.ok) {
      (await this.toast.create({ message: 'Invalid credentials', duration: 1400, color: 'danger' })).present();
      return;
    }

    // (await this.toast.create({ message: 'Welcome back!', duration: 900 })).present();
    this.router.navigateByUrl('/tabs/tab1', { replaceUrl: true });
  }

  toggleShowPassword() { this.showPassword = !this.showPassword; } 

  forgotPassword() {
    // TODO: navigate to reset password
  }

  goCreateAccount() {
    this.router.navigateByUrl('/onboarding');
  }

  signInWithGoogle() {
    // TODO: wire to your Google Auth flow
    // this.auth.googleSignIn()
  }

  hasErr(name: 'identifier' | 'password', err: string) {
    const c = this.form.get(name);
    return !!(c && c.touched && c.hasError(err));
  }
}
