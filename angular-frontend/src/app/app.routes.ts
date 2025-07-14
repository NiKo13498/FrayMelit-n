


import { Routes } from '@angular/router'; // Importa el tipo Routes para definir las rutas de la aplicación
import { LandingComponent } from './modules/landing/landing.component'; // Importa el componente de la página principal (landing)
import { AdminRoleComponent } from './modules/users/admin-role/admin-role.component'; // Importa el componente del panel de administración
import { BookingComponent } from './modules/booking/booking.component';
import { BlogComponent } from './modules/blog/blogmain/blog.component';
import { Blog1Component } from './modules/blog/bloglist/blog1/blog1.component';
import { Blog2Component } from './modules/blog/bloglist/blog2/blog2.component';
import { Blog3Component } from './modules/blog/bloglist/blog3/blog3.component';
import { Blog4Component } from './modules/blog/bloglist/blog4/blog4.component';
import { FaqComponent} from './modules/faq/faq.component';
import { LoginComponent } from './modules/authentication/login/login.component';
import { RegisterComponent } from './modules/authentication/register/register.component';
import { UserRoleComponent } from './modules/users/user-role/user-role.component';
import { KnowUsComponent }   from './modules/know-us/know-us.component';
import { DataFieldComponent } from './modules/data-field/data-field.component';
import { GalleryComponent } from './modules/gallery/gallery.component';
import { LegalComponent } from './modules/legal/legal.component';
import { PrivacyPolicyComponent } from './modules/privacy-policy/privacy-policy.component';
import { CookiesPolicyComponent } from './modules/cookies-policy/cookies-policy.component';
import { MenuComponent } from './modules/menu/menu.component';
import { NotfoundComponent } from './modules/notfound/notfound.component';



export const routes: Routes = [
    {path: "", component: LandingComponent},
    {path: "legal", component: LegalComponent },
    {path: "privacy-policy", component: PrivacyPolicyComponent },
    {path: "cookies-policy", component: CookiesPolicyComponent },
    {path: "menu", component: MenuComponent},
    {path: "gallery",   component: GalleryComponent },
    {path: "booking", component: BookingComponent},
    {path: "data-field", component: DataFieldComponent},
    {path: "blog", component: BlogComponent},
    {path: "blog/blog1", component: Blog1Component},
    {path: "blog/blog2", component: Blog2Component},
    {path: "blog/blog3", component: Blog3Component},
    {path: "blog/blog4", component: Blog4Component},
    {path: "login", component: LoginComponent}, // Nueva ruta para el login
    {path: "register", component: RegisterComponent}, // Nueva ruta para el registro
    {path: "faq", component: FaqComponent},
    {path: "user-role", component: UserRoleComponent},
    {path: "know-us", component: KnowUsComponent},
    {path: "admin", component: AdminRoleComponent }, // Ruta "/admin" que carga el panel de administración
    {path: "**", component: NotfoundComponent}

];
