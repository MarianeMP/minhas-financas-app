import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Lancamentos } from './lancamentos/lancamentos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Lancamentos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('minhas-financas-app');
}
