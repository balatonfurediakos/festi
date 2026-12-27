import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { PaintingsComponent } from './paintings-component/paintings-component';
import { AboutComponent } from './about-component/about-component';

export const routes: Routes = [
    {
        path: '',
        component:HomeComponent
    },
    {
        path: 'home',
        component:HomeComponent
    },
    {
        path: 'paintings',
        component:PaintingsComponent
    },
    {
        path: 'about',
        component:AboutComponent
    }
];
