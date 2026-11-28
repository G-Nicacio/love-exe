// Nomes originais preservados. Encode por segmento cobre espaços, acentos e emojis.
export const imageAsset = (name: string) => `/assets/images/${encodeURIComponent(name)}`
export const audioAsset = (name: string) => `/assets/audio/${encodeURIComponent(name)}`
export const media = {
  music: audioAsset('Hotline Bling - Drake low quality.mp4'),
  laugh: audioAsset('Cat Laughing Meme Sound Effect.mp4'),
  victory: audioAsset('yippee yippee yippe yippee yippee yippee yippee yippee hehehehe woahhhhh 🍽️🍽️🍽️🍽️🍽️🍽️🍽️🍽️🍽️.mp4'),
  revelation: audioAsset('ittai itsu kara.m4a'),
  release: audioAsset('kudakero.m4a'),
  tension: audioAsset('Treachery.mp4'),
  crack: audioAsset('Glass breaking sound _ Breaking glass sound effect #shorts.mp4'),
  shatter: audioAsset('glass crack effect.mp4'),
  victoryGif: imageAsset('gatinhos pulando.gif'),
}
export const cats = [
  { name: 'Nyx', image: imageAsset('ninin.jpg') },
  { name: 'Zeus', image: imageAsset('zezeco.jpg') },
  { name: 'Afrodite', image: imageAsset('afrodite.jpg') },
]
