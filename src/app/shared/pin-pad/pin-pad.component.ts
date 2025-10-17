import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-pin-pad',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './pin-pad.component.html',
  styleUrls: ['./pin-pad.component.scss'],
})
export class PinPadComponent {
  @Input() length = 4;
  @Input() title = 'Enter your current PIN';
  @Input() subtitle = 'Enter your existing 4-digit code';
  @Input() masked = true;                // show • rather than digits
  @Input() continueText = 'Continue';
  @Input() showHeaderBack = true;

  @Output() back = new EventEmitter<void>();
  @Output() change = new EventEmitter<string>();
  @Output() complete = new EventEmitter<string>();
  @Output() continue = new EventEmitter<string>();

  pin = '';

  get boxes(): (string | null)[] {
    const arr = new Array(this.length).fill(null);
    for (let i = 0; i < this.pin.length && i < this.length; i++) {
      arr[i] = this.pin[i];
    }
    return arr;
  }

  press(d: string) {
    if (this.pin.length >= this.length) return;
    this.pin += d;
    this.change.emit(this.pin);
    if (this.pin.length === this.length) {
      this.complete.emit(this.pin);
    }
  }

  backspace() {
    if (!this.pin) return;
    this.pin = this.pin.slice(0, -1);
    this.change.emit(this.pin);
  }

  clear() {
    this.pin = '';
    this.change.emit(this.pin);
  }

  onContinue() {
    if (this.pin.length === this.length) {
      this.continue.emit(this.pin);
    }
  }
}
