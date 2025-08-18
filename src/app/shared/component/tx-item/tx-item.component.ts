import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-tx-item',
  templateUrl: './tx-item.component.html',
  styleUrls: ['./tx-item.component.scss'],
  standalone: true,
  imports: []
})
export class TxItemComponent {
  @Input() tx!: { title:string; subtitle:string; amount:number; currency:string; type:'bill'|'airtime'|'transfer' };
  get icon(){ return this.tx.type==='bill' ? 'flash-outline' : this.tx.type==='airtime' ? 'paper-plane-outline' : 'swap-horizontal-outline'; }
  get iconBg(){ return this.tx.type==='bill' ? '#3ddc84' : this.tx.type==='airtime' ? '#0a64ff' : '#ffc107'; }
}
