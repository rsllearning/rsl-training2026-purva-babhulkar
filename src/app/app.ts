import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Tasklist } from './components/tasklist/tasklist';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Tasklist],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('taskflow');
}
