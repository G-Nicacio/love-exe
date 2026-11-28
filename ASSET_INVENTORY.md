# Inventário audiovisual — LOVE.exe

Inspeção local: 29 JPG/PNG, 1 GIF e 9 MP4/M4A fornecidos, além de 6 SVGs e 4 WAVs antigos em assets. O GIF gatinhos pulando.gif tem 165×165 e 68 quadros, e aparece na vitória. Os MP4s são usados como fontes de áudio, sem exibir seus quadros. Dimensões das imagens medidas com System.Drawing; durações medidas pelo leitor de metadados do Windows. Nenhum original foi alterado, convertido ou baixado. Nomes originais preservados e codificados nos URLs em `src/data/media.ts`.

## Imagens em public/assets/images

| Arquivo | Dimensões | Conteúdo observado / uso |
| --- | --- | --- |
| apaixonado.jpg | 533×375 | Emoji apaixonado; abertura e slide 1 |
| pfvr.jpg | 612×602 | Emoji implorando; abertura e slide 12 |
| beijado.png | 348×348 | Emoji cheio de beijos; slide 1 |
| eu.jpg | 1200×1600 | Selfie do candidato; slide 2 |
| joia.jpg | 156×148 | Emoji joinha em resolução baixa; slide 2 |
| se liga nos braco.jpg | 1200×1600 | Foto mostrando os braços; slide 3 |
| mostrar o braco com essas orelhinhas kawai dao um charme.jpg | 1200×1600 | Foto lateral do braço; slide 3 |
| apontando pra camera.jpg | 432×462 | Homem apontando, com watermark já na imagem; slide 2 |
| TAPORRA.jpg | 447×447 | Reação de surpresa; terceira imagem do slide 3, com entrada em zoom |
| programer.jpg | 1200×986 | Meme de programador com fundo binário; slide 4 |
| menino hacker homem.jpg | 404×280 | Meme “Felipe / habilidade: quebrar códigos”; slide 4 |
| chef de cozinha.jpg | 991×1300 | Clipart de cozinheiro; slide 5 |
| eu cozinhando.jpg | 335×568 | Meme de cozinheiro; slide 5 |
| chef jacquin.png | 832×623 | Meme de Jacquin; slide 5 |
| todas as lingas.jpg | 1200×1200 | Emoji com globo; slide 6 |
| MAGO FODA.jpg | 464×431 | Mago; slide 7 |
| d20.png | 2500×2500 | Dado de RPG; slide 7 |
| eu sou diamante eu sou eu sou.png | 1600×1200 | Foto do monitor com Valorant; slide 8 |
| dublado.jpg | 460×498 | Gato diante de microfone; slide 8 |
| casal muac.jpg | 554×554 | Emojis se beijando; slide 9 |
| coracao.jpg | 800×710 | Coração com fundo quadriculado já na imagem; slides 1 e 9 |
| ninin.jpg | 720×1600 | Nyx; slide 11. Associação confirmada pelo usuário |
| zezeco.jpg | 900×1600 | Zeus junto do candidato; slide 11. Associação confirmada pelo usuário |
| afrodite.jpg | 959×1280 | Afrodite; slide 11 |
| bejando.png | 512×512 | Emoji mandando beijo; slide 12 |
| apontando pra algo achando foda.jpg | 680×538 | Desenho de pessoas apontando; slide 12 |
| gato rindo.jpg | 478×418 | Gato rindo e apontando; ajuda nos quatro desafios |
| LITERALMENTE EU.jpg | 447×447 | Gato mago; slide 7 |
| maguinho.jpg | 554×554 | Emoji mago; slide 7 |

As fotos preservam a proporção e usam `object-fit: contain`; não há recorte automático dos gatos. Os fundos quadriculados que já existem em certos arquivos não foram removidos.

## Áudios em public/assets/audio

| Arquivo | Duração | Associação |
| --- | --- | --- |
| Hotline Bling - Drake low quality.mp4 | 208,533 s | Música em loop desde a abertura (autoplay quando permitido, senão na primeira interação), slideshow e pedido inicial; mesma instância, pausa no slide 10 e retomada no 10. Sem processamento adicional |
| Cat Laughing Meme Sound Effect.mp4 | 5,272 s | Cada clique de ajuda; repetir interrompe a risada anterior, sem empilhar |
| yippee yippee yippe yippee yippee yippee yippee yippee hehehehe woahhhhh 🍽️🍽️🍽️🍽️🍽️🍽️🍽️🍽️🍽️.mp4 | 11,750 s | Vitória em qualquer SIM |
| ittai itsu kara.m4a | 5,952 s | Primeira fala da revelação, após 1,2 s de pausa |
| kudakero.m4a | 3,520 s | Invocação após a primeira fala; a quebra aguarda o fim real de kudakero.m4a |
| Treachery.mp4 | 202,120 s | Fundo da cutscene a 22% do volume selecionado, começa aos 45 segundos com a primeira fala e continua após a quebra até SIM, encerrar ou reiniciar |
| glass crack effect.mp4 | 8,533 s | Quebra definitiva do vidro, no fim da invocação; toca até o fim mesmo após a animação |
| Glass breaking sound _ Breaking glass sound effect #shorts.mp4 | 3,100 s | Rachaduras: toca diretamente no clique de NÃO, sem esperar a primeira fala |
| Slowly Breaking Glass Sound Effect.mp4 | 8,042 s | Reserva, substituído pelo novo áudio de rachadura |
| acerto.wav | 0,700 s | Efeito sintético anterior mantido apenas para resposta correta |
| vitoria.wav | 3,000 s | Não utilizado; substituído por yippee |
| vidro.wav | 1,400 s | Não utilizado; substituído pelos dois efeitos reais |
| revelacao.wav | 18,000 s | Não utilizado; substituído pelas falas reais e Treachery |

As legendas portuguesas são traduções editoriais das falas identificadas pelos nomes, não uma transcrição palavra a palavra certificada. A reprodução real governa o avanço das duas falas (`ended`); o vidro só quebra quando kudakero.m4a acaba. Treachery inicia em 45s e continua na tela com apenas SIM. Na falha da gravação, há fallback pela duração nominal. Não foi atribuída fala a arquivos de nome ambíguo; o usuário confirmou as únicas associações fotográficas ambíguas.

## Placeholders preservados, sem uso na experiência

- `images/pretendente.svg`, `images/stock-negocios.svg`, `images/gato-1.svg`, `images/gato-2.svg`, `images/gato-3.svg`.
- `memes/gato-ajuda.svg`.
- WAVs antigos sem uso listados acima.

`public/favicon.svg` continua como ícone da aba. `scripts/generate-placeholders.mjs` é um utilitário legado e não participa do build; não recria nem substitui os arquivos do usuário. Não foi executado nesta reforma.
