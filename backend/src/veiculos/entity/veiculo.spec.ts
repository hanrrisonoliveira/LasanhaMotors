import { Carro } from './carro.js';

describe('Veiculo', () => {
    it('recusa preço negativo', () => {
        expect(() => new Carro('Fiat', 'Uno', -500, 4)).toThrow();
    });

    it('não vende o mesmo veículo duas vezes', () => {
        const carro = new Carro('Fiat', 'Uno', 18000, 4);
        carro.vender();
        expect(() => carro.vender()).toThrow();
    });

    it('não vende o mesmo veículo duas vezes', () => {
        const carro = new Carro('Fiat', 'Uno', 50000, 4);
        carro.alterarPreco(25000);
        expect(carro.preco).toBe(25000);
    });

});