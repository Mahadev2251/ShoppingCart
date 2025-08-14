import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-item-component',
  imports: [CurrencyPipe],
  templateUrl: './item-component.html',
  styleUrl: './item-component.css'
})
export class ItemComponent {
  @Input() itemName: string = 'item1';
  @Input() itemPrice: number = 0;
}