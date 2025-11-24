🛡️ Classificador de Nível XP de Heróis

Este projeto é uma aplicação simples e intuitiva para classificar heróis de acordo com seu nível de XP (Experiência). O usuário informa o nome do herói e seu XP, e o sistema retorna automaticamente o nível correspondente.

O projeto inclui uma interface com imagem, títulos, inputs e links para páginas individuais de personagens.

🚀 Tecnologias utilizadas

HTML5

CSS3

JavaScript (Vanilla)

📌 Funcionalidades

Inserir o nome e o XP do herói.

Calcular e exibir o nível com base no XP.

Exibir mensagens personalizadas.

Navegar por páginas individuais de personagens.

Estrutura limpa e estilizada, com divisão entre header, main, sections e footer.

📊 Classificação de XP

A lógica de classificação (presente no script.js) determina o nível com base no valor informado:

Faixa de XP	Nível
0 a 1000	1 ao 8 (progressivo)
1000 a 1300	Nível 9
1301 ou mais	Nível 10
Menos que 0 ou não informado	Mensagem de XP primário

O sistema pode ser personalizado para outras faixas e categorias.

🧩 Estrutura do Projeto
index.html

O corpo da página é dividido em:

🔹 section-primary

Contém área da imagem do herói.

Exibe título principal "Classificador de herói".

Mostra mensagens e resultados da avaliação.

🔹 section-secundary

Contém dois inputs:

Nome do herói.

XP do herói.

Botão "Avaliar" que dispara a função avaliar().

🔹 Footer com personagens

Lista de links para páginas extras de personagens como:

Soldado

Arqueiro

Samurai

Akuma

Naruto

Sagat

Iori Yagami

E outros…

Cada link leva a arquivos como soldado.html, mago.html, etc.

🧠 Lógica JavaScript

O arquivo script.js contém:

Captura dos inputs.

Conversão e verificação dos valores.

Estrutura condicional para determinar o nível.

Exibição do resultado na interface.

Trecho simplificado da chamada:

<button id="btn-avaliar" onclick="avaliar()">Avaliar</button>

📁 Estrutura de pastas sugerida
/projeto
│── index.html
│── script.js
│── style.css
│── /personagens
│     ├── soldado.html
│     ├── arqueiro.html
│     ├── ...
└── /img
       ├── herois
       └── personagens

🖥️ Como executar

Baixe ou clone este repositório.

Abra o arquivo index.html diretamente no navegador.

Insira nome + XP do herói.

Clique em Avaliar e veja a classificação!

📌 Melhorias futuras

Adicionar animações nas transições de nível.

Criar um banco de dados de heróis.

Criar ranking geral.

Converter para aplicação React ou Vue.

Integrar sons ao avaliar herói.
