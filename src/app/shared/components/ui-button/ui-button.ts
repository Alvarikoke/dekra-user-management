import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-ui-button',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  templateUrl: './ui-button.html',
  styleUrls: ['./ui-button.scss']
})
export class UiButtonComponent {
  
  @Input() label: string = 'Button';
  @Input() color: 'primary' | 'accent' | 'warn' | 'plain' = 'primary';
  @Input() disabled: boolean = false;
  @Input() type: string = 'button';

  @Output() onClick = new EventEmitter<void>();

  handleClick() {
    if (!this.disabled) {
      this.onClick.emit();
    }
  }
}