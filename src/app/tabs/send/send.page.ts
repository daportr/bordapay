import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController, ModalController, ToastController } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormControl } from '@angular/forms';

import { RateService } from '../../core/services/rate.service';
import { PinModalComponent } from './pin-modal.component';
// import { PinModalComponent } from './pin-modal.component';

type SendForm = FormGroup<{
  fromCountry: FormControl<string>;     // e.g. 'NG'
  fromCurrency: FormControl<string>;    // e.g. 'NGN'
  toCountry: FormControl<string>;       // e.g. 'RW'
  toCurrency: FormControl<string>;      // e.g. 'RWF'
  phone: FormControl<string>;           // national phone (no leading +)
  amount: FormControl<number | null>;   // amount in sender's currency
  memo: FormControl<string | null>;
}>;

@Component({
  selector: 'app-send',
  standalone: true,
  templateUrl: './send.page.html',
  styleUrls: ['./send.page.scss'],
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
})
export class SendPage {
  form: SendForm;

  // Basic catalog (extend as needed)
  countries = [
    { code2: 'ng', dial: '234', name: 'Nigeria', ccy: 'NGN' },
    { code2: 'rw', dial: '250', name: 'Rwanda', ccy: 'RWF' },
    { code2: 'ke', dial: '254', name: 'Kenya', ccy: 'KES' },
    { code2: 'gh', dial: '233', name: 'Ghana', ccy: 'GHS' },
    { code2: 'za', dial: '27', name: 'South Africa', ccy: 'ZAR' },
  ];

  // Fees (example): 0.8% + flat 100 NGN (or equivalent in base currency)
  feePercent = 0.008;
  feeFlat = 100; // in sender currency

  // Derived display values
  converted = 0;     // amount recipient gets in their currency
  feeAmount = 0;     // fee in sender currency
  totalDebit = 0;    // amount + fee in sender currency

  loading = true;
  processing = false;

  constructor(
    private fb: FormBuilder,
    public rate: RateService,
    private modalCtrl: ModalController,
    private toast: ToastController,
    private alert: AlertController
  ) {
    this.form = this.fb.group({
      fromCountry: new FormControl('NG', { nonNullable: true }),
      fromCurrency: new FormControl('NGN', { nonNullable: true }),
      toCountry: new FormControl('RW', { nonNullable: true }),
      toCurrency: new FormControl('RWF', { nonNullable: true }),
      phone: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(7)] }),
      amount: new FormControl<number | null>(null, { validators: [Validators.required, Validators.min(1)] }),
      memo: new FormControl<string | null>(null),
    });

    // Recalculate on every change
    this.form.valueChanges.subscribe(() => this.compute());
  }

  sanitizePhone(raw: string | null | undefined): string {
    if (!raw) return '';
    return raw.replace(/\D+/g, '');
  }

  async ionViewWillEnter() {
    // Init rates if not loaded
    if (!this.rate.africa.length) {
      await this.rate.init();
    }
    // Sync service base
    this.rate.setBase(this.form.controls['fromCurrency'].value);
    this.loading = false;
    this.compute();
  }

  onFromCountryChange() {
    const c = this.countries.find(x => x.code2.toUpperCase() === this.form.controls['fromCountry'].value);
    if (c) {
      this.form.patchValue({ fromCurrency: c.ccy }, { emitEvent: true });
      this.rate.setBase(c.ccy);
      this.compute();
    }
  }

  onToCountryChange() {
    const c = this.countries.find(x => x.code2.toUpperCase() === this.form.controls['toCountry'].value);
    if (c) {
      this.form.patchValue({ toCurrency: c.ccy }, { emitEvent: true });
      this.compute();
    }
  }

  compute() {
    const amt = Number(this.form.controls['amount'].value || 0);
    const toCcy = this.form.controls['toCurrency'].value;
    if (!amt || !toCcy) {
      this.converted = 0;
      this.feeAmount = 0;
      this.totalDebit = 0;
      return;
    }

    // Convert base -> target
    const converted = this.rate.convertTo(toCcy, amt) ?? 0;

    // Fee in sender currency
    const feeVar = amt * this.feePercent;
    const fee = Math.round((feeVar + this.feeFlat) * 100) / 100;

    this.converted = converted;
    this.feeAmount = fee;
    this.totalDebit = Math.round((amt + fee) * 100) / 100;
  }

  dialCode(countryCode2: string): string {
    const c = this.countries.find(x => x.code2.toUpperCase() === countryCode2);
    return c?.dial ?? '';
  }

  fullAccount(): string {
    // account number = dial code + phone (no leading zeros stripping here)
    const dial = this.dialCode(this.form.controls['toCountry'].value);
    const phone = (this.form.controls['phone'].value || '').replace(/\D+/g, '');
    return `${dial}${phone}`;
  }

  // Ask for biometric or PIN
  async confirmAndSend() {
    if (this.form.invalid || !this.totalDebit) {
      (await this.toast.create({ message: 'Fill in all details correctly', duration: 1200, color: 'warning' })).present();
      this.form.markAllAsTouched();
      return;
    }

    // Try biometric first (leave as TODO hook)
    // If you plan to use a plugin like @aparajita/capacitor-biometric-auth, call it here.
    const canBiometric = false; // set true once wired
    if (canBiometric) {
      // TODO biometric auth
      // const ok = await this.bioAuth();
      // if (!ok) return;
    } else {
      // Fallback to PIN modal
      const m = await this.modalCtrl.create({
        component: PinModalComponent,
        componentProps: { title: 'Enter PIN to send' },
      });
      await m.present();
      const { data, role } = await m.onDidDismiss<{ pin: string }>();
      if (role !== 'ok' || !data?.pin) return;
      // Optionally validate pin locally or via API here
    }

    // Final confirm sheet
    const a = await this.alert.create({
      header: 'Confirm transfer',
      message: `
        <div style="text-align:left">
          <div><strong>To</strong>: ${this.fullAccount()}</div>
          <div><strong>Amount</strong>: ${this.rate.fmt(this.form.controls['amount'].value!, this.form.controls['fromCurrency'].value)}</div>
          <div><strong>Fee</strong>: ${this.rate.fmt(this.feeAmount, this.form.controls['fromCurrency'].value)}</div>
          <div><strong>Total debit</strong>: ${this.rate.fmt(this.totalDebit, this.form.controls['fromCurrency'].value)}</div>
          <div><strong>Recipient receives</strong>: ${this.rate.fmt(this.converted, this.form.controls['toCurrency'].value)}</div>
        </div>
      `,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Send', role: 'confirm' }
      ]
    });
    await a.present();
    const res = await a.onDidDismiss();
    if (res.role !== 'confirm') return;

    // Simulate API call
    this.processing = true;
    setTimeout(async () => {
      this.processing = false;
      (await this.toast.create({ message: 'Transfer sent ✅', duration: 1200 })).present();
      // TODO: navigate to receipt or show details modal
    }, 900);
  }
}
