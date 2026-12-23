import { Column, Entity, PrimaryGeneratedColumn, TableInheritance } from 'typeorm';

@Entity('veiculos') //tabela do banco de dados
@TableInheritance({ column: { type: 'varchar', name: 'tipo' } }) //As classes filhas dividem a mesma tabela, e a coluna tipo diz qual é qual (carro, moto, caminhão, etc)
export abstract class Veiculo { //classe
  @PrimaryGeneratedColumn() //o id é gerado automaticamente pelo banco de dados
  readonly id: number;

  @Column() //coluna do banco de dados
  readonly marca: string; 

  @Column()
  readonly modelo: string;

  @Column({ name: 'preco', type: 'float'})
  private _preco: number; ; //só a própria classe pode acessar essa propriedade

  @Column({ name: 'vendido', type: 'boolean'})
  private _vendido = false; //só a própria classe pode acessar essa propriedade

  constructor(marca: string, modelo: string, preco: number) { //toda vez que instanciamos a classe, o construtor é chamado
    this.marca = marca;
    this.modelo = modelo;
    this.validarPreco(preco);
    this._preco = preco;
  }

  abstract calcularRevisao(): number; //Abstract: não tem implementação na classe pai, mas obriga as classes filhas a implementarem esse método


  resumo() {
    return {
      id: this.id,
      marca: this.marca,
      modelo: this.modelo,
      preco: this._preco,
      vendido: this._vendido,
      revisao: this.calcularRevisao(),
    };
  }

  get preco(): number {
    return this._preco;
  }

  get vendido(): boolean {
    return this._vendido;
  }

  alterarPreco(novoPreco: number): void {
    this.validarPreco(novoPreco);
    this._preco = novoPreco;
  }

  vender(): void {
    if (this._vendido) {
      throw new Error('O veículo já foi vendido.');
    }
    this._vendido = true;
  }

  private validarPreco(preco: number): void { //só a própria classe pode acessar esse método
    if (preco <= 0){
      throw new Error('O preço deve ser maior que zero.');
    }
  }

}