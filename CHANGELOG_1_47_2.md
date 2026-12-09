## 1.47.2 — 2026-12-09

### Adicionado
- Aviso (⚠) na aba Novidades: quem tinha o Dragão Celestial liberado sem ter vencido o Jade no Nanquim nem jogado nele vê o Celestial trancado de novo e pode achar que perdeu progresso. O progresso salvo no Celestial não é apagado; só o acesso volta a depender de vencer o Jade no Nanquim.

### Arquivos
- `index.html`: `VERSAO` 1.47.2 e novo texto em `NOVIDADES`.
- `sw.js`: `VERSAO_SW` atualizada para 1.47.2.

---

## 1.47.1 — 2026-12-09

### Corrigido
- Dragão Celestial aparecia liberado mesmo com um save novo importado. A liberação dependia de uma marca separada no aparelho (`brancoLib`), que não entra no exportar/importar e nunca era apagada.

### Alterado
- A liberação do Celestial agora é calculada só do progresso salvo, como a do Jade: vitória no Jade no Nanquim, ou já ter jogado no Celestial (XP, vitórias, derrotas ou pontos em algum modo dele).
- Removida a marca `brancoLib` e o trecho que a criava ao carregar o jogo (quando o dragão salvo era o Celestial). Se o aparelho ainda tiver a marca antiga, ela é apagada ao abrir o jogo.
- Quem ganhou o Celestial na 1.39.0 sem ter progresso nele perde a liberação (decisão aceita).

### Arquivos
- `index.html`: `brancoLiberado`, leitura de `dragaoSel`/`dificSel` no carregamento e comentário de `dificLiberada`.
- `sw.js`: `VERSAO_SW` atualizada para 1.47.1.

---

## 1.47.0 — 2026-12-09

### Alterado
- Mesmo dano em qualquer aparelho: dentro de uma partida, cada quadro é dividido em passos de no máximo cerca de 1/60 s (`Math.ceil(dt * 60 - 0.25)` passos). A 30 FPS roda 2 passos por quadro e a 20 FPS roda 3. Assim os tiros rápidos não pulam partes e a recarga das armas não perde tempo. Quem joga a 60 FPS ou mais não muda.
- Primeiro baú da partida sempre azul (arma). Antes era dourado (parte 30). Ele troca de tipo com um baú de arma qualquer; a quantidade de baús de cada tipo continua a mesma. Substitui a regra antiga de garantir 1 baú de arma entre os 3 primeiros.
- Os 3 primeiros baús da partida têm 30% da vida de antes. Ajustável em `BAU_INICIO = { qtd: 3, vida: 0.3 }`.

### Arquivos
- `index.html`: loop principal (`loop`), montagem das partes e dos baús em `reiniciar`, constante `BAU_INICIO` e `NOVIDADES`.
- `sw.js`: `VERSAO_SW` atualizada para 1.47.0.

### Pendente
- Validar em Android e iPhone reais se o custo de rodar 2 ou 3 passos por quadro pesa em aparelhos fracos.
- Dragão de Jade continua com vida ×2 sobre a dificuldade; a janela de dificuldade e o "Vida ×" ainda não mostram esse multiplicador. Decidir se baixa para ×1,5 ou se só mostra o valor real.
