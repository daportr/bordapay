import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Replace with real API call
  async login(identifier: string, password: string, remember = false): Promise<{ ok: boolean; token?: string; }> {
    // demo delay
    await new Promise(r => setTimeout(r, 700));
    const ok = identifier?.length > 3 && password === '1234'; // demo rule
    return ok ? { ok: true, token: 'demo-token' } : { ok: false };
  }
}
