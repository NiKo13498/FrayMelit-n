import { Routes } from '@angular/router';
import { LandingComponent } from './modules/landing/landing.component';
import { FaqComponent} from './modules/faq/faq.component';


export const routes: Routes = [
    {path: "", component: LandingComponent},
    {path: "faq", component: FaqComponent}
];
