import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { Home } from './layout/home/home';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [ Navbar, Home, Footer],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('EcommerceFrontend');
}
