import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Footer } from "./components/footer/footer";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer , RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { 
  title = 'secApp'; 
}
