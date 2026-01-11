# Cypress Login Tests – Practice Test Automation

Este projeto contém testes automatizados de login desenvolvidos com **Cypress**, aplicando boas práticas de automação como **Custom Commands**, **Fixtures** e **Testes Orientados a Dados (Data-Driven Testing)**.

O objetivo é validar cenários de login inválido em uma aplicação de demonstração, garantindo que mensagens de erro apropriadas sejam exibidas ao usuário.

---

## Tecnologias Utilizadas

- Cypress
- JavaScript
- Node.js
- JSON (Fixtures)

---

## Estrutura do Projeto

cypress/
├── e2e/
│ └── login.cy.js # Casos de teste de login
├── fixtures/
│ └── login.json # Dados de teste (cenários inválidos)
├── support/
│ └── commands.js # Custom Commands do Cypress

yaml
Copiar código

---

## Custom Commands

### `openSite`
Responsável por:
- Definir o viewport
- Acessar a página de login

```js
cy.openSite()
login(username, password)
Executa o fluxo de login, tratando:

Campos preenchidos

Campos vazios

Submissão do formulário

js
Copiar código
cy.login(username, password)
Estratégia de Testes
Testes Negativos (Data-Driven)
Os cenários inválidos são definidos no arquivo login.json e iterados dinamicamente durante a execução dos testes.

Exemplos de cenários cobertos:

Username inválido

Password inválido

Campo de username vazio

Campo de password vazio

Cada cenário valida:

Comportamento do formulário

Mensagem de erro exibida ao usuário

Exemplo de Fixture (login.json)
json
Copiar código
{
  "invalid": [
    {
      "scenario": "username invalid",
      "username": "studentee",
      "password": "Password123",
      "message": "Your username is invalid!"
    }
  ]
}
Boas Práticas Aplicadas
Reutilização de código com Custom Commands

Separação de dados de teste via Fixtures

Testes orientados a dados (Data-Driven)

Uso de beforeEach para setup consistente

Assertions claras e objetivas

Reload da página entre cenários para evitar efeitos colaterais