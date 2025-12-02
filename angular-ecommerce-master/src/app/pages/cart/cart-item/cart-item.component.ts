import { Component, inject, Input } from '@angular/core';
import { Product } from '../../products-list/products-list.component';
import { ButtonComponent } from '../../../components/button/button.component';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div class="cart-box">
      <img [src]="item.image" class="cart-img" />

      <div class="details">
        <span class="title">{{ item.title }}</span>
        <span class="price">{{ '$' + item.price }}</span>
      </div>

      <div class="spacer"></div>

      <app-button
        label="Remove"
        (btnClicked)="cartService.removeFromCart(item)"
      />
    </div>
  `,
  styles: [`
    /* bg-white shadow-md border rounded-xl p-6 flex gap-4 items-center */
    .cart-box {
      background-color: white;
      border: 1px solid #e5e7eb;              /* neutral border */
      border-radius: 12px;                    /* rounded-xl */
      padding: 24px;                          /* p-6 */
      display: flex;                          /* flex */
      align-items: center;                    /* items-center */
      gap: 16px;                              /* gap-4 */
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);  /* shadow-md */
    }

    /* w-[50px] h-[50px] object-contain */
    .cart-img {
      width: 50px;
      height: 50px;
      object-fit: contain;
    }

    /* flex flex-col */
    .details {
      display: flex;
      flex-direction: column;
    }

    /* text-md font-bold */
    .title {
      font-size: 1rem;
      font-weight: 700;
    }

    /* text-sm */
    .price {
      font-size: 0.875rem;
    }

    /* flex-1 */
    .spacer {
      flex: 1;
    }
  `],
})
export class CartItemComponent {
  @Input({ required: true }) item!: Product;

  cartService = inject(CartService);
}
