export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  priceDisplay: string;
  image: string;
  popular?: boolean;
}

export const services: Service[] = [
  {
    id: 'facial-brightening',
    name: 'Facial Brightening',
    description: 'Perawatan untuk kulit kusam dan tidak merata, membantu mencerahkan dan meratakan warna kulit.',
    price: 350000,
    priceDisplay: 'Rp350.000',
    image: '/images/contoh gambar.jpg',
    popular: true,
  },
  {
    id: 'acne-treatment',
    name: 'Acne Treatment',
    description: 'Penanganan jerawat aktif dan bekas jerawat dengan teknologi laser dan produk medis grade.',
    price: 550000,
    priceDisplay: 'Rp550.000',
    image: '/images/contoh gambar 2.jpg',
  },
  {
    id: 'laser-rejuvenation',
    name: 'Laser Rejuvenation',
    description: 'Peremajaan kulit menggunakan teknologi laser terkini untuk mengurangi kerutan dan meratakan tekstur.',
    price: 1200000,
    priceDisplay: 'Rp1.200.000',
    image: '/images/contoh gambar 3.jpg',
  },
  {
    id: 'body-slimming',
    name: 'Body Slimming',
    description: 'Perawatan pembentukan tubuh non-invasif menggunakan teknologi radiofrequency.',
    price: 850000,
    priceDisplay: 'Rp850.000',
    image: '/images/contoh gambar 4.jpg',
  },
];
