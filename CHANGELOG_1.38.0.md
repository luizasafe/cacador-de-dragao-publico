## 1.38.0 — 2026-12-08

### Adicionado
- Camada de transições e animações em todo o jogo (só visual; nenhuma regra, atributo ou balanceamento mudou).
- Abas do lobby (Início, Arsenal, Heróis, Perfil) e subtelas Créditos/Instalar: efeito de empurrar, com a barra de baixo fixa.
- Troca de dragão: nuvens rápidas atravessam a tela e escondem a troca (tingidas pelo dragão que chega); depois surge o clima (brasas no Fogo, névoa e vaga-lumes no Jade). Troca de herói com deslize e laterais desfocadas.
- Arsenal: ao substituir uma carta do deck, a carta nova voa da coleção (ou do espaço antigo) até o espaço de destino, com pulinho ao pousar.
- Pop-ups (Novidades, Dificuldade, Detalhe da carta, Pausa) e telas da partida (escolha de cartas, fim de partida, baú, ajuda): entrada com leve efeito de mola; saída com recuo e fade nos pop-ups do lobby e na Pausa.
- Feedback de seleção (pulinho) em cartas, espaços de arma, abas e botão de usar herói; hover do mouse nos botões; barra de XP do Perfil enche ao abrir a aba.
- Caixa de exportar/importar com fade e deslize (CSS).
- Ritmo: a ida (abrir, avançar) é mais rápida e a volta (fechar, voltar) é mais calma.
- Respeita "reduzir movimento" do aparelho (prefers-reduced-motion): com ele ligado, tudo troca na hora.

### Corrigido (ajustes finais desta versão)
- Texto da versão duplicado por instantes ao trocar de aba.
- Ao entrar no modo "escolha quem sai", as cartas do deck não dão mais o pulinho todas juntas (só o brilho continua).

### Arquivos
- `index.html`: nova camada de movimento (bloco "TRANSIÇÕES E ANIMAÇÕES") e pequenos ganchos em `pressao`, `desenharCarta`, `desenharMenuArmas`, perfil e telas da partida.
- `sw.js`: `VERSAO_SW` atualizada para 1.38.0.

### Pendente
- Validar desempenho e aparência em iPhone e Android reais.
