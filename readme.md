# Jogo da Memória

Este é um projeto simples de um Jogo da Memória implementado com HTML, CSS e JavaScript puro. O objetivo é encontrar todos os pares de cartas virando-as duas a duas.

## Funcionalidades

*   Tabuleiro 4x4 com 8 pares de cartas.
*   Efeito de virar a carta em 3D usando CSS `transform`.
*   Lógica de verificação de pares.
*   **Destaque visual para cartas que formam um par (estado 'matched').**
*   Bloqueio do tabuleiro durante a verificação de pares para evitar cliques indesejados.
*   **Contador de movimentos para acompanhar o progresso do jogador.**
*   **Exibição de mensagem de vitória na tela ao completar o jogo.**
*   Botão "Reiniciar" para começar um novo jogo a qualquer momento.

## Como Jogar

1.  Clique em uma carta para virá-la.
2.  Clique em uma segunda carta.
3.  **O contador de "Movimentos" será atualizado.**
4.  Se as cartas forem um par, elas permanecerão viradas para cima e receberão um destaque visual.
5.  Se não forem um par, elas desvirarão automaticamente após um curto período.
6.  Continue virando as cartas até encontrar todos os pares.
7.  **Ao encontrar todos os pares, uma mensagem de "Parabéns!" será exibida na tela.**
8.  Clique no botão "Reiniciar" para começar um novo jogo.

## Estrutura do Projeto

O projeto é composto por três arquivos principais:

*   `index.html`: A estrutura HTML da página, incluindo o título, **o contador de movimentos**, o tabuleiro do jogo, o botão de reiniciar e **a mensagem de vitória**. Ele também linka os arquivos CSS e JavaScript.
*   `style.css`: Define a aparência visual do jogo, incluindo o layout do tabuleiro, o estilo das cartas (frente e verso), a animação de virar em 3D, **o destaque para cartas combinadas**, **o estilo do contador de movimentos** e **da mensagem de vitória**.
*   `game.js`: Contém toda a lógica do jogo, como a definição dos pares de cartas, o embaralhamento, a criação dinâmica das cartas no DOM, o controle de estado do jogo (cartas viradas, tabuleiro bloqueado), **a lógica do contador de movimentos**, **a exibição da mensagem de vitória** e as funções para verificar pares e reiniciar o jogo.

## Como Executar

1.  **Clone ou baixe** este repositório para o seu computador.
2.  **Navegue** até a pasta `jogo-da-memoria`.
3.  **Abra o arquivo `index.html`** em qualquer navegador web moderno (Chrome, Firefox, Edge, Safari, etc.).

O jogo será carregado automaticamente, e você poderá começar a jogar.

## Personalização (Opcional)

### Ícones na Costa da Carta

Se você quiser adicionar um ícone na costa da carta (a `back-face`), você pode:

1.  **Incluir Font Awesome**: Adicione a seguinte linha na seção `<head>` do seu `index.html`:
    ```html
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
    ```
2.  **Modificar `game.js`**: Na função `createBoard`, descomente ou adicione a linha para a `backFace`:
    ```javascript
    // ... dentro da função createBoard, na criação da backFace
    const backFace = document.createElement('div');
    backFace.classList.add('back-face');
    backFace.innerHTML = '<i class="fas fa-question"></i>'; // Ou outro ícone de sua escolha
    // ...
    ```

### Valores das Cartas

Você pode facilmente mudar os valores das cartas (atualmente 'A', 'B', 'C', etc.) editando o array `cardValues` no `game.js`. Você pode usar emojis, números ou até mesmo URLs de imagens para as faces das cartas.

```javascript
// Exemplo com emojis
const cardValues = ['🍎', '🍌', '🍇', '🍓', '🍍', '🥝', '🥭', '🍊'];

// Exemplo com números
// const cardValues = [1, 2, 3, 4, 5, 6, 7, 8];
```

### Estilos

Sinta-se à vontade para modificar o arquivo `style.css` para alterar cores, fontes, tamanhos e animações para personalizar a aparência do seu jogo.

## Contribuições

Contribuições são bem-vindas! Se você tiver sugestões de melhorias, correções de bugs ou novas funcionalidades, sinta-se à vontade para abrir uma issue ou enviar um pull request.