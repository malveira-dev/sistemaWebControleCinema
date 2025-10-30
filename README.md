# 🎬 Sistema Web de Controle de Cinema

Este projeto é um sistema web para o controle de um cinema, desenvolvido como parte de um exercício prático. O objetivo é implementar as funcionalidades de cadastro e gerenciamento (CRUD) de um cinema utilizando apenas **HTML, CSS e JavaScript puro**.

Toda a persistência de dados é simulada através do **`localStorage`** do navegador, e a navegação é feita por páginas HTML interligadas.

## ✨ Funcionalidades Principais

O sistema permite ao usuário gerenciar as diferentes entidades de um cinema:

* **🎬 Cadastro de Filmes:** Permite adicionar novos filmes ao sistema, informando título, descrição, gênero, classificação indicativa, duração e data de estreia.
* **🚪 Cadastro de Salas:** Permite registrar as salas de exibição, com nome, capacidade e tipo (2D, 3D, IMAX).
* **📅 Cadastro de Sessões:** Cria sessões vinculando um filme e uma sala existentes (carregados dinamicamente do `localStorage`), além de definir data, hora, preço, idioma e formato.
* **🎟️ Venda de Ingressos:** Um formulário para registrar a venda de um ingresso para uma sessão específica, capturando o nome do cliente, CPF, assento e forma de pagamento.
* **📋 Listagem de Sessões:** Uma página pública que lista todas as sessões disponíveis, exibindo os dados combinados do filme (título) e da sala (nome), além da data/hora e preço.
* **🛒 Compra Rápida:** Na página de listagem, cada sessão possui um botão "Comprar Ingresso" que redireciona o usuário para a página de venda, já com a sessão selecionada.

## 🛠️ Tecnologias e Conceitos Aplicados

O foco deste projeto foi a prática de conceitos fundamentais do desenvolvimento front-end com JavaScript puro.

* **HTML5:** Utilizado para a estruturação semântica das páginas e formulários.
* **CSS3:** Utilizado para a estilização (conforme requisito do projeto de ser um sistema web).
* **JavaScript (Puro):** Usado para toda a lógica do sistema.
* **Manipulação do DOM:** Utilizado para interagir com os formulários e, principalmente, para a criação dinâmica de elementos, como as opções dos campos `<select>` que são carregadas a partir dos dados do `localStorage`.
* **`localStorage`:** Utilizado como banco de dados local para persistir os dados do usuário.
* **JSON:** Os dados são armazenados e lidos do `localStorage` como arrays de objetos no formato JSON.
* **Encadeamento de Dados:** Prática de interligar dados entre diferentes entidades (ex: uma "Sessão" que referencia um "Filme" e uma "Sala").

## 📂 Estrutura das Páginas e Dados

O sistema é dividido nas seguintes páginas HTML, que se comunicam através dos dados no `localStorage`:

| Página | Arquivo | Chave `localStorage` | Descrição |
| :--- | :--- | :--- | :--- |
| **Página Inicial** | `index.html` | N/A | Contém o menu de navegação principal. |
| **Cadastro de Filmes**| `cadastro-filmes.html` | `filmes` | Formulário para adicionar novos filmes. |
| **Cadastro de Salas** | `cadastro-salas.html` | `salas` | Formulário para registrar salas de exibição. |
| **Cadastro de Sessões**| `cadastro-sessoes.html` | `sessoes` | Formulário para criar sessões (lê `filmes` e `salas`). |
| **Venda de Ingressos** | `venda-ingressos.html` | `ingressos` | Formulário para vender ingressos (lê `sessoes`). |
| **Listagem de Sessões**| `sessoes.html` | N/A | Lista as sessões disponíveis (lê `sessoes`, `filmes`, `salas`). |

Todas as páginas devem conter um menu fixo para permitir a navegação entre as diferentes seções do sistema.
    git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)
    ```
2.  Navegue até o diretório do projeto.
3.  Abra o arquivo `index.html` diretamente no seu navegador de preferência.
4.  Utilize o menu de navegação para acessar as diferentes páginas de cadastro e listagem.
