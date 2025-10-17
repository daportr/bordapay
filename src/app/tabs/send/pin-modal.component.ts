import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';

type PinForm = FormGroup<{ pin: FormControl<string> }>;

@Component({
  standalone: true,
  selector: 'app-pin-modal',
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
  template: `
<ion-header>
  <ion-toolbar>
    <ion-title>{{ title || 'Enter PIN' }}</ion-title>
    <ion-buttons slot="end">
      <ion-button fill="clear" (click)="dismiss()">Close</ion-button>
    </ion-buttons>
  </ion-toolbar>
</ion-header>

<ion-content class="ion-padding">
  <form [formGroup]="form" (ngSubmit)="$event.preventDefault()">
    <ion-item fill="outline">
      <ion-label position="stacked">PIN</ion-label>
      <ion-input type="password" inputmode="numeric" maxlength="6" formControlName="pin" placeholder="••••"></ion-input>
    </ion-item>
    <ion-button expand="block" [disabled]="form.invalid" (click)="ok()">Confirm</ion-button>
  </form>
</ion-content>
  `,
})
export class PinModalComponent {
  @Input() title?: string;
  form: PinForm = new FormGroup({ pin: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(4)] })});

  constructor(private modalCtrl: ModalController) {}

  dismiss() { this.modalCtrl.dismiss(); }
  ok() {
    if (this.form.valid) this.modalCtrl.dismiss({ pin: this.form.controls.pin.value }, 'ok');
  }
}
