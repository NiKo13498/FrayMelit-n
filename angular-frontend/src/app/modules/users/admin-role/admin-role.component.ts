import { Component, HostListener } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-role',
  standalone: true,
  imports: [CommonModule, TitleCasePipe, FormsModule],
  templateUrl: './admin-role.component.html',
  styleUrls: []
})
export class AdminRoleComponent {
  private _selectedSection: string = 'reservas';
  get selectedSection(): string {
    return this._selectedSection;
  }
  set selectedSection(value: string) {
    this._selectedSection = value;
    this.isMenuOpen = false;
  }

  private _selectedCartaSubsection: string = 'la_obertura';
  get selectedCartaSubsection(): string {
    return this._selectedCartaSubsection;
  }
  set selectedCartaSubsection(value: string) {
    this._selectedCartaSubsection = value;
    this.isMenuOpen = false;
  }

  isMenuOpen: boolean = false;

  selectedPostIndex: number | null = 0;
  selectedMensajeIndex: number | null = 0;
  nuevoMensaje: string = '';

  reservas = [
    { fecha: '25/07/2025', hora: '21:00', comensales: 2, mesa: 4, nombre: 'Manolo Jiménez', telefono: '654789326' },
    { fecha: '10/07/2025', hora: '13:40', comensales: 2, mesa: 5, nombre: 'Eugenia Silva', telefono: '659328712' },
    { fecha: '09/07/2025', hora: '14:00', comensales: 3, mesa: 1, nombre: 'Fermín Trujillo', telefono: '600112233' }
  ];

  usuarios = [
    { nombre: 'Cristiano Romualdo', email: 'cr7@fraymeliton.com', rol: 'admin' },
    { nombre: 'Felipe Brioso', email: 'felipe@fraymeliton.com', rol: 'usuario' },
    { nombre: 'Eva Fernández', email: 'eva@fraymeliton.com', rol: 'usuario' },
    { nombre: 'Encarnita de Asís', email: 'encarna@fraymeliton.com', rol: 'usuario' }
  ];

  mensajes = [
    {
      nombre: 'Manuel Rodríguez',
      conversacion: [
        { autor: 'cliente', texto: 'Buenas tardes, me gustaría saber si su menú es apto para celíacos.' },
        { autor: 'admin', texto: 'Buenos días, he de decirle que aquí no se acepta gente rara. Un saludo.' }
      ]
    },
    {
      nombre: 'Eustaquio Pérez',
      conversacion: [
        { autor: 'cliente', texto: '¿Tenéis opciones vegetarianas?' }
      ]
    },
    {
      nombre: 'Encarnita de Asís',
      conversacion: [
        { autor: 'cliente', texto: 'Reservé para el sábado, ¿me lo podéis confirmar?' }
      ]
    }
  ];

  platosCarta: { [clave: string]: any[] } = {
    la_obertura: [
      { nombre: 'Ensaladilla con atún marinado y huevo frito', traduccion: 'Tuna salad with marinated tuna and fried egg', precio: '7,80€' },
      { nombre: 'Hojaldre invertido con sardina ahumada y guacamole', traduccion: 'Inverted puff pastry with smoked sardine and guacamole', precio: '3,90€' },
      { nombre: 'Zamburiña gratinada con Alioli de albahaca (Mínimo 2 unidades)', traduccion: 'Zamburiña au gratin with basil aioli (Minimum 2 units)', precio: '3,00€ / Uds.' },
      { nombre: 'Buñuelos de bacalao con Alioli de membrillo (Mínimo 3 unidades)', traduccion: 'Codfish fritters with quince aioli (Minimum 3 units)', precio: '2,00€ / Uds.' },
      { nombre: 'Croquetas de la abuela', traduccion: 'Grandma\'s croquettes', precio: '6,00€ / 4 Uds' },
      { nombre: 'Flor de alcachofa a la plancha con foie y lascas de parmesano con AOVE', traduccion: 'Grilled artichoke flower with foie gras and parmesan slices with EVOO', precio: '7,00€' }
    ],
    los_recitativos: [
      { nombre: 'Sopa de cebolla gratinada', traduccion: 'Gratinated onion soup', precio: '5,50€' },
      { nombre: 'Ravioli de boletus con crema de trufa', traduccion: 'Porcini ravioli with truffle cream', precio: '9,20€' },
      { nombre: 'Huevos a baja temperatura con crema de patata', traduccion: 'Low-temperature eggs with potato cream', precio: '6,50€' }
    ],
    las_arias: [
      { nombre: 'Cordero confitado con hierbas provenzales', traduccion: 'Confit lamb with Provencal herbs', precio: '15,00€' },
      { nombre: 'Bacalao al pil-pil', traduccion: 'Codfish in garlic emulsion', precio: '14,50€' },
      { nombre: 'Risotto de setas y parmesano', traduccion: 'Mushroom and parmesan risotto', precio: '12,90€' }
    ],
    coro: [
      { nombre: 'Ensalada de burrata con pesto y tomates secos', traduccion: 'Burrata salad with pesto and sun-dried tomatoes', precio: '8,90€' },
      { nombre: 'Verduras salteadas al wok con soja y sésamo', traduccion: 'Wok sautéed vegetables with soy and sesame', precio: '7,50€' }
    ],
    duos_trios: [
      { nombre: 'Tabla de quesos artesanos (para compartir)', traduccion: 'Artisan cheese platter (to share)', precio: '13,00€' },
      { nombre: 'Tartar de atún rojo con aguacate', traduccion: 'Red tuna tartare with avocado', precio: '11,50€' }
    ],
    interludios: [
      { nombre: 'Sorbete de mojito', traduccion: 'Mojito sorbet', precio: '4,00€' },
      { nombre: 'Granizado de sandía y lima', traduccion: 'Watermelon and lime slush', precio: '3,80€' }
    ],
    finale: [
      { nombre: 'Coulant de chocolate con helado de vainilla', traduccion: 'Chocolate coulant with vanilla ice cream', precio: '6,50€' },
      { nombre: 'Tarta de queso al horno', traduccion: 'Baked cheesecake', precio: '5,90€' },
      { nombre: 'Helado de mango y maracuyá', traduccion: 'Mango and passion fruit ice cream', precio: '4,20€' }
    ]
  };

  blog = [
    {
      titulo: 'Los secretos detrás de nuestros platos',
      resumen: 'Ingredientes de temporada y proveedores locales que marcan la diferencia.',
      imagen: ''
    },
    {
      titulo: '5 razones para visitar Fray Melitón',
      resumen: 'Desde el ambiente hasta nuestra carta innovadora, descubre por qué somos únicos.',
      imagen: ''
    },
    {
      titulo: 'La experiencia de comer en el corazón de la tradición',
      resumen: 'Una mezcla de sabor, historia y hospitalidad andaluza.',
      imagen: ''
    }
  ];

  get cartaKeys(): string[] {
    return Object.keys(this.platosCarta);
  }

  formatCartaTitle(clave: string): string {
    return clave.replace('_', ' ').toUpperCase();
  }

  enviarMensaje() {
    if (this.selectedMensajeIndex !== null && this.nuevoMensaje.trim() !== '') {
      this.mensajes[this.selectedMensajeIndex].conversacion.push({
        autor: 'admin',
        texto: this.nuevoMensaje
      });
      this.nuevoMensaje = '';
    }
  }

  onImagenSeleccionada(event: any) {
    const archivo = event.target.files[0];
    const index = this.selectedPostIndex;
    if (archivo && index !== null) {
      const lector = new FileReader();
      lector.onload = () => {
        this.blog[index].imagen = lector.result as string;
      };
      lector.readAsDataURL(archivo);
    }
  }

  eliminarImagen() {
    const index = this.selectedPostIndex;
    if (index !== null) {
      this.blog[index].imagen = '';
    }
  }

  // Detectar clic fuera del menú y cerrarlo
  @HostListener('document:click', ['$event'])
  onClickFueraDelMenu(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const menu = document.querySelector('aside');
    const botonHamburguesa = document.querySelector('button.md\\:hidden');

    if (
      this.isMenuOpen &&
      menu &&
      !menu.contains(target) &&
      botonHamburguesa &&
      !botonHamburguesa.contains(target)
    ) {
      this.isMenuOpen = false;
    }
  }
}
