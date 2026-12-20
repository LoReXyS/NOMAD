export const days = [
  { id: 1, label: 'Day 1', date: 'Thu 12', title: 'Thursday, 12 June', area: 'Arrival & Baixa · 4.2 km on foot · 2 reservations', weather: '22° sunny' },
  { id: 2, label: 'Day 2', date: 'Fri 13', title: 'Friday, 13 June', area: 'Belém & Alcântara · 7.1 km on foot · 3 reservations', weather: '23° sunny' },
  { id: 3, label: 'Day 3', date: 'Sat 14', title: 'Saturday, 14 June', area: 'Alfama & Graça · 9.4 km on foot · 3 reservations', weather: '24° sunny' },
  { id: 4, label: 'Day 4', date: 'Sun 15', title: 'Sunday, 15 June', area: 'Sintra · 6.8 km on foot · 2 reservations', weather: '21° cloudy' },
  { id: 5, label: 'Day 5', date: 'Mon 16', title: 'Monday, 16 June', area: 'Chiado & Bairro Alto · 5.3 km on foot · 1 reservation', weather: '24° sunny' },
  { id: 6, label: 'Day 6', date: 'Tue 17', title: 'Tuesday, 17 June', area: 'Príncipe Real · 3.6 km on foot · 1 reservation', weather: '22° sunny' },
];

export const initialActivities = {
  1: [
    { time: '12:00', name: 'Check in at Memmo Alfama', detail: 'Stay · Alfama · check-in from 15:00', price: '€0', image: 'photo-1566073771259-6a8506099945' },
    { time: '15:00', name: 'Walk through Baixa', detail: '2 h · City walk · easy pace', price: 'Free', image: 'photo-1513735492246-483525079686' },
    { time: '19:30', name: 'Dinner at Prado', detail: '1 h 30 · Modern Portuguese · table for two', price: '€65', reserved: true, image: 'photo-1517248135467-4c7edcad34c4' },
  ],
  2: [
    { time: '09:30', name: 'Jerónimos Monastery', detail: '1 h 30 · Belém · tickets saved', price: '€20', reserved: true, image: 'photo-1555881400-74d7aca1fbe4' },
    { time: '12:00', name: 'Pastéis de Belém', detail: '45 min · Bakery · walk 5 min', price: '€12', image: 'photo-1509440159596-0249088772ff' },
    { time: '16:00', name: 'MAAT Museum', detail: '1 h · Art & architecture · riverside', price: '€18', image: 'photo-1577083552431-6e5fd01aa342' },
  ],
  3: [
    { time: '09:00', name: 'Castelo de São Jorge', detail: '1 h 30 · Sightseeing · tickets saved', price: '€15', reserved: true, image: 'photo-1555881400-74d7aca1fbe4', tickets: '2 tickets' },
    { time: '11:00', name: 'Coffee at Fábrica do Café', detail: '45 min · Graça · walk 8 min', price: '€6', image: 'photo-1501339847302-ac426a4a7cbb', tickets: 'for two' },
    { time: '13:00', name: 'Lunch at Time Out Market', detail: '1 h 30 · Cais do Sodré · metro 12 min', price: '€28', reserved: true, image: 'photo-1555396273-367ea4eb4db5', tickets: 'for two' },
    { time: '15:30', name: 'Miradouro da Senhora do Monte', detail: '1 h · Viewpoint · walk 14 min', price: 'Free', image: 'photo-1506377585622-bedcbb027afc', tickets: 'no booking' },
    { time: '19:30', name: 'Fado at Clube de Fado', detail: '2 h · Alfama · dinner included', price: '€90', reserved: true, image: 'photo-1514933651103-005eec06c04b', tickets: '2 seats' },
  ],
  4: [
    { time: '09:11', name: 'Train to Sintra', detail: '40 min · Rossio station · tickets saved', price: '€9.40', reserved: true, image: 'photo-1473448912268-2022ce9509d8' },
    { time: '11:00', name: 'Quinta da Regaleira', detail: '2 h · Gardens & palace · timed entry', price: '€30', reserved: true, image: 'photo-1518709268805-4e9042af9f23' },
    { time: '15:00', name: 'Explore old town Sintra', detail: '1 h 30 · Cafés · local shops', price: '€18', image: 'photo-1516483638261-f4dbaf036963' },
  ],
  5: [
    { time: '10:00', name: 'Browse Livraria Bertrand', detail: '45 min · Bookshop · Chiado', price: '€12', image: 'photo-1507842217343-583bb7270b66' },
    { time: '13:00', name: 'Lunch in Bairro Alto', detail: '1 h · Local restaurant · walk 6 min', price: '€32', image: 'photo-1517248135467-4c7edcad34c4' },
  ],
  6: [
    { time: '10:30', name: 'Jardim do Príncipe Real', detail: '1 h · Garden · slow morning', price: 'Free', image: 'photo-1441974231531-c6227db76b6e' },
    { time: '13:00', name: 'Final coffee & souvenirs', detail: '1 h · Príncipe Real · easy walk', price: '€20', image: 'photo-1501339847302-ac426a4a7cbb' },
  ],
};

export const savedPlaces = [
  { name: 'Miradouro da Graça', type: 'Viewpoint · Graça', image: 'photo-1506377585622-bedcbb027afc' },
  { name: 'Livraria Bertrand', type: 'Bookshop · Chiado', image: 'photo-1507842217343-583bb7270b66' },
  { name: 'Quinta da Regaleira', type: 'Garden · Sintra', image: 'photo-1518709268805-4e9042af9f23' },
  { name: 'Memmo Alfama', type: 'Stay · Alfama', image: 'photo-1566073771259-6a8506099945' },
  { name: 'Cervejaria Ramiro', type: 'Seafood · Intendente', image: 'photo-1559339352-11d035aa65de' },
];

export const suggestions = [
  { name: 'Museu Nacional do Azulejo', type: 'Museum · 20 min by tram', image: 'photo-1577083552431-6e5fd01aa342' },
  { name: 'Ponto Final, Almada', type: 'Dinner · ferry 15 min', image: 'photo-1517248135467-4c7edcad34c4' },
];

export const imageUrl = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=220&q=80`;
