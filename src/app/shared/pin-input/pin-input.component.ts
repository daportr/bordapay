import { CommonModule } from '@angular/common';
import {
  Component, forwardRef, Input, Output, EventEmitter,
  ViewChildren, QueryList, CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { IonInput } from '@ionic/angular/standalone';

@Component({
  selector: 'app-pin-input',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './pin-input.component.html',
  styleUrls: ['./pin-input.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => PinInputComponent),
    multi: true
  }]
})
export class PinInputComponent implements ControlValueAccessor {
  @Input() length = 4;
  @Input() masked = true; // password-style dots
  @Output() complete = new EventEmitter<string>();

  @ViewChildren(IonInput) inputs!: QueryList<IonInput>;

  values: string[] = [];

  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};

  ngOnInit() {
    this.values = Array(this.length).fill('');
  }
  get boxes() { return Array(this.length); }

  // ===== ControlValueAccessor =====
  writeValue(v: string | null): void {
    this.values = Array(this.length).fill('');
    if (v) {
      v.toString().slice(0, this.length).split('').forEach((ch, i) => this.values[i] = ch);
    }
  }
  registerOnChange(fn: any): void { this.onChange = fn; }
  registerOnTouched(fn: any): void { this.onTouched = fn; }
  setDisabledState?(isDisabled: boolean): void {
    this.inputs?.forEach(i => i.disabled = isDisabled);
  }

  // ===== Events =====
  onInput(ev: any, idx: number) {
    const raw = (ev?.detail?.value ?? ev?.target?.value ?? '').toString();
    const val = raw.slice(-1).replace(/\D/g, '');
    this.values[idx] = val;

    // propagate value
    const joined = this.values.join('');
    this.onChange(joined);
    this.onTouched();

    // move focus forward
    if (val && idx < this.length - 1) {
      const next = this.inputs.get(idx + 1);
      next?.setFocus();
    }

    // emit when all filled
    if (this.values.every(v => v.length === 1)) {
      this.complete.emit(joined);
    }
  }

  onKey(ev: KeyboardEvent, idx: number) {
    if (ev.key === 'Backspace') {
      if (this.values[idx]) {
        // clear current
        this.values[idx] = '';
        this.onChange(this.values.join(''));
        return;
      }
      // move back if empty
      if (idx > 0) {
        const prev = this.inputs.get(idx - 1);
        prev?.setFocus();
        this.values[idx - 1] = '';
        this.onChange(this.values.join(''));
      }
    }
  }
}
