
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Authentication } from './services/authentication';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public auth = inject(Authentication);
  private router = inject(Router);

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
