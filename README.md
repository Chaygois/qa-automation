# - QA Automation Pipeline

Projeto focado em **qualidade de software**, contendo automação de testes, integração contínua e ambiente containerizado com Docker.

---

## 🚀 Objetivo

Demonstrar habilidades de **QA Sênior**, incluindo:

* Testes de API (integração e E2E)
* Automação com Jest/Cypress
* Orquestração com Docker
* Pipeline CI/CD com GitHub Actions
* Boas práticas de testes e arquitetura

---

## 🧱 Arquitetura

```bash
fake-store-api/
├── docker-compose.yml
├── server.js
├── routes/
├── qa-automation/
│   ├── config/
│   ├── helpers/
│   ├── tests/
│   │   ├── integration/
│   │   └── e2e/
│   └── setup/
└── .github/
    └── workflows/
        └── ci.yml
🐳 Subindo o ambiente
Pré-requisitos
Docker

Docker Compose

Node.js (opcional, para rodar testes localmente)

Rodar a aplicação
Bash
docker compose up -d
A API ficará disponível em: http://localhost:6400

🧪 Rodando os testes
Localmente
Bash
npm test
ou (caso esteja dentro de qa-automation):

Bash
cd qa-automation
npm install
npm test
🔄 Pipeline CI/CD
Este projeto utiliza GitHub Actions para:

Subir containers automaticamente

Executar testes

Validar Pull Requests

Garantir qualidade contínua

Fluxo do pipeline:
Clona repositório

Instala dependências

Sobe ambiente com Docker

Aguarda API ficar disponível

Executa testes automatizados

Derruba containers

🧪 Estratégia de Testes
🔹 Testes de Integração
Valida endpoints individualmente:

Auth (/auth)

Users (/users)

Products (/products)

Carts (/carts)

🔹 Testes E2E
Simula fluxo real:

Login

Listagem de produtos

Adição ao carrinho

Finalização de compra

📁 Estrutura de Testes
Bash
qa-automation/
├── config/
│   └── env.js
├── helpers/
│   ├── request.js
│   ├── auth.js
│   └── factory.js
├── tests/
│   ├── integration/
│   │   ├── auth.test.js
│   │   ├── product.test.js
│   │   └── user.test.js
│   └── e2e/
│       └── purchaseFlow.test.js
└── setup/
    ├── setup.js
    └── teardown.js
⚙️ Boas práticas aplicadas
Separação de responsabilidades (infra vs testes)

Uso de helpers para reutilização

Dados dinâmicos com factory

Setup e teardown de ambiente

Testes independentes e isolados

📊 Melhorias futuras
📈 Relatórios com Allure

⚡ Testes de carga com k6

🔐 Testes de segurança (OWASP ZAP)

🎥 Cypress com vídeo e screenshot

🧪 Testes paralelos

🧠 Aprendizados demonstrados
Arquitetura de testes escalável

Integração com pipelines modernos

Testes confiáveis e reprodutíveis

Uso de containers para isolamento

💬 Sobre o projeto
Este projeto foi desenvolvido como parte de evolução para nível QA Sênior, focando não apenas em escrever testes, mas em estruturar um ecossistema completo de qualidade.

👨‍💻 Autor
Chay Gois

⭐ Contribuição
Sinta-se à vontade para abrir issues ou contribuir com melhorias! ##