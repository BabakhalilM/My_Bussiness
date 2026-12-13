// src/data/machines.js
export const machines = [
  {
    id: 1,
    name: 'Atta Chakki Machine',
    description: 'Perfect for grinding dry items into fine powder',
    uses: [
      'Sorghum (Jowar)',
      'Wheat',
      'Pearl Millets (Bajra)',
      'Finger Millet (Ragi)',
      'Senaga Bydalu (Chana Dal)',
      'Dry Rice'
    ],
    price: '₹12,500',
    image: '/images/machines/atta-chakki.jpg',
    category: 'dry-grinding'
  },
  {
    id: 2,
    name: 'Pulverizer Machine',
    description: 'Multi-purpose grinding for wet and dry masalas',
    uses: [
      'Athrasa (Kajjaya/Adhirasam)',
      'Ginger',
      'Coconut Powder (Dry & Wet)',
      'Garlic',
      'Kajjikayalu',
      'Wet Masalas'
    ],
    price: '₹18,900',
    image: '/images/machines/pulverizer.jpg',
    category: 'masala-grinding'
  },
  {
    id: 3,
    name: 'Dosa Grinding Machine',
    description: 'Professional grade wet grinding for South Indian cuisine',
    uses: [
      'Dosa Batter',
      'Chutney',
      'Vada Batter',
      'Senagalu (Split into Senaga Bydalu)'
    ],
    price: '₹15,500',
    image: '/images/machines/dosa-machine.jpg',
    category: 'wet-grinding'
  },
  {
    id: 4,
    name: 'Chilli Powder Machine',
    description: 'Specialized for spice powder making',
    uses: [
      'Rasam Powder',
      'Coriander Seeds Powder',
      'Red Chilli Powder',
      'Spice Blends'
    ],
    price: '₹14,200',
    image: '/images/machines/chilli-machine.jpg',
    category: 'spice-grinding'
  }
];

export const seeds = [
  { id: 1, name: 'Sorghum (Jowar)', pricePerKg: '₹45', benefits: 'Gluten-free, high fiber', image: '/images/seeds/jowar.jpg' },
  { id: 2, name: 'Wheat', pricePerKg: '₹35', benefits: 'Rich in protein and fiber', image: '/images/seeds/wheat.jpg' },
  { id: 3, name: 'Pearl Millets (Bajra)', pricePerKg: '₹50', benefits: 'Cooling effect, good for summer', image: '/images/seeds/bajra.jpg' },
  { id: 4, name: 'Finger Millet (Ragi)', pricePerKg: '₹60', benefits: 'High calcium, good for bones', image: '/images/seeds/ragi.jpg' }
];