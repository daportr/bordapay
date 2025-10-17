// src/app/core/guards/locked.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { IdleService } from '../services/idle.service';

export const lockedGuard: CanActivateFn = () => {
  const idle = inject(IdleService);
  return idle.locked$.value ? false : true;
};
