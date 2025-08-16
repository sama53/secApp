import { Trendify } from './pages/trendify/trendify';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Products } from './pages/products/products';

export const routes: Routes = [
  { path: '', redirectTo: '/trendify', pathMatch: 'full' }, // Redirige vers trendify par défaut
  { path: 'trendify', component: Trendify },
  { path: 'products', component: Products }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }