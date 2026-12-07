import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Lancamento } from '../models/lancamento.model';

@Component({
  imports: [FormsModule],
  selector: 'app-lancamentos',
  styleUrl: './lancamentos.css',
  templateUrl: './lancamentos.html',
})
export class Lancamentos {
 enviar = output<Lancamento>();

 lancamento: Lancamento ={
    descricao: '',
    valor: null,
    tipo: 'entrada'

 }

  cadastrar(){
    
    if (!this.lancamento.descricao || !this.lancamento.valor) return;

     this.enviar.emit({ ...this.lancamento });

    this.lancamento = {
      descricao: '',
      valor: null,
      tipo: 'entrada'
    };

    }

  
}
