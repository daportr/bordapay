import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { IdleService } from '../../services/idle.service';

// Optional biometric (leave as TODO; wire your preferred plugin later)
// import { BiometricAuth } from '@aparajita/capacitor-biometric-auth';

type PinForm = FormGroup<{ pin: FormControl<string> }>;

@Component({
  selector: 'app-lock-screen',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
  templateUrl: './lock-screen.component.html',
  styleUrls: ['./lock-screen.component.scss'],
})
export class LockScreenComponent {
  @Input() title = 'BordaPay Locked';
  @Input() requireBiometricFirst = false;

  form: PinForm = new FormGroup({
    pin: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(4)] })
  });

  // Demo PIN — replace by fetching from secure storage / backend
  private expectedPin = '1234';

  processing = false;

  constructor(
    private modalCtrl: ModalController,
    private idle: IdleService,
    private toast: ToastController
  ) { }

  ionViewWillEnter() {
    // Optionally trigger biometric on open
    // if (this.requireBiometricFirst) this.tryBiometric();
  }

  async tryBiometric() {
    // Example stub — implement with your biometric plugin
    // const { isAvailable } = await BiometricAuth.isAvailable();
    // if (!isAvailable) return;
    // const res = await BiometricAuth.verify({ reason: 'Unlock BordaPay' });
    // if (res.verified) return this.okUnlocked();
  }

  async unlockWithPin() {
    if (this.form.invalid) return;
    this.processing = true;
    setTimeout(async () => {
      this.processing = false;
      if (this.form.controls.pin.value === this.expectedPin) {
        this.okUnlocked();
      } else {
        (await this.toast.create({ message: 'Incorrect PIN', duration: 1000, color: 'danger' })).present();
      }
    }, 300);
  }

  private async okUnlocked() {
    console.log('=========okUnlocked========');

    // 1) Mark unlocked first (so the app stops re‑opening the modal)
    this.idle.unlock();

    // 2) Dismiss the topmost modal explicitly and await it
    const top = await this.modalCtrl.getTop();
    console.log(top);
    
    if (top) {
      await top.dismiss();
    } else {
      // Fallback (shouldn’t happen if this component is actually inside a modal)
      await this.modalCtrl.dismiss(null, 'unlocked');
    }

    console.log('=========okUnlocked2========');
  }


  // Lock screen is persistent; no close button to dismiss without auth
}
