import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController, ViewWillEnter, ViewDidEnter } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { OnboardingService } from '../core/services/onboarding.service';
import { RateService } from '../core/services/rate.service';

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7;

@Component({
  selector: 'app-onboarding',
  standalone: true,
  templateUrl: './onboarding.page.html',
  styleUrls: ['./onboarding.page.scss'],
  imports: [CommonModule, IonicModule, FormsModule, ReactiveFormsModule],
})
export class OnboardingPage implements ViewWillEnter, ViewDidEnter {
  // flow
  step: Step = 1;
  readonly maxStep = 7;

  get progressPct() { return (this.step - 1) / (this.maxStep - 1) * 100; }
  get stepTitle() {
    return ({
      1: 'Welcome',
      2: 'Choose your country',
      3: 'Sign up',
      4: 'Verify email',
      5: 'Main reason',
      6: 'Biometrics & PIN',
      7: 'Confirm PIN'
    } as Record<number, string>)[this.step];
  }

  // sign up form
  form: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(7)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });
  showPw = false;

  // Countries populated from RateService.africa
  countries: Array<{ code: string; name: string; currency?: string }> = [];
  countryQuery = '';
  filteredCountries: Array<{ code: string; name: string; currency?: string }> = [];
  chosenCountry: { code: string, name: string, currency?: string } | null = null;
  showAll = false;

  // Email verify
  otp = ['', '', '', ''];
  otpFilled = false;
  maskedEmail = 'johny******@gmail.com';
  countdown = 59;

  // Reason
  reason: 'daily' | 'bills' | 'secure' | 'intl' | '' = '';

  // PIN
  pin = '';
  pinConfirm = '';
  useBiometrics = true;
  countryOpen = false;


  constructor(
    private fb: FormBuilder,
    private router: Router,
    public rates: RateService,
    private toast: ToastController,
    private ob: OnboardingService
  ) {
    console.log('[Onboarding] constructor');
    this.mapCountriesFromRates();
  }

  ngOnInit() {
    console.log('[Onboarding] ngOnInit');
    if (Array.isArray(this.rates.africa) && this.rates.africa.length) {
      this.mapCountriesFromRates();
    }
  }

  async ionViewWillEnter() {
    console.log('[Onboarding] ionViewWillEnter');
    if (!Array.isArray(this.rates.africa) || !this.rates.africa.length) {
      await this.rates.init(); // must populate rates.africa
    }
    this.mapCountriesFromRates();
  }

  ionViewDidEnter() {
    console.log('[Onboarding] ionViewDidEnter');
  }

  // ===== mapping countries from RateService =====
  private async mapCountriesFromRates() {
    console.log('[Onboarding] mapCountriesFromRates len=', this.rates.africa?.length);
    await this.rates.init();
    if (!Array.isArray(this.rates.africa)) {
      this.countries = [];
      this.filteredCountries = [];
      this.chosenCountry = null;
      return;
    }

    const africa = this.rates.africa
      .filter(a => a?.code2 && a?.country)
      .map(a => ({
        code: String(a.code2).toUpperCase(),
        name: String(a.country),
        currency: (a as any).currency // keep if your service provides it
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
    console.log(africa);


    this.countries = africa;
    this.filteredCountries = africa;

    if (!this.chosenCountry) {
      this.chosenCountry = this.countries.find(c => c.code === 'NG') || this.countries[0] || null;
    }
  }


  openCountry() {
    this.countryOpen = true;
    // ensure list is fresh when opening
    this.countryQuery = '';
    this.filteredCountries = this.countries;
  }

  closeCountry() {
    this.countryOpen = false;
  }

  trackByCode = (_: number, c: { code: string }) => c.code;


  // ===== nav helpers =====
  next() { if (this.step < this.maxStep) this.step = (this.step + 1) as Step; }
  back() { if (this.step > 1) this.step = (this.step - 1) as Step; }
  noop() { }

  // ===== country helpers =====
  flagSrc(code: string) { return `assets/flags/africa/${code.toLowerCase()}.svg`; }

  filterCountries() {
    const q = (this.countryQuery || '').toLowerCase().trim();
    if (!q) {
      this.filteredCountries = this.countries;
      return;
    }
    this.filteredCountries = this.countries.filter(c =>
      c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
    );
  }

  pickCountry(c: { code: string, name: string, currency?: string }) {
    this.chosenCountry = c;
    this.countryQuery = '';
    this.filteredCountries = this.countries;
    this.showAll = false;
  }

  // ===== signup → OTP =====
  async submitSignup() {
    if (this.form.invalid) {
      (await this.toast.create({ message: 'Fill the form', duration: 1200 })).present();
      this.form.markAllAsTouched();
      return;
    }
    this.maskedEmail = this.mask(this.form.value.email || '');
    this.step = 4;
    this.countdown = 59;
  }
  private mask(e: string) {
    const [u, d] = e.split('@'); if (!u || !d) return e;
    return `${u.slice(0, 4)}******@${d}`;
  }

  // ===== OTP logic =====
  focusNext(next: any, i: number) {
    this.otp[i] = (this.otp[i] || '').toString().slice(0, 1);
    if (this.otp[i]) setTimeout(() => next?.setFocus?.(), 0);
    this.onOtpChange();
  }
  onOtpChange() { this.otpFilled = this.otp.every(x => (x || '').length === 1); }
  async verifyEmail() {
    (await this.toast.create({ message: 'Email verified', duration: 900 })).present();
    this.step = 5;
  }

  // ===== reason =====
  skipReason() { this.reason = ''; this.next(); }

  // ===== PIN =====
  pinStep(next: any, _idx: number) {
    setTimeout(() => next?.setFocus?.(), 0);
    // You can capture digits into this.pin if you want strict compare
  }
  pinDone() { }

  goConfirm() { this.pinConfirm = ''; this.step = 7; }
  cStep(next: any, _idx: number) {
    setTimeout(() => next?.setFocus?.(), 0);
    // You can capture confirm digits into this.pinConfirm
  }
  async confirmPin() { }

  

  later() { this.goConfirm(); }

  // ===== finish =====
  async finish() {
    await this.ob.setDone(true);
    (await this.toast.create({ message: 'All set 🎉', duration: 900 })).present();
    this.router.navigateByUrl('/tabs/tab1', { replaceUrl: true });
  }

  err(name: string) {
    const c = this.form.get(name);
    return !!(c && c.touched && c.invalid);
  }
}
