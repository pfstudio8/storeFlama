'use strict';
// El índice de cada artículo identifica su foto y su lugar en los looks.
const topSizes = ['S', 'M', 'L', 'XL', 'XXL'],
  pants = ['36', '38', '40', '42', '44', '46'];
const products = [
  {
    name: 'Chomba de punto',
    color: 'Negro',
    cat: 'Remeras y camisas',
    sizes: topSizes,
    desc: 'Cuello abierto y tejido con textura.',
  },
  {
    name: 'Jean baggy',
    color: 'Azul lavado',
    cat: 'Pantalones',
    sizes: pants,
    desc: 'Denim lavado de pierna amplia.',
  },
  {
    name: 'Camisa calada',
    color: 'Crudo',
    cat: 'Remeras y camisas',
    sizes: topSizes,
    desc: 'Manga corta, cuello abierto y botones en tono madera.',
  },
  {
    name: 'Bermuda cargo',
    color: 'Camo',
    cat: 'Bermudas',
    sizes: pants,
    desc: 'Corte amplio con bolsillos laterales y estampado camuflado.',
  },
  {
    name: 'Chomba retro Flama',
    color: 'Crudo y rojo',
    cat: 'Remeras y camisas',
    sizes: topSizes,
    desc: 'Cuello en V y detalles en rojo de inspiración deportiva.',
  },
  {
    name: 'Zuecos con hebilla',
    color: 'Arena',
    cat: 'Calzado',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    desc: 'Puntera redondeada y tira con hebilla lateral.',
  },
  {
    name: 'Pantalón de pinzas',
    color: 'Negro',
    cat: 'Pantalones',
    sizes: pants,
    desc: 'Corte holgado con pinzas al frente.',
  },
  {
    name: 'Gorra Flame',
    color: 'Negro',
    cat: 'Accesorios',
    sizes: [],
    desc: 'Visera curva y bordado frontal en contraste.',
  },
].map((item, id) => ({ ...item, id, image: 'assets/images/products/' + id + '.webp' }));
const cats = ['Todo', ...new Set(products.map((p) => p.cat))];
const looks = [
  ['Camo', [3, 7]],
  ['Denim', [2, 1]],
  ['Retro sport', [4, 6]],
];
