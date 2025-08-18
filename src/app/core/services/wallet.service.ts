import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class WalletService {
  getRecent(){
    return [
      { title:'Payment', subtitle:'Electricity', amount:-16200, currency:'NGN', type:'bill' },
      { title:'Canal+ subscription', subtitle:'Payment', amount:-12000, currency:'NGN', type:'bill' },
      { title:'Airtime', subtitle:'Payment', amount:-1200, currency:'NGN', type:'airtime' },
    ];
  }
}
