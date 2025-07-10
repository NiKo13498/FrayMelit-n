import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [ CommonModule ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
   isUserMenuOpen = false;

  toggleUserMenu() {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }
}

/*
import { Component, OnInit, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'] 
})
export class NavbarComponent implements OnInit {

  // Propiedad para Visibilidad del boton
  isUserMenuOpen: boolean = false; // Al inicio esta  cerrado

  // Habra que controlar si ya esta logado el usuario para cambiar los botones
  // isLoggedIn: boolean = false;
  // vendra del authentication service.

  constructor(private router: Router) { } // Inject the Router service

  
  ngOnInit(): void {
    // controlar login - authService
    // this.authService.isLoggedIn$.subscribe(status => this.isLoggedIn = status);
  }
    
  // Metodo para controlar la visibilidad.
  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen;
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
*/