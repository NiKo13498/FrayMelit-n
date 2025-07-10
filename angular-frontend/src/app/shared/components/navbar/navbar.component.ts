import { Component, OnInit, HostListener } from '@angular/core';
import { Router, RouterLink} from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'] 
})
export class NavbarComponent implements OnInit {

  // Propiedad para Visibilidad del boton del muñequito
  isUserMenuOpen: boolean = false; // Al inicio esta cerrado

  // Propiedad para visibilidad del menú hamburguesa en móvil
  isMobileMenuOpen: boolean = false;

  // Habra que controlar si ya esta logado el usuario para cambiar los botones
  // isLoggedIn: boolean = false;
  // vendra del authentication service.

  constructor(private router: Router) { } // Inject the Router service

  ngOnInit(): void {
    // controlar login - authService
    // this.authService.isLoggedIn$.subscribe(status => this.isLoggedIn = status);
  }

  // Method to toggle the user menu's visibility (muñequito)
  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  // Method to toggle the mobile menu's visibility (hamburguesa)
  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  // Cierra el menu de usuario haciendo click en cualquier parte
  @HostListener('document:click', ['$event'])
  onClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (this.isUserMenuOpen && !target.closest('.user-menu-container') && !target.closest('.user-menu-toggle')) {
      this.isUserMenuOpen = false;
    }
  }

}