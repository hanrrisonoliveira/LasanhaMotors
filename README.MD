# LasanhaMotors

Loja de veículos full stack, feita para praticar orientação a objetos com NestJS.

<!-- coloque aqui uma imagem da tela -->

## O que faz

- Lista carros, motos e caminhões, com o custo estimado da revisão
- Cadastra os três tipos, com validação dos dados
- Altera o preço (pela API)
- Registra a venda e impede vender o mesmo veículo duas vezes

## Tecnologias

- **Back-end:** NestJS, TypeScript, TypeORM
- **Banco de dados:** PostgreSQL, com Docker
- **Front-end:** React, Vite, Tailwind CSS
- **Testes:** Vitest

## Orientação a objetos no projeto

- **Encapsulamento:** o preço e a situação de venda são privados em `Veiculo`.
  Só mudam pelos métodos `alterarPreco()` e `vender()`, que conferem as regras antes.
- **Herança:** `Carro`, `Moto` e `Caminhao` herdam de `Veiculo` o que é comum,
  e cada um cuida só do que é dele, como portas, cilindradas ou eixos.
- **Polimorfismo:** todos têm o método `calcularRevisao()`, mas cada classe
  faz o seu próprio cálculo.
- **Abstração:** `Veiculo` é uma classe abstrata que funciona como um contrato:
  todo tipo de veículo é obrigado a ter o `calcularRevisao()`.

## Como rodar

Você precisa do Node.js 22.12 ou mais novo e do Docker.

```bash
cp .env.example .env
docker compose up -d

# em um terminal
cd backend
npm install
npm run start:dev

# em outro terminal
cd frontend
npm install
npm run dev
```

Abra http://localhost:5173.

O banco começa vazio: cadastre o primeiro veículo pelo formulário.

## Testes

```bash
cd backend
npm test
```

## Próximos passos

- Login para a equipe da loja