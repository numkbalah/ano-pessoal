# 🔮 Numkbalah - Calculadora de Frequências Pessoais

Uma aplicação web estática (Landing Page + Calculadora) para numerologia, desenvolvida para calcular o Ano, Mês e Dia Pessoal com base na data de nascimento e data de referência.

## ✨ Funcionalidades

- **Cálculo Preciso**: Lógica que considera se o usuário já fez ou não aniversário no ano de referência, ajustando o ano base do cálculo automaticamente.
- **Números Mestres**: Suporte nativo e preservação dos números mestres **11** e **22** nas reduções, conforme as regras específicas de cada ciclo:
  - *Ano Pessoal*: 1 a 9
  - *Mês Pessoal*: 1 a 9 e 11
  - *Dia Pessoal*: 1 a 9, 11 e 22
- **Design Responsivo**: Interface mística e elegante (tons de violeta e dourado), adaptável a celulares e desktops.
- **100% Front-end**: Sem necessidade de banco de dados ou backend. Os dados são carregados via JSON local.

## 🛠️ Tecnologias Utilizadas

- **HTML5** (Estrutura semântica)
- **CSS3** (Design responsivo, Glassmorphism e animações)
- **JavaScript (Vanilla)** (Lógica de cálculo, manipulação do DOM e `fetch` API)
- **JSON** (Armazenamento das descrições dos ciclos)

## 📂 Estrutura do Projeto

```text
├── index.html          # Página principal e estrutura
├── style.css           # Estilos e design místico
├── script.js           # Lógica de cálculo e interatividade
├── dados.json          # "Banco de dados" com as descrições dos números
├── .gitignore          # Arquivos ignorados pelo Git
└── README.md           # Documentação do projeto
