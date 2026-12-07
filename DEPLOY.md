# Caçador de Dragão — Lembrete de deploy (PWA)

## Regra principal (sempre que publicar uma versão nova)

1. Alterar `VERSAO` no `index.html` (ex.: `"1.32.3"` → `"1.32.4"`), como já é feito hoje.
2. **Alterar `VERSAO_SW` no `sw.js` para o MESMO valor.**
3. Subir os dois arquivos no mesmo commit.

**Por quê:** o navegador só detecta atualização do app quando o conteúdo do `sw.js` muda. Se `VERSAO_SW` não for alterada, o celular pode continuar com o cache antigo (principalmente ícones e arquivos auxiliares).

## Checklist rápido

- [ ] `VERSAO` (index.html) e `VERSAO_SW` (sw.js) iguais
- [ ] Bloco novo no começo de `NOVIDADES` e entrada no `CHANGELOG.md`, como de costume
- [ ] Se criar arquivo novo (imagem, som, fonte, etc.), adicioná-lo à lista `PRECACHE` do `sw.js`
- [ ] Depois de publicar: abrir o jogo no celular, fechar e abrir de novo, e conferir a versão no lobby

## Não mudar (para não perder saves)

- Os nomes das chaves do localStorage: `perfilJogador`, `deckArmas`, `armasHabilitadas`, `dragaoSel`, `dificSel`, `modoMira`, `som`, `fps`, `estatsOcultas`, `ajudaVista`.
- O nome do repositório e o endereço `https://luizasafe.github.io/cacador-de-dragao-publico/` (o localStorage pertence a esse endereço).
- O `sw.js` não deve acessar nem limpar o localStorage. Ele só apaga caches que começam com `cacador-`.

## Arquivos do PWA (devem ficar juntos, na mesma pasta do `index.html`)

- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `icons/` (`icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `apple-touch-icon.png`)

Todos os caminhos são relativos (`./`). Não usar caminhos começando por `/`, porque o site vive em `/cacador-de-dragao-publico/`.

## Observações

- iPhone: o app instalado na tela inicial tem armazenamento separado do Safari. Quem já jogou no Safari precisa usar Exportar/Importar progresso no Perfil.
- Para testar uma atualização: altere `VERSAO_SW`, publique, abra o app instalado, volte para ele uma vez e abra de novo.
