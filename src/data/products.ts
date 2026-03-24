export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  emoji: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Animated Art Pack',
    image: '/placeholder.png',
    emoji: '🎨',
    description:
      'A vibrant collection of animated art assets for creators and designers. Includes 50+ high-quality animated illustrations in multiple formats, perfect for bringing your projects to life with color and motion.',
    shortDescription: 'Bring your creativity to life with 50+ animated art assets.',
    price: 1999,
  },
  {
    id: 2,
    name: 'Magic Sticker Set',
    image: '/placeholder.png',
    emoji: '✨',
    description:
      'Express yourself with our delightful Magic Sticker Set! Includes 100 fun, whimsical stickers for messaging apps, social media, and creative projects. Spread joy one sticker at a time.',
    shortDescription: '100 whimsical stickers to express your joyful side.',
    price: 999,
  },
  {
    id: 3,
    name: 'Joy Bundle',
    image: '/placeholder.png',
    emoji: '🎊',
    description:
      'The ultimate JoyVibe collection! Get everything — Animated Art Pack, Magic Sticker Set, and exclusive bonus content — at a special bundle price. The complete joy experience for creators who want it all.',
    shortDescription: 'Everything you need for maximum joy — at a bundle price!',
    price: 4999,
  },
]

export default products
