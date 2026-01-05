import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  template: `
    <button class="primary-btn" (click)="btnClicked.emit()">
      <span class="btn-text">{{ label }}</span>
    </button>
  `,
  styles: [`
    /* bg-blue-500 text-white w-full border px-5 py-2 rounded-xl shadow-md hover:opacity-90 */

    .primary-btn {
      background-color: #2ae3ceff;          /* blue-500 */
      color: white;                       /* text-white */
      width: 100%;                        /* w-full */
      border: 1px solid #3bf0f6ff;          /* border */
      padding: 8px 20px;                  /* py-2 px-5 */
      border-radius: 12px;                /* rounded-xl */
      box-shadow: 0 4px 6px rgba(0,0,0,0.1); /* shadow-md */
      cursor: pointer;
      transition: opacity 0.2s ease;
    }

    .primary-btn:hover {
      opacity: 0.9;                       /* hover:opacity-90 */
    }

    /* text-md */
    .btn-text {
      font-size: 1rem;
    }
  `],
})
export class PrimaryButtonComponent {
  @Input() label: string = '';
  @Output() btnClicked = new EventEmitter<void>();
}
