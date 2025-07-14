
import { Component } from '@angular/core'; // Importa el decorador Component para definir un componente de Angular
import { CommonModule } from '@angular/common'; // Importa CommonModule para usar directivas como *ngIf y *ngFor en el HTML
import { TitleCasePipe } from '@angular/common'; // Importa el pipe titlecase para transformar texto en el template
import { FormsModule } from '@angular/forms'; // ← Para usar [(ngModel)]

@Component({
  selector: 'app-admin-role', // Nombre del componente (etiqueta HTML personalizada)
  standalone: true, // Indica que este componente es independiente (no necesita NgModule)
  imports: [CommonModule, TitleCasePipe, FormsModule], // Módulos que este componente puede usar en su HTML
  templateUrl: './admin-role.component.html', // Ruta del archivo de plantilla HTML asociado
  styleUrls: ['./admin-role.component.css'] // Ruta del archivo de estilos CSS asociado
})
export class AdminRoleComponent {
  selectedSection: string = 'reservas'; // Variable que indica qué sección está activa en el panel (por defecto: 'reservas')

  selectedPostIndex: number | null = 0; // ← Controla qué post del blog está seleccionado


  reservas = [ // Lista simulada de reservas (para la sección de reservas)
    { fecha: '25/07/2025', hora: '21:00', comensales: 2, mesa: 4, nombre: 'Manolo Jiménez', telefono: '654789326' },
    { fecha: '10/07/2025', hora: '13:40', comensales: 2, mesa: 5, nombre: 'Eugenia Silva', telefono: '659328712' },
    { fecha: '09/07/2025', hora: '14:00', comensales: 3, mesa: 1, nombre: 'Fermín Trujillo', telefono: '600112233' }
  ];

  usuarios = [ // Lista simulada de usuarios (para la sección de usuarios)
    { nombre: 'Cristiano Romualdo', email: 'cr7@fraymeliton.com', rol: 'admin' },
    { nombre: 'Felipe Brioso', email: 'felipe@fraymeliton.com', rol: 'usuario' },
    { nombre: 'Eva Fernández', email: 'eva@fraymeliton.com', rol: 'usuario' },
    { nombre: 'Encarnita de Asís', email: 'encarna@fraymeliton.com', rol: 'usuario' },
  ];

  mensajes = [ // Lista simulada de conversaciones de clientes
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
  selectedMensajeIndex: number | null = 0; // ← Controla qué mensaje está seleccionado
  nuevoMensaje: string = ''; // ← Texto del nuevo mensaje a enviar


  enviarMensaje() {
    if (this.selectedMensajeIndex !== null && this.nuevoMensaje.trim() !== '') {
      this.mensajes[this.selectedMensajeIndex].conversacion.push({
        autor: 'admin',
        texto: this.nuevoMensaje
      });
      this.nuevoMensaje = ''; // ← Vacía el input después de enviar
    }
  }


  onImagenSeleccionada(event: any) { // ← Procesa la imagen adjunta
    const archivo = event.target.files[0];
    const index = this.selectedPostIndex; // ← Copia local del índice
    if (archivo && index !== null) {
      const lector = new FileReader();
      lector.onload = () => {
        this.blog[index].imagen = lector.result as string; // ← Guarda la imagen como base64 en el post seleccionado
      };
      lector.readAsDataURL(archivo);
    }
  }

  eliminarImagen() { // ← Elimina la imagen del post seleccionado
  const index = this.selectedPostIndex;
  if (index !== null) {
    this.blog[index].imagen = ''; // ← Borra la ruta base64
  }
  } 



selectedCartaSubsection: string = 'la_obertura'; // ← Guarda la subcategoría activa


// ← Diccionario con platos por tipo de sección de carta
platosCarta: { [clave: string]: any[] } = {
  la_obertura: [
    { nombre: 'Ensaladilla con atún marinado y huevo frito', traduccion: 'Tuna salad with marinated tuna and fried egg', precio: '7,80€' },
    { nombre: 'Hojaldre invertido con sardina ahumada y guacamole', traduccion: 'Inverted puff pastry with smoked sardine and guacamole', precio: '3,90€' },
    { nombre: 'Zamburiña gratinada con Alioli de albahaca (Mínimo 2 unidades)', traduccion: 'Zamburiña au gratin with basil aioli (Minimum 2 units)', precio: '3,00€ / Uds.' },
    { nombre: 'Buñuelos de bacalao con Alioli de membrillo (Mínimo 3 unidades)', traduccion: 'Codfish fritters with quince aioli (Minimum 3 units)', precio: '2,00€ / Uds.' },
    { nombre: 'Croquetas de la abuela', traduccion: 'Grandma\'s croquettes', precio: '6,00€ / 4 Uds' },
    { nombre: 'Flor de alcachofa a la plancha con foie y lascas de parmesano con AOVE', traduccion: 'Grilled artichoke flower with foie gras and parmesan slices with EVOO', precio: '7,00€' },
  ],
  los_recitativos: [
    { nombre: 'Sopa de cebolla gratinada', traduccion: 'Gratinated onion soup', precio: '5,50€' },
    { nombre: 'Ravioli de boletus con crema de trufa', traduccion: 'Porcini ravioli with truffle cream', precio: '9,20€' },
    { nombre: 'Huevos a baja temperatura con crema de patata', traduccion: 'Low-temperature eggs with potato cream', precio: '6,50€' },
  ],
  las_arias: [
    { nombre: 'Cordero confitado con hierbas provenzales', traduccion: 'Confit lamb with Provencal herbs', precio: '15,00€' },
    { nombre: 'Bacalao al pil-pil', traduccion: 'Codfish in garlic emulsion', precio: '14,50€' },
    { nombre: 'Risotto de setas y parmesano', traduccion: 'Mushroom and parmesan risotto', precio: '12,90€' },
  ],
  coro: [
    { nombre: 'Ensalada de burrata con pesto y tomates secos', traduccion: 'Burrata salad with pesto and sun-dried tomatoes', precio: '8,90€' },
    { nombre: 'Verduras salteadas al wok con soja y sésamo', traduccion: 'Wok sautéed vegetables with soy and sesame', precio: '7,50€' },
  ],
  duos_trios: [
    { nombre: 'Tabla de quesos artesanos (para compartir)', traduccion: 'Artisan cheese platter (to share)', precio: '13,00€' },
    { nombre: 'Tartar de atún rojo con aguacate', traduccion: 'Red tuna tartare with avocado', precio: '11,50€' },
  ],
  interludios: [
    { nombre: 'Sorbete de mojito', traduccion: 'Mojito sorbet', precio: '4,00€' },
    { nombre: 'Granizado de sandía y lima', traduccion: 'Watermelon and lime slush', precio: '3,80€' },
  ],
  finale: [
    { nombre: 'Coulant de chocolate con helado de vainilla', traduccion: 'Chocolate coulant with vanilla ice cream', precio: '6,50€' },
    { nombre: 'Tarta de queso al horno', traduccion: 'Baked cheesecake', precio: '5,90€' },
    { nombre: 'Helado de mango y maracuyá', traduccion: 'Mango and passion fruit ice cream', precio: '4,20€' },
  ],
};




  blog = [ // Lista simulada de posts del blog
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


  isMenuOpen: boolean = false; // ← Controla si el menú está abierto en móvil

// Devuelve las claves de la carta como array
get cartaKeys(): string[] { // ← Para *ngFor en móvil y escritorio
  return Object.keys(this.platosCarta);
}

// Convierte claves tipo 'la_obertura' a 'LA OBERTURA'
formatCartaTitle(clave: string): string { // ← Para mostrar título bonito
  return clave.replace('_', ' ').toUpperCase();
}


}





