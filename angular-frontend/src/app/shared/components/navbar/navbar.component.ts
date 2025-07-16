import { Component, OnInit, HostListener } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: []
})
export class NavbarComponent implements OnInit {
  isUserMenuOpen = false;
  isMobileMenuOpen = false;

  constructor(private router: Router) { }

  ngOnInit(): void {}

  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;

    // Cerrar user menu
    if (
      this.isUserMenuOpen &&
      !target.closest('.user-menu-container') &&
      !target.closest('.user-menu-toggle')
    ) {
      this.isUserMenuOpen = false;
    }

    // Cerrar mobile menu
    if (
      this.isMobileMenuOpen &&
      !target.closest('.mobile-menu-container') &&
      !target.closest('.mobile-menu-toggle')
    ) {
      this.isMobileMenuOpen = false;
    }
  }
}
