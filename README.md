# Academia Gospel Music

Um site simples para compartilhar vídeo-aulas do YouTube e notas gospel para instrumentistas.

## Como usar

- Abra o site e selecione um instrumento.
- Clique em uma aula para ver o vídeo no YouTube.
- Use as notas e cifras na aba de instrumentos para estudar hinos gospel.

## Arquivos

- `index.html` — estrutura do site.
- `css/styles.css` — estilo visual.
- `js/app.js` — lógica de filtro de vídeos e abas de notas.
- `js/bass-videos.json` — lista de vídeos completos do canal Gui Barreto Baixo usados pela seção de baixo.
- `scripts/update_bass_videos.py` — script para atualizar automaticamente `js/bass-videos.json` com novos vídeos completos do canal.

## Atualizar vídeos de baixo

Para atualizar a lista de aulas de baixo completas do canal Gui Barreto Baixo, execute:

```bash
python3 scripts/update_bass_videos.py
```

Isso busca o feed RSS do canal e grava apenas os vídeos completos (não inclui `shorts`) em `js/bass-videos.json`.
