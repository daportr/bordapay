import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

const KEY = 'bordapay_footprints_v1';

export type FootprintEventType = 'visit' | 'transaction';

export interface FootprintEntry {
  code: string;            // ISO-2 lower (e.g. 'ng', 'rw')
  name: string;            // Human name (e.g. 'Nigeria')
  count: number;           // total events
  lastAt: string;          // ISO date of last event
  types: Record<FootprintEventType, number>; // count by type
}

@Injectable({ providedIn: 'root' })
export class FootprintService {
  private cache: Record<string, FootprintEntry> | null = null;

  /** Resolve ISO-2 -> country name (extend as needed) */
  private countryName(code: string): string {
    const map: Record<string,string> = {
      ng: 'Nigeria', rw: 'Rwanda', ke: 'Kenya', gh: 'Ghana', us: 'United States',
      gb: 'United Kingdom', za: 'South Africa', tz: 'Tanzania', ug: 'Uganda',
      cm: 'Cameroon', ci: 'Côte d’Ivoire', sn: 'Senegal', dz: 'Algeria',
      eg: 'Egypt', ma: 'Morocco', ao: 'Angola', mz: 'Mozambique', et: 'Ethiopia',
      // add more as you go
    };
    return map[code.toLowerCase()] ?? code.toUpperCase();
  }

  private async load(): Promise<Record<string, FootprintEntry>> {
    if (this.cache) return this.cache;
    const { value } = await Preferences.get({ key: KEY });
    this.cache = value ? JSON.parse(value) : {};
    return this.cache!;
  }

  private async save() {
    if (!this.cache) return;
    await Preferences.set({ key: KEY, value: JSON.stringify(this.cache) });
  }

  /** Record an event (call this when user transacts or we detect location) */
  async record(code: string, type: FootprintEventType = 'transaction', at: Date = new Date()) {
    const c = (code || '').toLowerCase();
    if (!c) return;
    const db = await this.load();
    const existing = db[c];
    const nowIso = at.toISOString();
    if (!existing) {
      db[c] = {
        code: c,
        name: this.countryName(c),
        count: 1,
        lastAt: nowIso,
        types: { visit: 0, transaction: 0 }
      };
      db[c].types[type] = 1;
    } else {
      existing.count += 1;
      existing.lastAt = nowIso;
      existing.types[type] = (existing.types[type] ?? 0) + 1;
    }
    await this.save();
  }

  /** List as array, newest first */
  async list(): Promise<FootprintEntry[]> {
    const db = await this.load();
    return Object.values(db).sort((a, b) => b.lastAt.localeCompare(a.lastAt));
  }

  async clear() {
    this.cache = {};
    await Preferences.remove({ key: KEY });
  }
}
