const books = [
  // Fiction
  {
    title: 'The Night Circus',
    author: 'Erin Morgenstern',
    description: 'A magical competition between two illusionists in a mysterious traveling circus.',
    category: 'Fiction',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8231991-L.jpg',
  },
  {
    title: 'Little Fires Everywhere',
    author: 'Celeste Ng',
    description: 'Secrets and race tensions unravel in a quiet suburb after a curious custody battle.',
    category: 'Fiction',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/10594765-L.jpg',
  },

  // Non-Fiction
  {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    description: 'A brief history of humankind from the Stone Age to modern tech.',
    category: 'Non-Fiction',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/10829757-L.jpg',
  },
  {
    title: 'Educated',
    author: 'Tara Westover',
    description: 'A woman grows up in rural Idaho and goes on to earn a PhD against all odds.',
    category: 'Non-Fiction',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8235465-L.jpg',
  },

  // Science Fiction
  {
    title: 'Dune',
    author: 'Frank Herbert',
    description: 'On the desert planet Arrakis, a young man battles for control of spice.',
    category: 'Science Fiction',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/14649159-L.jpg',
  },
  {
    title: 'The Martian',
    author: 'Andy Weir',
    description: 'An astronaut is stranded on Mars and must find a way to survive.',
    category: 'Science Fiction',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8234920-L.jpg',
  },

  // Fantasy
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    description: 'Bilbo Baggins sets out on an unexpected journey with dwarves.',
    category: 'Fantasy',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/6979861-L.jpg',
  },
  {
    title: 'Mistborn: The Final Empire',
    author: 'Brandon Sanderson',
    description: 'A band of rebels fights against an immortal tyrant using magic.',
    category: 'Fantasy',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8234940-L.jpg',
  },

  // Mystery / Thriller
  {
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    description: 'A wife’s disappearance becomes a media circus with shocking twists.',
    category: 'Mystery / Thriller',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8234922-L.jpg',
  },
  {
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    description: 'A symbologist uncovers hidden clues in Da Vinci’s works.',
    category: 'Mystery / Thriller',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8234945-L.jpg',
  },

  // Historical Fiction
  {
    title: 'The Book Thief',
    author: 'Markus Zusak',
    description: 'Stories narrated by Death during Nazi Germany through a girl’s eyes.',
    category: 'Historical Fiction',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8319256-L.jpg',
  },
  {
    title: 'All the Light We Cannot See',
    author: 'Anthony Doerr',
    description: 'A blind French girl and a German soldier collide in occupied France.',
    category: 'Historical Fiction',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/10323258-L.jpg',
  },

  // Self-Help / Personal Development
  {
    title: 'Deep Work',
    author: 'Cal Newport',
    description: 'Focused work yields extraordinary results in a distracted world.',
    category: 'Self-Help / Personal Development',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/26314691-L.jpg',
  },
  {
    title: 'The Subtle Art of Not Giving a F*ck',
    author: 'Mark Manson',
    description: 'A no-nonsense approach to living a meaningful life.',
    category: 'Self-Help / Personal Development',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8108693-L.jpg',
  },

  // Biography / Memoir
  {
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    description: 'Comprehensive biography of Apple’s co-founder based on 40+ interviews.',
    category: 'Biography / Memoir',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/OL26742207M-L.jpg',
  },
  {
    title: 'Becoming',
    author: 'Michelle Obama',
    description: 'The former First Lady recounts her life—from Chicago to the White House.',
    category: 'Biography / Memoir',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8378721-L.jpg',
  },

  // Philosophy / Spirituality
  {
    title: 'Meditations',
    author: 'Marcus Aurelius',
    description: 'Personal reflections of a Roman emperor on virtue and life.',
    category: 'Philosophy / Spirituality',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8234975-L.jpg',
  },
  {
    title: 'Man’s Search for Meaning',
    author: 'Viktor E. Frankl',
    description: 'A psychotherapist’s reflection on surviving Nazi camps and finding purpose.',
    category: 'Philosophy / Spirituality',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8234980-L.jpg',
  },

  // Technology / Programming
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    description: 'A handbook of agile software craftsmanship for writing clean code.',
    category: 'Technology / Programming',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8234952-L.jpg',
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    description: 'Your journey to mastery as a software craftsman.',
    category: 'Technology / Programming',
    price: 99,
    countInStock: 120,
    coverImage: 'https://covers.openlibrary.org/b/id/8234953-L.jpg',
  },
  {
  title: 'The Trial',
  author: 'Franz Kafka',
  description: 'A haunting tale of an ordinary man who is arrested and prosecuted by an inaccessible authority.',
  category: 'Philosophy / Spirituality',
  price: 99,
  countInStock: 120,
  coverImage: 'https://covers.openlibrary.org/b/id/8281996-L.jpg',
},
{
  title: 'Nicomachean Ethics',
  author: 'Aristotle',
  description: 'A foundational work of Western moral philosophy exploring virtue and the good life.',
  category: 'Philosophy / Spirituality',
  price: 99,
  countInStock: 120,
  coverImage: 'https://covers.openlibrary.org/b/id/11203685-L.jpg',
},
{
  title: 'Crime and Punishment',
  author: 'Fyodor Dostoevsky',
  description: 'A psychological drama about guilt, redemption, and the moral dilemmas of a poor ex-student.',
  category: 'Historical Fiction',
  price: 99,
  countInStock: 120,
  coverImage: 'https://covers.openlibrary.org/b/id/11111817-L.jpg',
},
{
  title: 'Beyond Good and Evil',
  author: 'Friedrich Nietzsche',
  description: 'A provocative critique of traditional morality and a declaration of a new philosophical outlook.',
  category: 'Philosophy / Spirituality',
  price: 99,
  countInStock: 120,
  coverImage: 'https://covers.openlibrary.org/b/id/8234142-L.jpg',
},
{
  title: 'Letters to a Young Poet',
  author: 'Rainer Maria Rilke',
  description: 'A series of deeply philosophical and emotional letters guiding a young writer through life’s questions.',
  category: 'Self-Help / Personal Development',
  price: 99,
  countInStock: 120,
  coverImage: 'https://covers.openlibrary.org/b/id/10524307-L.jpg',
},

];

module.exports = books;
