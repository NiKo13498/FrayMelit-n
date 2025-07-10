import { Routes } from '@angular/router';
import { LandingComponent } from './modules/landing/landing.component';
import { FaqComponent} from './modules/faq/faq.component';
// Importamos LoginComponent
import { LoginComponent } from './modules/authentication/login/login.component';
// Importamos RegisterComponent
import { RegisterComponent } from './modules/authentication/register/register.component';

export const routes: Routes = [
    {path: "", component: LandingComponent},
    {path: "login", component: LoginComponent}, // Nueva ruta para el login
    {path: "register", component: RegisterComponent}, // Nueva ruta para el registro
    {path: "faq", component: FaqComponent}
];
