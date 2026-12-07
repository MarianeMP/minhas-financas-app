import { Component, input } from '@angular/core';
import { Lancamento } from '../models/lancamento.model';
import { CurrencyPipe } from '@angular/common'; 

@Component({
  selector: 'app-extrato',
  standalone: true,
  imports: [CurrencyPipe],
  styleUrl: './extrato.css',
  templateUrl: './extrato.html',
})
export class Extrato {
  lancamentos = input<Lancamento[]>([]);
}