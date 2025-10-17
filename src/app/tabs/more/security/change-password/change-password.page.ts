import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { FormBuilder, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';

// Simple cross-field validator
function match(otherKey: string) {
  return (c: AbstractControl): ValidationErrors | null => {
    const parent = c.parent;
    if (!parent) return null; 
    const v = c.value ?? '';
    const o = parent.get(otherKey)?.value ?? '';
    return v && o && v !== o ? { mismatch: true } : null;
  };
}

@Component({
  selector: 'app-change-password',
  standalone: true,
  templateUrl: './change-password.page.html',
  styleUrls: ['./change-password.page.scss'],
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
})
export class ChangePasswordPage {
  show = { current: false, next: false, confirm: false };

  form = this.fb.group({
    current: ['', [Validators.required, Validators.minLength(4)]],
    next: ['', [Validators.required, Validators.minLength(8)]],
    confirm: ['', [Validators.required, match('next')]],
  });

  loading = false;

  constructor(
    private fb: FormBuilder,
    private toast: ToastController,
    private router: Router,
  ) {}

  // very lightweight strength (0..4)
  get strength(): number {
    const v: string = this.form.controls.next.value ?? '';
    let s = 0;
    if (v.length >= 8) s++;
    if (/[A-Z]/.test(v)) s++;
    if (/[a-z]/.test(v)) s++;
    if (/\d/.test(v) || /[^A-Za-z0-9]/.test(v)) s++;
    return s;
  }

  // convenience
  cErr(name: 'current'|'next'|'confirm', err: string) {
    const c = this.form.controls[name];
    return !!(c.touched && c.hasError(err));
  }

  toggle(which: 'current'|'next'|'confirm') { this.show[which] = !this.show[which]; }

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      (await this.toast.create({ message: 'Please fix the highlighted fields', duration: 1200, color: 'warning'})).present();
      return;
    }

    this.loading = true;
    try {
      // TODO: call your API here with:
      // const { current, next } = this.form.getRawValue();
      // await this.auth.changePassword(current!, next!);

      await new Promise(r => setTimeout(r, 700)); // demo delay

      (await this.toast.create({ message: 'Password changed', duration: 1000 })).present();
      this.router.navigateByUrl('/tabs/more/security');
    } catch (e) {
      (await this.toast.create({ message: 'Could not change password', duration: 1400, color: 'danger'})).present();
    } finally {
      this.loading = false;
    }
  }
}
