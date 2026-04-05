import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface UiDataCardRow {
  label: string;
  value: string;
}

@Component({
  selector: 'app-ui-data-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ui-data-card.html',
  styleUrls: ['./ui-data-card.scss']
})
export class UiDataCardComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() description = '';
  @Input() statusLabel = '';
  @Input() statusInactive = false;
  @Input() rows: UiDataCardRow[] = [];
}