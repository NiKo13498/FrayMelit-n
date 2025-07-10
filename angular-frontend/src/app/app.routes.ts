import { Routes } from '@angular/router'; // Importa el tipo Routes para definir las rutas de la aplicación
import { LandingComponent } from './modules/landing/landing.component'; // Importa el componente de la página principal (landing)
import { AdminRoleComponent } from './modules/users/admin-role/admin-role.component'; // Importa el componente del panel de administración

export const routes: Routes = [
    { path: "", component: LandingComponent }, // Ruta raíz ("/") que carga la landing del sitio público
    { path: "admin", component: AdminRoleComponent } // Ruta "/admin" que carga el panel de administración
];
