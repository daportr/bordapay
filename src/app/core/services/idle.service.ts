import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

type Listener = (ev: Event) => void;

@Injectable({ providedIn: 'root' })
export class IdleService {
  /** ms of inactivity before locking */
  timeout = 100_0000;

  /** Emits true when the app is locked */
  readonly locked$ = new BehaviorSubject<boolean>(false);

  private t?: any;
  private started = false;
  private listeners: Array<[keyof DocumentEventMap, Listener]> = [];

  constructor(private zone: NgZone) {}

  start() {
    if (this.started) return;
    this.started = true;

    // Listen to common user interactions
    const events: (keyof DocumentEventMap)[] = [
      'click', 'touchstart', 'keydown', 'mousemove', 'scroll', 'wheel'
    ];

    this.zone.runOutsideAngular(() => {
      for (const e of events) {
        const h: Listener = () => this.touch();
        document.addEventListener(e, h, { passive: true, capture: true });
        this.listeners.push([e, h]);
      }
    });

    this.resetTimer();
  }

  stop() {
    if (!this.started) return;
    this.started = false;
    this.clearTimer();
    for (const [e, h] of this.listeners) {
      document.removeEventListener(e, h, { capture: true } as any);
    }
    this.listeners = [];
  }

  /** User interaction occurred */
  touch() {
    if (this.locked$.value) return; // ignore while locked
    this.resetTimer();
  }

  /** Immediately lock (e.g., when app goes to background) */
  lockNow() {
    this.clearTimer();
    if (!this.locked$.value) this.locked$.next(true);
  }

  /** Unlock from lock screen */
  unlock() {
    if (this.locked$.value) {
      this.locked$.next(false);
      this.resetTimer();
    }
  }

  private resetTimer() {
    this.clearTimer();
    this.t = setTimeout(() => {
      this.zone.run(() => this.locked$.next(true));
    }, this.timeout);
  }

  private clearTimer() {
    if (this.t) {
      clearTimeout(this.t);
      this.t = undefined;
    }
  }
}
