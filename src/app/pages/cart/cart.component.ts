import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { CartItemComponent } from './cart-item/cart-item.component';
import { OrderSummaryComponent } from './order-summary/order-summary.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CartItemComponent, OrderSummaryComponent],
  template: `
    <div class="cart-container">
      <h2 class="title">Shopping cart</h2>

      <ng-container *ngFor="let item of cartService.cart(); trackBy: trackById">
        <app-cart-item [item]="item"></app-cart-item>
      </ng-container>

      <app-order-summary></app-order-summary>
    </div>
  `,
  styles: [`
    /* p-6 flex flex-col gap-4 */
    .cart-container {
      padding: 24px;          /* p-6 */
      display: flex;          /* flex */
      flex-direction: column; /* flex-col */
      gap: 16px;              /* gap-4 */
    }

    /* text-2xl */
    .title {
      font-size: 1.5rem;
      margin: 0;
      font-weight: 600;
    }
  `],
})
export class CartComponent {
  cartService = inject(CartService);

  trackById(index: number, item: { id: unknown }) {
    return item.id;
  }
}
