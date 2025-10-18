document.addEventListener('DOMContentLoaded', () => {
  const artistsData = [
    { name: 'The Weeknd', image: 'img/abel-artista.jpg' },  
    { name: 'Ariana Grande', image: 'img/artista-ariana-grande.jpg'},
    { name: 'Djavan', image: 'img/artista-djavan.jpg'},
    { name: 'Paramore', image: 'img/paramore.jpg' },
    { name: 'Don Toliver', image: 'img/artista-don-toliver.jpg'},
    { name: 'ANAVITÓRIA', image: 'img/artista-anavitoria.jpg' },
    {name: 'Erykah Badu', image:'img/artista-erykah-badu.jpg'},
    {name: 'Adele', image:'img/artista-adele.jpg'},
    {name :'Bruno Mars', image:'img/artista-beyonce.jpg' },
    { name: 'Zé Neto & Cristiano', image: 'img/artista-ze-neto.jpg' },
    { name: 'Luan Santana', image: 'img/artista-luan-santana.jpg' },
  ];

  const albumsData = [
    { name: 'Ultraviolence', artist: 'Lana Del Rey', image: 'img/album-lana-dey-rey.jpg' },
    { name: 'O Tempo É Agora', artist: 'ANAVITÓRIA', image: 'img/album-anavitoria.jpg' },
    { name: 'Hurry Up Tomorrow', artist: 'The Weeknd', image: 'img/abel.jpg' },
    { name: 'Imunidade Musical', artist: 'Charlie Brown Jr', image: 'img/cbjr-album.jpg' },
    {name: "Didn't cha know", artist: 'Erykah Badu', image: 'img/album-erykah-badu.jpg'  },
    { name: 'Flower Boy', artist: 'Tyler, The Creator', image: 'img/album-flower-boy.jpg' },
    { name: 'Blonde', artist: 'Frank Ocean', image: 'img/album-blonde.jpg' },
    { name: 'Nada Como um Dia Após o Outro', artist: 'Racionais', image: 'img/album-vida-loka.jpg' },
    { name: 'No More Tears', artist: 'Ozzy Osbourne', image: 'img/album-ozzy.jpg' },
    { name: 'Brand New Eyes', artist: 'Paramore', image: 'img/album-brand.jpg' },
    { name: 'Back to Back', artist: 'Amy Winehouse', image: 'img/album-back-to-back.jpg'},
    { name: 'Nevermind', artist: 'Nirvana', image:'img/album-nevermind.jpg' }
  ];

  const musicsData = [
    { name: 'Não vá embora', artist: 'Marisa Monte', image: 'img/music-nao-va-embora.jpg' },
    { name: 'Um amor puro', artist: 'Djavan', image: 'img/music-samurai.jpg' },
    { name: 'Beija eu ', artist: 'Marisa Monte', image: 'img/music-beija-eu.jpg' },
    { name: 'Vive', artist: 'Djavan', image: 'img/music-vive.jpg' },
    { name: 'Cry for me', artist: 'The Weeknd', image: 'img/music-cry-for-me.jpg' },
    { name: 'King Of The Fall', artist: 'The Weeknd', image: 'img/music-king-of-the-fall.jpg' },
    { name: 'Graduation', artist: 'Kanye West', image: 'img/music-graduation.jpg' },
    { name: 'Ivy', artist: 'Frank Ocean', image: 'img/music-ivy.jpg' },
    { name: 'Breakin’ Dishes', artist: 'Rihanna', image: 'img/music-breakin-dishes.jpg' },
    { name:'Heaven Can Wait', artist: 'Michael Jackson', image: 'img/music-heaven-can-wait.jpg' },
    { name: 'Detalhes', artist: 'Roberto Carlos', image:'img/music-detalhes.jpg'},
    { name: 'Congratulations', artist: 'Mac Miller', image:'img/music.congratulations.jpg'}
  ];
// === Rolagem dos álbuns com setas ===
const albumsScroll = document.querySelector('.albums-grid');
const albumLeftBtn = document.querySelector('.albums-container .scroll-btn.left');
const albumRightBtn = document.querySelector('.albums-container .scroll-btn.right');

albumLeftBtn.addEventListener('click', () => {
  albumsScroll.scrollBy({ left: -400, behavior: 'smooth' });
});

albumRightBtn.addEventListener('click', () => {
  albumsScroll.scrollBy({ left: 400, behavior: 'smooth' });
});


// === Rolagem dos álbuns com setas ===
const musicsScroll = document.querySelector('.musics-grid');
const musicLeftBtn = document.querySelector('.musics-container .scroll-btn.left');
const musicRightBtn = document.querySelector('.musics-container .scroll-btn.right');

musicLeftBtn .addEventListener('click', () => {
  musicsScroll.scrollBy({ left: -400, behavior: 'smooth' });
});

musicRightBtn.addEventListener('click', () => {
  musicsScroll.scrollBy({ left: 400, behavior: 'smooth' });
});

// === Rolagem dos artistas com setas ===
const artistsScroll = document.querySelector('.artists-grid');
const artistLeftBtn = document.querySelector('.artists-container .scroll-btn.left');
const artistRightBtn = document.querySelector('.artists-container .scroll-btn.right');

artistLeftBtn.addEventListener('click', () => {
  artistsScroll.scrollBy({ left: -400, behavior: 'smooth' });
});

artistRightBtn.addEventListener('click', () => {
  artistsScroll.scrollBy({ left: 400, behavior: 'smooth' });
});


  const artistGrid = document.querySelector('.artists-grid');
  const albumsGrid = document.querySelector('.albums-grid');
  const musicsGrid = document.querySelector('.musics-grid');

  // === Parte dos artistas ===
  artistsData.forEach(artist => {
    const artistCard = document.createElement('div');
    artistCard.classList.add('artist-card');

    artistCard.innerHTML = `
      <div class="artista-image-container">
        <img src="${artist.image}" alt="imagem do ${artist.name}">
        <button class="play-btn"><i class="fa-solid fa-play"></i></button>
      </div>
      <h4>${artist.name}</h4>
      <p>Artista</p>
    `;
    artistGrid.appendChild(artistCard);
  });

  // === Parte dos álbuns ===
  albumsData.forEach(album => {
    const albumCard = document.createElement('div');
    albumCard.classList.add('album-card');

    albumCard.innerHTML = `
      <div class="album-image-container">
        <img src="${album.image}" alt="imagem do álbum ${album.name}">
        <button class="play-btn"><i class="fa-solid fa-play"></i></button>
      </div>
      <h4>${album.name}</h4>
      <p>${album.artist}</p>
    `;
    albumsGrid.appendChild(albumCard);
  });

  // === Parte das músicas ===
  musicsData.forEach(music => {
    const musicCard = document.createElement('div');
    musicCard.classList.add('music-card');

    musicCard.innerHTML = `
      <div class="music-image-container">
        <img src="${music.image || 'img/default-music.jpg'}" alt="imagem da música ${music.name}">
        <button class="play-btn"><i class="fa-solid fa-play"></i></button>
      </div>
      <h4>${music.name}</h4>
      <p>${music.artist}</p>
    `;
    musicsGrid.appendChild(musicCard);
  });
});
