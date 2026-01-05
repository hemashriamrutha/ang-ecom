import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `
    <button class="normal-btn" (click)="onClick()">
      <span class="text-md">{{ label }}</span>
    </button>
  `,
  styles: [`
    .normal-btn {
      color: black;
      width: 100%;
      padding: 8px 20px;        /* px-5 py-2 */
      border-radius: 12px;      /* rounded-xl */
      background-color: white;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1); /* shadow-md */
      transition: background-color 0.2s ease;
    }

    .normal-btn:hover {
      background-color: #7da2d2ff; /* hover:bg-slate-200 */
    }

    .text-md {
      font-size: 1rem;
    }
  `]
})
export class ButtonComponent {
  @Input() label: string = 'Click Me';
  @Output() btnClicked = new EventEmitter<void>();

  onClick(): void {
    this.btnClicked.emit();
  }
}
