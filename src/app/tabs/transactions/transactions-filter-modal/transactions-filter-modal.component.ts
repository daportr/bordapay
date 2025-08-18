import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

export type TxFilters = {
  currency: string;
  direction: '' | 'credit' | 'debit';
  from: string | null;
  to: string | null;
};

type FiltersForm = FormGroup<{
  currency: FormControl<string>;
  direction: FormControl<'' | 'credit' | 'debit'>;
  from: FormControl<string | null>;
  to: FormControl<string | null>;
}>;

@Component({
  selector: 'app-transactions-filter-modal',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
  templateUrl: './transactions-filter-modal.component.html',
  styleUrls: ['./transactions-filter-modal.component.scss'],
})
export class TransactionsFilterModalComponent {
  @Input() initial!: TxFilters;

  currencies = ['NGN', 'USD', 'RWF', 'KES', 'GHS'];
  directions = [
    { label: 'All', value: '' as const },
    { label: 'Credit', value: 'credit' as const },
    { label: 'Debit', value: 'debit' as const },
  ];

  form: FiltersForm;

  constructor(private fb: FormBuilder, private modalCtrl: ModalController) {
    this.form = this.fb.group({
      currency: new FormControl('', { nonNullable: true }),
      direction: new FormControl<'' | 'credit' | 'debit'>('', { nonNullable: true }),
      from: new FormControl<string | null>(null),
      to: new FormControl<string | null>(null),
    });
  }

  ionViewWillEnter() {
    if (this.initial) {
      this.form.patchValue(this.initial);
    }
  }

  dismiss(role: 'cancel' | 'reset' | 'apply' = 'cancel') {
    if (role === 'apply') {
      const filters = this.form.getRawValue();
      this.modalCtrl.dismiss({ filters }, 'apply');
    } else if (role === 'reset') {
      this.form.reset({ currency: '', direction: '', from: null, to: null });
      this.modalCtrl.dismiss(undefined, 'reset');
    } else {
      this.modalCtrl.dismiss();
    }
  }
}
