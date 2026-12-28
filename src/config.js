export const CONFIG = {
  authorName: 'Pastor Adamu Stephen Sako',
  whatsappNumber: '2348000000000',
  bank: {
    bankName: 'Your Bank Name',
    accountName: 'ADAMU STEPHEN SAKO',
    accountNumber: '0000000000',
  },
  selarStore: 'https://selar.co/m/stephensako',
  email: 'hello@transformersinternational.org',
  socials: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    tiktok: 'https://tiktok.com/',
    x: 'https://x.com/',
  },
  prices: {
    paperback: 5000,
    ebook: 3000,
    bundlePaperback: 12000,
    bundlePaperbackWas: 15000,
    bundleEbook: 7500,
    bundleEbookWas: 9000,
  },
}

export const BOOKS = [
  {
    id: 'money',
    badge: 'Money & Wealth',
    title: 'Things My Parents Did Not Tell Me About Money',
    subtitle: 'The Knowledge They Did Not Share. The Wealth You Deserve.',
    hook: 'Money is part of everyday life, yet many of us grew up without the right knowledge about it. We were taught to work hard, be honest and avoid waste — but there are deeper lessons our parents never shared.',
    cover: '/books/money-front.jpg',
    spread: '/books/money-spread.jpg',
    alternateCover: '/books/money-green-front.jpg',
    selar: CONFIG.selarStore,
    points: [
      'What money really is and where it can be found',
      'The four money personalities — and which one you are',
      'Proven steps to make money ethically and consistently',
      'How to manage your money with wisdom and discipline',
      'A simple budgeting approach that works',
      'How to multiply your income and build long-term wealth',
    ],
  },
  {
    id: 'seed',
    badge: 'Biblical Wealth',
    title: 'From Seed to Wealth',
    subtitle: 'A Biblical Perspective on Creating, Managing and Multiplying Wealth',
    hook: 'A practical, Bible-based guide showing how ordinary people can turn God-given potential, resources and opportunities into lasting prosperity — and use wealth for God’s purposes.',
    cover: '/books/seed-front.jpg',
    spread: '/books/seed-spread.jpg',
    selar: CONFIG.selarStore,
    points: [
      'The biblical foundation for wealth creation',
      'Lessons from men and women in the Bible',
      'The power of stewardship and the seed principle',
      'Practical financial intelligence for everyday life',
      'How to be productive, start small and grow steadily',
      'How to use wealth to bless others and advance God’s kingdom',
    ],
  },
  {
    id: 'time',
    badge: 'Purpose & Time',
    title: 'Time: The Wealth You Cannot Buy',
    subtitle: 'How to Convert Your Time, Ideas and Purpose into a Life of Impact',
    hook: 'What if the greatest wealth you possess is not the money in your bank account, the property you own or the opportunities available to you, but the time you have been given?',
    cover: '/books/time-front.jpg',
    spread: '/books/time-spread.jpg',
    selar: CONFIG.selarStore,
    points: [
      'Understand time as a gift and responsibility entrusted to us by God',
      'Discover your purpose and align your daily activities with it',
      'Convert time into knowledge, skills, ideas, products and meaningful work',
      'Develop your mind and cultivate habits that produce lasting growth',
      'Overcome procrastination, distractions and unproductive habits',
      'Build meaningful relationships, serve others and leave a lasting legacy',
    ],
  },
]

export const BUNDLE = {
  id: 'bundle',
  title: 'The Complete Transformation Bundle — All 3 Books',
  selar: CONFIG.selarStore,
}

export const naira = (n) => '₦' + n.toLocaleString('en-NG')
export const formatLabel = (f) => (f === 'paperback' ? 'Paperback' : 'eBook')

export function unitPrice(id, format) {
  if (id === BUNDLE.id) {
    return format === 'paperback'
      ? CONFIG.prices.bundlePaperback
      : CONFIG.prices.bundleEbook
  }
  return format === 'paperback' ? CONFIG.prices.paperback : CONFIG.prices.ebook
}

export function itemTitle(id) {
  if (id === BUNDLE.id) return BUNDLE.title
  return BOOKS.find((b) => b.id === id)?.title ?? id
}

export function itemSelar(id) {
  if (id === BUNDLE.id) return BUNDLE.selar
  return BOOKS.find((b) => b.id === id)?.selar ?? CONFIG.selarStore
}

export function waLink(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
}
