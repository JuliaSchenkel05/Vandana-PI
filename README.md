# Vandana Moto Peças

Site institucional desenvolvido para a empresa Vandana Moto Peças, localizada em Erechim – RS.

O projeto tem como objetivo apresentar a história da empresa, suas marcas parceiras, informações de contato e disponibilizar um formulário para solicitação de orçamento.

## Sobre o projeto

A Vandana Moto Peças possui mais de duas décadas de história no mercado de peças e acessórios para motocicletas. O site foi desenvolvido para fortalecer sua presença digital e facilitar o acesso dos clientes às informações da empresa.

## Tecnologias utilizadas

- **HTML5:** estruturação e organização do conteúdo.
- **CSS3:** estilização, layout e responsividade.
- **JavaScript:** funcionalidades e interações da página.
- **Swiper.js:** biblioteca JavaScript utilizada para desenvolver o carrossel de marcas parceiras.
- **Google Fonts:** utilização da fonte Montserrat.

## Funcionalidades

- Apresentação institucional da empresa.
- Seção sobre a história da Vandana Moto Peças.
- Carrossel interativo de marcas parceiras.
- Navegação entre as seções do site.
- Apresentação das etapas para solicitar um orçamento.
- Formulário com validação de campos.
- Salvamento automático dos dados do formulário no navegador.
- Recuperação dos dados salvos ao retornar à página.
- Informações de contato, endereço e localização.
- Layout responsivo para diferentes tamanhos de tela.

## Biblioteca utilizada

### Swiper.js

O Swiper.js foi utilizado na seção de marcas parceiras para criar um carrossel interativo.

Entre os recursos utilizados estão:

- Navegação por setas.
- Indicadores de paginação.
- Movimentação automática.
- Repetição contínua dos slides.
- Adaptação da quantidade de marcas exibidas conforme o tamanho da tela.

A biblioteca é carregada por CDN.

Documentação: https://swiperjs.com/

## Responsividade

O layout utiliza CSS3 e Media Queries para adaptar a apresentação do site a diferentes dispositivos, como computadores, tablets e celulares.

## Formulário de orçamento

O formulário permite que o usuário informe seus dados pessoais, modelo da motocicleta e peças ou acessórios desejados.

O JavaScript realiza a validação dos campos e utiliza o `localStorage` para salvar e recuperar automaticamente os dados preenchidos.

**Observação:** o formulário ainda não possui integração com um sistema de envio. Atualmente, os dados ficam armazenados localmente no navegador.

## Estrutura do projeto

```text
Vandana-PI/
│
├── index.html
├── style.css
├── script.js
│
└── imagens/
    ├── história e identidade visual
    └── logos das marcas parceiras
```

## Como executar o projeto

1. Faça o download ou clone o repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` em um navegador.
4. Para carregar a biblioteca Swiper.js e a fonte externa, é necessário ter conexão com a internet.

## Desenvolvedora

Projeto desenvolvido como atividade acadêmica, utilizando HTML, CSS e JavaScript.

## Repositório

GitHub: https://github.com/JuliaSchenkel05/Vandana-PI.git