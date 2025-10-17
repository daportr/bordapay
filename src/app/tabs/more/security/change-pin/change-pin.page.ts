import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { PinInputComponent } from 'src/app/shared/pin-input/pin-input.component';

@Component({
  selector: 'app-change-pin',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule, PinInputComponent],
  templateUrl: './change-pin.page.html',
  styleUrls: ['./change-pin.page.scss'],
})
export class ChangePinPage {
  loading = false;

  form = this.fb.group({
    currentPin: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
    newPin:     ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
    confirmPin: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
  });

  constructor(
    private fb: FormBuilder,
    private toast: ToastController,
    private router: Router
  ) {}

  get f() { return this.form.controls; }
  get currentPinCtrl(): AbstractControl { return this.f['currentPin']; }
  get newPinCtrl(): AbstractControl     { return this.f['newPin']; }
  get confirmPinCtrl(): AbstractControl { return this.f['confirmPin']; }

  async save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      (await this.toast.create({
        message: 'Please enter 4 digits for each PIN',
        duration: 1200,
        color: 'danger'
      })).present();
      return;
    }
    if (this.currentPinCtrl.value === this.newPinCtrl.value) {
      (await this.toast.create({
        message: 'New PIN must be different from current PIN',
        duration: 1400,
        color: 'warning'
      })).present();
      return;
    }
    if (this.newPinCtrl.value !== this.confirmPinCtrl.value) {
      (await this.toast.create({
        message: 'New PIN and confirmation do not match',
        duration: 1400,
        color: 'danger'
      })).present();
      return;
    }

    // TODO: call your API with { currentPin, newPin }
    this.loading = true;
    setTimeout(async () => {
      this.loading = false;
      (await this.toast.create({ message: 'PIN updated', duration: 900 })).present();
      this.router.navigateByUrl('/tabs/more/security', { replaceUrl: true });
    }, 700);
  }
}
