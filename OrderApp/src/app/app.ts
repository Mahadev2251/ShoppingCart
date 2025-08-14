import { Component, signal } from '@angular/core';
import { ItemComponent } from './item-component/item-component';
import { JsonPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ItemComponent, JsonPipe, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('OrderApp');

  // string data of a customer and his orders
  x = '{"CustomerName": "John Limbuche", "items": [ \
    { "name": "Item 1", "price": 100 }, \
    { "name": "Item 2", "price": 200 }, \
    { "name": "Item 3", "price": 300 } \
  ], "total": 3, "totalPrice": 600}';

  // parse the string into an object
  items = JSON.parse(this.x);
}
