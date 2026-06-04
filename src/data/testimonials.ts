export interface Testimonial {
  name: string;
  age: number;
  location: string;
  rating: number;
  text: string;
  image: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Sari Wijayanti',
    age: 28,
    location: 'Jakarta Selatan',
    rating: 5,
    text: 'Hasilnya luar biasa! Kulit saya jauh lebih cerah dalam 2 minggu setelah facial brightening.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    date: '2025-03-15',
  },
  {
    name: 'Dewi Rahayu',
    age: 32,
    location: 'Sudirman',
    rating: 5,
    text: 'Dokternya ramah, penjelasannya detail. Jerawat saya berkurang drastis setelah 3 sesi.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    date: '2025-04-02',
  },
  {
    name: 'Andini Putri',
    age: 25,
    location: 'SCBD',
    rating: 5,
    text: 'Treatment Laser Rejuvenation sangat worth it. Wajah terasa lebih kencang dan pori-pori mengecil.',
    image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200',
    date: '2025-04-20',
  }
];
