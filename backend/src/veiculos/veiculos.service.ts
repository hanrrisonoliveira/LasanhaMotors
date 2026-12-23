import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Veiculo } from './entity/veiculo.js';
import { Carro } from './entity/carro.js';
import { Moto } from './entity/moto.js';
import { CriarCarroDto } from './dto/criar-carro.dto.js';
import { CriarMotoDto } from './dto/criar-moto.dto.js';
import { Caminhao } from './entity/caminhao.js';
import { CriarCaminhaoDto } from './dto/criar-caminhao.dto.js';

@Injectable()
export class VeiculosService { //service é responsável por implementar a lógica de negócio da aplicação
    constructor(
        @InjectRepository(Veiculo)
        private readonly repositorio: Repository<Veiculo>,
    ) {}

    async listar(): Promise<Veiculo[]> {
        return this.repositorio.find({ order: { id: 'ASC' } });
    }

    async buscar(id: number): Promise<Veiculo>{
        const veiculo = await this.repositorio.findOne({ where: { id } });
        if (!veiculo) {
            throw new NotFoundException(`Veículo com ID ${id} não encontrado.`);
        }
        return veiculo;
    }

    async vender (id: number): Promise<Veiculo> {
        const veiculo = await this.buscar(id);
        if (veiculo.vendido) {
            throw new ConflictException(`Veículo com ID ${id} já foi vendido.`);
        }
        veiculo.vender();
        return this.repositorio.save(veiculo);
    }

   async cadastrarCarro(dados: CriarCarroDto): Promise<Veiculo> {
        const carro = new Carro(dados.marca, dados.modelo, dados.preco, dados.portas);
        return this.repositorio.save(carro);
    }

    async cadastrarMoto(dados: CriarMotoDto): Promise<Veiculo> {
        const moto = new Moto(dados.marca, dados.modelo, dados.preco, dados.cilindradas);
        return this.repositorio.save(moto);
    }

    async cadastrarCaminhao(dados: CriarCaminhaoDto): Promise<Veiculo> {
        const caminhao = new Caminhao(dados.marca, dados.modelo, dados.preco, dados.eixos);
        return this.repositorio.save(caminhao);
    }

   async alterarPreco(id: number, novoPreco: number): Promise<Veiculo> {
        const veiculo = await this.buscar(id);
        veiculo.alterarPreco(novoPreco);
        return this.repositorio.save(veiculo);
    }
}
