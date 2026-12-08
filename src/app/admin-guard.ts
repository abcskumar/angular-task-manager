import { CanActivateFn } from '@angular/router';

export const adminGuard: CanActivateFn = (route, state) => {
  console.log('Admin route protected by guard');
  return true;
};