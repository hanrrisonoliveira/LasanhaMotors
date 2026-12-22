import { Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { VeiculosService } from './veiculos.service.js';

@Controller('veiculos') //controller é responsável por receber as requisições HTTP e chamar o serviço correspondente
export class VeiculosController {
    constructor (private readonly veiculosService: VeiculosService) {}

    @Get()
    listar() {
        return this.veiculosService.listar().map((v) => v.resumo());
    }

    @Get(':id')
    buscar(@Param('id', ParseIntPipe) id: number) {
        const veiculo = this.veiculosService.buscar(id);
        return veiculo.resumo();
    }

    @Post(':id/venda')
    respondervenda(@Param('id', ParseIntPipe) id: number) {
        const veiculo = this.veiculosService.vender(id);
        return veiculo.resumo();
    }
}
