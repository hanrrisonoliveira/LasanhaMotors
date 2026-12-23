import { Body, Controller, Get, Param, ParseIntPipe, Post, Patch } from '@nestjs/common';
import { VeiculosService } from './veiculos.service.js';
import { CriarCarroDto } from './dto/criar-carro.dto.js';
import { AlterarPrecoDto } from './dto/alterar-preco.dto.js';
import { CriarMotoDto } from './dto/criar-moto.dto.js';
import { CriarCaminhaoDto } from './dto/criar-caminhao.dto.js';

@Controller('veiculos') //controller é responsável por receber as requisições HTTP e chamar o serviço correspondente
export class VeiculosController {
    constructor (private readonly veiculosService: VeiculosService) {}

    @Get()
    async listar() {
        const veiculos = await this.veiculosService.listar();
        return veiculos.map((v) => v.resumo());
    }

    @Get(':id')
    async buscar(@Param('id', ParseIntPipe) id: number) {
        const veiculo = await this.veiculosService.buscar(id);
        return veiculo.resumo();
    }

    @Post(':id/venda')
    async respondervenda(@Param('id', ParseIntPipe) id: number) {
        const veiculo = await this.veiculosService.vender(id);
        return veiculo.resumo();
    }

    @Post('carros')
    async responderCadastroCarro(@Body() dados: CriarCarroDto) {
        const veiculo = await this.veiculosService.cadastrarCarro(dados);
        return veiculo.resumo();
    }

    @Post('motos')
    async responderCadastroMoto(@Body() dados: CriarMotoDto) {
        const veiculo = await this.veiculosService.cadastrarMoto(dados);
        return veiculo.resumo();
    }

    @Post('caminhoes')
    async responderCadastroCaminhao(@Body() dados: CriarCaminhaoDto) {
        const veiculo = await this.veiculosService.cadastrarCaminhao(dados);
        return veiculo.resumo();
    }

    @Patch(':id/preco')
    async responderAlteracaoPreco(@Param('id', ParseIntPipe) id: number,
    @Body() dados: AlterarPrecoDto) {
        const veiculo = await this.veiculosService.alterarPreco(id, dados.preco);
        return veiculo.resumo();
    }
}
