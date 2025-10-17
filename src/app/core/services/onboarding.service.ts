import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

const KEY = 'onboarding_done_v1';

@Injectable({ providedIn: 'root' })
export class OnboardingService {
  async isDone(): Promise<boolean> {
    const { value } = await Preferences.get({ key: KEY });
    return value === '1';
  }
  async setDone(done = true) {
    await Preferences.set({ key: KEY, value: done ? '1' : '0' });
  }
}
