import { Moto } from './moto.js';

describe('Moto', () => {
    it('com 150 cilindradas, a revisão custa 300', () => {
        const moto = new Moto('Honda', 'CG', 15000, 150);
        expect(moto.calcularRevisao()).toBe(300);
    });

    it('com 151 cilindradas, a revisão custa 500', () => {
        const moto = new Moto('Yamaha', 'R7', 12000, 151);
        expect(moto.calcularRevisao()).toBe(500);
    });
});