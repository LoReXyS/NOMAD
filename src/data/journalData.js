import lisbon from '../components/Destinations/imgs/Lisbon.png';
import kyoto from '../components/Destinations/imgs/Kyoto.png';
import puglia from '../components/Destinations/imgs/Puglia.png';
import oaxaca from '../components/Destinations/imgs/Oaxaca.png';
import mainLisbon from '../components/Lisbon/imgs/Lisbon.png';
import localGuide from '../components/LocalGuide/Imgs/Thelocalguide.png';
import miradouro from '../components/List/Imgs/Miradouro.png';
import mosteiro from '../components/List/Imgs/Mosteiro.png';
import rua from '../components/List/Imgs/Rua.png';
import time from '../components/List/Imgs/Time.png';
import alfama from '../components/Stay/imgs/Alfama.png';
import chiado from '../components/Stay/imgs/Chiado.png';
import principeReal from '../components/Stay/imgs/PríncipeReal.png';
import placeBg from '../components/Places/imgs/bg.png';
import placeOne from '../components/Places/imgs/img1.png';
import placeTwo from '../components/Places/imgs/img2.png';
import placeThree from '../components/Places/imgs/img3.png';
import placeFour from '../components/Places/imgs/img4.png';

export const journalArticles = [
  {
    slug: 'lisbon-between-hills-and-tide',
    category: 'Destinations',
    title: 'Lisbon: Between Hills and Tide',
    description: 'A slow weekend tracing miradouros, tiled facades and late lunches along the Tagus.',
    date: 'Oct 18, 2025',
    author: 'Maya Santos',
    readTime: '8 min read',
    image: lisbon,
    featured: true,
    editorPick: true,
  },
  {
    slug: 'quiet-mornings-in-kyoto',
    category: 'Culture',
    title: 'Quiet Mornings in Kyoto',
    description: 'Temple bells, neighborhood cafés and the rituals that make a city feel timeless.',
    date: 'Oct 12, 2025',
    author: 'Theo Arden',
    readTime: '6 min read',
    image: kyoto,
    editorPick: true,
  },
  {
    slug: 'puglia-table-of-the-south',
    category: 'Food',
    title: 'Puglia’s Table of the South',
    description: 'From family-run masserie to salt-bright suppers beside the Adriatic.',
    date: 'Oct 08, 2025',
    author: 'Clara Moretti',
    readTime: '7 min read',
    image: puglia,
  },
  {
    slug: 'oaxaca-city-of-craft',
    category: 'Architecture',
    title: 'Oaxaca: A City of Craft',
    description: 'Stone courtyards, vivid studios and a modernist answer to old traditions.',
    date: 'Sep 29, 2025',
    author: 'Nico Reyes',
    readTime: '5 min read',
    image: oaxaca,
    editorPick: true,
  },
  {
    slug: 'lisbon-without-a-rush',
    category: 'Travel Tips',
    title: 'Lisbon Without a Rush',
    description: 'A practical guide to longer lunches, smaller detours and seeing less better.',
    date: 'Sep 21, 2025',
    author: 'Maya Santos',
    readTime: '9 min read',
    image: mainLisbon,
  },
  {
    slug: 'room-with-a-neighborhood-view',
    category: 'Lifestyle',
    title: 'A Room with a Neighborhood View',
    description: 'Why the most memorable stays begin with the café downstairs.',
    date: 'Sep 14, 2025',
    author: 'Elena Park',
    readTime: '4 min read',
    image: localGuide,
  },
  {
    slug: 'alfama-after-the-tram',
    category: 'Destinations',
    title: 'Alfama After the Tram',
    description: 'When the crowds turn downhill, a hillside quarter reveals another rhythm.',
    date: 'Sep 06, 2025',
    author: 'Maya Santos',
    readTime: '6 min read',
    image: alfama,
  },
  {
    slug: 'chiado-for-book-lovers',
    category: 'Culture',
    title: 'Chiado for the Book-Lovers',
    description: 'Bookshops, literary cafés and elegant balconies on Lisbon’s high street.',
    date: 'Aug 28, 2025',
    author: 'Theo Arden',
    readTime: '5 min read',
    image: chiado,
  },
  {
    slug: 'praca-real-slower-afternoon',
    category: 'Lifestyle',
    title: 'The Slower Afternoon',
    description: 'A Príncipe Real itinerary built around shade, conversation and small discoveries.',
    date: 'Aug 19, 2025',
    author: 'Elena Park',
    readTime: '5 min read',
    image: principeReal,
  },
  {
    slug: 'design-of-a-southern-cafe',
    category: 'Architecture',
    title: 'The Design of a Southern Café',
    description: 'The thoughtful details that turn a daily stop into somewhere worth lingering.',
    date: 'Aug 11, 2025',
    author: 'Nico Reyes',
    readTime: '7 min read',
    image: placeOne,
  },
  {
    slug: 'three-windows-to-the-sea',
    category: 'Travel Tips',
    title: 'Three Windows to the Sea',
    description: 'Coastal viewpoints, practical timing and the trains that connect them.',
    date: 'Jul 30, 2025',
    author: 'Maya Santos',
    readTime: '8 min read',
    image: placeTwo,
  },
  {
    slug: 'market-morning-made-simple',
    category: 'Food',
    title: 'A Market Morning, Made Simple',
    description: 'What to buy, what to ask and how to turn the finds into a very good lunch.',
    date: 'Jul 22, 2025',
    author: 'Clara Moretti',
    readTime: '6 min read',
    image: placeThree,
  },
];

export const journalCategories = [
  'All',
  'Destinations',
  'Culture',
  'Food',
  'Architecture',
  'Travel Tips',
  'Lifestyle',
];

export const journalVisuals = {
  placeBg,
  placeFour,
  miradouro,
  mosteiro,
  rua,
  time,
};
