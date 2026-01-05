import { Component, computed, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { RouterLink } from '@angular/router';
import { PrimaryButtonComponent } from '../primary-button/primary-button.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [PrimaryButtonComponent, RouterLink],
  template: `
    <div class="header-box">
      <button class="logo-btn" routerLink="/">My Store</button>
      <app-primary-button label="{{ cartLabel() }}" routerLink="/cart" />
    </div>
  `,
  styles: [`
    /* bg-slate-100 px-4 py-3 shadow-md flex justify-between items-center */

    .header-box {
      background-color: #1d5c9bff;       /* bg-slate-100 */
      padding: 12px 16px;              /* py-3 px-4 */
      box-shadow: 0 4px 6px rgba(98, 95, 95, 0.1);  /* shadow-md */
      
      display: flex;                   /* flex */
      justify-content: space-between;  /* justify-between */
      align-items: center;             /* items-center */
    }

    /* text-2xl */
    .logo-btn {
      font-size: 1.5rem;
      font-weight: 600;
      background: none;
      border: none;
      cursor: pointer;
    }
  `],
})
export class HeaderComponent {
  cartService = inject(CartService);

  cartLabel = computed(() => `Cart (${this.cartService.cart().length})`);
}
