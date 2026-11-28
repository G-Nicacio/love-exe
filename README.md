# LOVE.exe

Uma apresentação branca, preta e vermelha de 66 segundos, com fotos e memes locais. Depois: pedido romântico, quatro desafios em terminal e vidro rachando sobre a própria tela do pedido, com as falas reais do dono. React + TypeScript + Vite. Sem backend, autenticação, analytics, cookies ou armazenamento do nome.

## Executar

Node.js 22.18+ ou 24 LTS.

```bash
npm install
npm run dev
npm run build
npm run preview
npm test
```

`npm run build` valida TypeScript e gera `dist/`. Em CI, use `npm ci`. Nenhuma variável de ambiente necessária. Nenhum segredo deve ser colocado no frontend.

## Mídias e edição

O [inventário completo](ASSET_INVENTORY.md) lista todos os arquivos, dimensões, durações, associações e reservas não utilizadas. O site usa diretamente os arquivos originais MP4/M4A/JPG/PNG fornecidos, sem downloads ou conversões. Os MP4s são reproduzidos como áudio. O GIF gatinhos pulando.gif é usado na vitória; no modo reduzido, há uma foto estática de Afrodite.

- `src/data/media.ts`: caminhos reais de trilha, risada, vitória, falas, efeitos e gatos; nomes codificados corretamente, incluindo espaços e emojis.
- `src/data/slides.ts`: conteúdo, imagens e duração. Total 66.000ms. Slide 10 é apenas texto preto no branco durante 4s. Slide 11 é só título e fotos de Nyx, Zeus e Afrodite.
- `src/data/proposal.ts`: perguntas e rótulos coerentes das confirmações; aceitar sempre leva ao romance, confirmar recusa avança até os desafios.
- `src/data/puzzles.ts`: respostas aceitas, normalização, três níveis de deboche/dica e feedback.
- `src/data/cutscene.ts`: pausa, intervalo, legendas e ponto da quebra relativo à gravação.
- `src/machine.ts`: máquina de estados preservada.
- `src/useAudio.ts`: uma instância de música, pausa/retomada sem reinício e canais dos demais sons. Não aplica distorção adicional à trilha já comprimida.

O arquivo Glass breaking sound _ Breaking glass sound effect #shorts.mp4 toca diretamente no clique de NÃO que abre a cena, junto às primeiras rachaduras, com volume reduzido a 30% (CRACK_BASE_VOLUME em src/useAudio.ts); glass crack effect toca na quebra definitiva. O desenho das rachaduras avança ao longo das duas falas, independentemente da duração curta do estalo inicial. A antiga tela de hipnose foi removida. As legendas acompanham as etapas das falas reais; `ended` libera a próxima fala e o fim real de kudakero.m4a dispara a quebra. Há limites de espera em caso de mídia com falha. A tradução editorial e o ponto fino da invocação podem ser ajustados em `cutscene.ts`; veja limites da inspeção no inventário.

O botão discreto “Próximo slide” permite avançar manualmente; o avanço automático continua ativo. O menu discreto `⚙ som / efeitos` controla volume das músicas, mute geral e movimento reduzido. O site respeita `prefers-reduced-motion`. O áudio tenta iniciar em loop na abertura. Quando o navegador bloqueia o autoplay sonoro, a primeira interação libera a reprodução. COMEÇAR mantém a mesma faixa, sem reiniciar; ela toca continuamente, pausa abruptamente no pai solteiro e retoma nos gatos. Para ao entrar nos enigmas. O slider afeta somente Hotline Bling e Treachery, via GainNode do Web Audio, inclusive quando o navegador limita HTMLMediaElement.volume. As falas têm volume base fixo de 0.7, ajustável em VOICE_BASE_VOLUME em src/useAudio.ts; os demais efeitos permanecem no volume original. O slider não altera as falas, e o mute geral silencia todos. A mesma risada não se empilha em cliques repetidos. Sair da cena interrompe a fala, limpa o timer e para apenas as rachaduras lentas. O efeito de quebra, pré-carregado e decodificado quando possível, continua após a animação de 1,8s até acabar. Aceitar ou reiniciar interrompe os efeitos restantes. Treachery começa aos 45s e segue após a quebra (ou ao pular), na tela com apenas SIM, sem botão de encerrar; para ao aceitar, encerrar ou reiniciar.

Fotos usam `object-fit: contain`. Não há corte automático ou placeholders quando existe imagem real adequada. Os antigos placeholders permanecem nos arquivos, sem uso, conforme o inventário.

## Fluxo e verificação

SIM no primeiro pedido já vence. NÃO passa por quatro confirmações com posições alternadas. Os desafios aceitam 5, 20, GATO e TARTARUGAS (sem distinção de caixa, acentos ou espaços). Após eles, novo pedido; NÃO dispara a cutscene. Após a quebra, a mesma tela do pedido permanece, com SIM e sem NÃO, sem opção de encerrar nessa tela. SIM abre EBA/YIPPI, com gatinhos pulando.gif e o áudio yippee. Também é possível pular/encerrar a cena e reiniciar a experiência.

Testes automatizados cobrem transições, respostas, duração de 66s, pausa dramática de 4s, legendas e existência de todos os caminhos de mídia usados. Faça uma revisão audiovisual após substituir gravações: entrada sem som, clique, continuidade, pausa, retorno, risada, falas, quebra e ambos os finais. Confira celular, Tab/Enter, mute e movimento reduzido.

## Vercel

Importe o repositório: preset **Vite**, Node **24.x**, instalação `npm ci`, build `npm run build`, saída `dist`. `vercel.json` já define framework, build e saída. Não precisa de rewrite: o fluxo vive no estado React e recarregar volta ao início. Nenhum deploy é realizado automaticamente.

O slide SEI COZINHAR usa as três imagens fornecidas e aparece antes dos idiomas. As alternativas de fonte terminam em Arial/Helvetica/sans-serif, sem cursiva genérica; no celular, títulos têm mais espaço entre letras e linhas.

A quebra usa 24 polígonos irregulares com fragmentos da própria tela, reflexos leves e queda por gravidade (src/glassGeometry.ts). O impacto inclui um único flash branco de 140ms, opacidade máxima de 0.16, sem repetição. Movimento reduzido desativa o flash, o anel de impacto e os estilhaços em movimento. A quebra continua sincronizada com o fim real de kudakero.m4a.
