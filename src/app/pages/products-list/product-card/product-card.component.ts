import { Component, inject, input } from '@angular/core';
import { Product } from '../products-list.component';
import { CartService } from '../../../services/cart.service';
import { PrimaryButtonComponent } from '../../../components/primary-button/primary-button.component';

@Component({
  selector: 'app-product-card',
  imports: [PrimaryButtonComponent],
  template: `
    <div class="card">
      <div class="image-box">
        <img [src]="product().image" class="product-img" />
      </div>

      <div class="info">
        <span class="title">{{ product().title }}</span>
        <span class="price">{{ '$' + product().price }}</span>

        <app-primary-button
          (btnClicked)="cartService.addToCart(product())"
          class="add-btn"
          label="Add to Cart"
        />
      </div>

      <span
        class="stock"
        [class.in-stock]="product().stock"
        [class.out-stock]="!product().stock"
      >
        @if (product().stock) {
          {{ product().stock }} left
        } @else {
          Out of stock
        }
      </span>
    </div>
  `,
  styles: [`
    /* bg-white shadow-md border rounded-xl p-6 flex flex-col gap-6 relative */
    .card {
      background-color: white;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      position: relative;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    /* mx-auto */
    .image-box {
      margin-left: auto;
      margin-right: auto;
    }

    /* w-[200px] h-[100px] object-contain */
    .product-img {
      width: 200px;
      height: 100px;
      object-fit: contain;
    }

    /* flex flex-col */
    .info {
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

    /* mt-3 */
    .add-btn {
      margin-top: 12px;
    }

    /* absolute top-2 right-3 text-sm font-bold */
    .stock {
      position: absolute;
      top: 8px;          /* top-2 */
      right: 12px;       /* right-3 */
      font-size: 0.875rem; /* text-sm */
      font-weight: 700;
    }

    /* text-green-500 */
    .in-stock {
      color: #22c55e;
    }

    /* text-red-500 */
    .out-stock {
      color: #ef4444;
    }
  `],
})
export class ProductCardComponent {
  cartService = inject(CartService);
  product = input.required<Product>();
}
