import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [UiButtonComponent],
  templateUrl: './not-found.html',
  styleUrls: ['./not-found.scss']
})
export class NotFoundComponent {

  constructor(
    private router: Router
  ) { }

  goHome() {
    this.router.navigate(['/login']);
  }

}