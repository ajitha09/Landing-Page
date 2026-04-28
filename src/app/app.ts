import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LandingPage } from "./landing-page/landing-page";
import { Foodapp } from './food/foodapp/foodapp';
import { Cart } from './task1-services/cart/cart';
import { Product } from './task1-services/product/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LandingPage,Foodapp,Cart,Product],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('application');
}
