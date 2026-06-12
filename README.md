# Agrinho — Linha do Tempo Interativa

Resumo
------
Projeto desenvolvido para o concurso Agrinho com o tema "Agro Forte, Futuro Sustentável: Equilíbrio entre consumo e produção". Trata-se de uma linha do tempo interativa que apresenta a evolução da agricultura em quatro fases: Agricultura Tradicional, Revolução Verde e Industrialização, O Futuro Sustentável (Agro 4.0) e Consumo Consciente e Comunidades Sustentáveis.

Arquivos principais
------------------
- [index.html](index.html) — Estrutura semântica em HTML5 com cabeçalho, seção da linha do tempo e rodapé.
- [style.css](style.css) — Estilos modernos e responsivos, eixo central vertical, cards alternados e paletas de cores por fase.
- [script.js](script.js) — Interatividade usando `IntersectionObserver` para animações (fade-in e slide-up) quando os cards entram em vista.

Como rodar
----------
Você pode abrir o `index.html` diretamente no navegador ou usar um servidor simples (recomendado para evitar problemas com caminhos):

```bash
python3 -m http.server 8000
# abrir http://localhost:8000/index.html
```

No VS Code, use a extensão Live Server para pré-visualizar em tempo real.

Funcionalidades
---------------
- Eixo central vertical com cards alternados (esquerda/direita) em telas maiores.
- Layout responsivo: em dispositivos móveis os cards se alinham à esquerda e o eixo fica adaptado.
- Paleta de cores contextual por fase:
  - Fase 1 (Agricultura Tradicional): tons terrosos/sépia.
  - Fase 2 (Revolução Verde): tons frios/cinza.
  - Fase 3 (Futuro Sustentável): verdes vibrantes/tecnologia.
  - Fase 4 (Consumo Consciente): reforço de verde e ícones comunitários.
- Animação escalonada: cada card possui um atributo `data-delay` que define o atraso para a animação, proporcionando um efeito em cascata.
- Acessibilidade:
  - `tabindex="0"` nos conteúdos para permitir foco via teclado.
  - Suporte a `prefers-reduced-motion` para desativar animações quando necessário.
  - Indicador de foco visível para navegação por teclado.

Como personalizar
-----------------
- Adicionar novos eventos: copie um bloco `<article class="timeline-item ...">` em `index.html`, altere o conteúdo e ajuste `data-delay` (em ms) para controlar o atraso.
- Alterar cores por fase: edite as variáveis CSS em `:root` em `style.css` (`--phase1-bg`, `--phase1-accent`, etc.).
- Trocar ou adicionar ícones: substitua o SVG embutido dentro de cada `.timeline-content` por outro SVG ou imagem.

Notas técnicas
--------------
- A animação é acionada pelo `IntersectionObserver` no `script.js`; quando um card entra em visão ele recebe a classe `in-view` e o observer deixa de observar esse elemento para otimizar performance.
- Para ativar a animação ao navegar por teclado, há um listener de `focus` que também aplica `in-view`.

Apresentação e uso no concurso
------------------------------
- O design foi pensado para ser claro e autoexplicativo durante uma apresentação: utilize um projeção ou tela grande para mostrar a alternância das fases e os ícones que reforçam a narrativa.
- Se desejar, posso adicionar imagens ilustrativas, ícones mais detalhados ou exportar um PDF estático para impressão.

Licença
-------
Este projeto está sob a mesma licença do repositório (veja o arquivo `LICENSE`).

Contato
-------
Se quiser ajustes (mais eventos, imagens, tradução, exportação para PDF), peça que eu implemento.
