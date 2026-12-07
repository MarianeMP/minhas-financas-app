import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Lancamentos } from './lancamentos/lancamentos';
import { Extrato } from './extrato/extrato';
import { Lancamento } from './models/lancamento.model';
import { Saldo } from './saldo/saldo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Lancamentos, Extrato, Saldo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('minhas-financas-app');

   listaLancamentos = signal<Lancamento[]>([]);

  receberLancamento(novo: Lancamento) {
    this.listaLancamentos.update((lista) => [...lista, novo]);
  }
}
