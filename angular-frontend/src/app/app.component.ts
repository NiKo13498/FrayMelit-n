import { Component, signal } from '@angular/core'; // Importa Component para definir el componente y signal para crear variables reactivas
import { Router, NavigationEnd, RouterOutlet } from '@angular/router'; // Importa Router para navegar, NavigationEnd para detectar cambios de ruta y RouterOutlet para renderizar vistas
import { NavbarComponent } from './shared/components/navbar/navbar.component'; // Importa el componente Navbar para incluirlo condicionalmente
import { FooterComponent } from './shared/components/footer/footer.component'; // Importa el componente Footer para incluirlo condicionalmente
import { NgIf } from '@angular/common';  // <-- Importa NgIf


@Component({


  selector: 'app-root', // Selector HTML del componente raíz
  standalone: true, // Marca este componente como standalone (no depende de NgModule)
  imports: [RouterOutlet, NavbarComponent, FooterComponent, NgIf], // Importa los componentes y módulos necesarios para su HTML
  templateUrl: './app.component.html', // Ruta del archivo HTML asociado al componente
  styleUrls: ['./app.component.css'] // Ruta del archivo de estilos del componente


})
export class AppComponent {
  currentUrl = signal(''); // Crea una señal reactiva para almacenar la URL actual

  constructor(private router: Router) { // Inyecta el Router para escuchar eventos de navegación
    this.router.events.subscribe(event => { // Escucha los cambios de navegación
      if (event instanceof NavigationEnd) { // Solo reacciona cuando la navegación ha finalizado
        this.currentUrl.set(event.urlAfterRedirects); // Actualiza la señal con la URL final después de redirecciones
      }
    });
  }

    isAdminRoute(): boolean {
    const current = this.currentUrl();
    return current.startsWith('/admin');
  }

}
