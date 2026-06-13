// Единый источник данных — пользователи
// Используется: Profile, ShareProfile, CertificateConfirm

export const CURRENT_USER = 'elle_writer'

export const USERS = {
  'elle_writer': {
    username: 'elle_writer',
    name: 'Елена Морозова',
    bio: 'Пишу, чтобы понять. Читаю, чтобы жить.',
    about: 'Пишу рассказы и заметки о жизни. Люблю тишину, книги и кафе.',
    link: 'elle-writer.com',
    publications: 32,
    readers: '1.2K',
    following: 138,
    genres: ['Рассказ', 'Стихи', 'Миниатюра', 'Эссе', 'Заметки'],
    avatar: 'https://i.pravatar.cc/150?img=47',
    postIds: [1, 5, 6, 7],
  },
  'charles.m': {
    username: 'charles.m',
    name: 'Чарльз Мартин',
    bio: 'Слова — мой способ дышать.',
    about: 'Пишу о людях, городах и временах года.',
    link: null,
    publications: 18,
    readers: '847',
    following: 92,
    genres: ['Стихи', 'Эссе'],
    avatar: 'https://i.pravatar.cc/150?img=12',
    postIds: [2],
  },
  'ink.and.paper': {
    username: 'ink.and.paper',
    name: 'Анна Соловьёва',
    bio: 'Миниатюры о большом.',
    about: 'Люблю короткие истории с длинным послевкусием.',
    link: null,
    publications: 54,
    readers: '2.1K',
    following: 204,
    genres: ['Миниатюра', 'Рассказ'],
    avatar: 'https://i.pravatar.cc/150?img=33',
    postIds: [3],
  },
  'notes.by.l': {
    username: 'notes.by.l',
    name: 'Лера Белова',
    bio: 'Заметки из обычной жизни.',
    about: 'Пишу каждый день. Иногда получается хорошо.',
    link: null,
    publications: 11,
    readers: '312',
    following: 45,
    genres: ['Заметки', 'Дневник'],
    avatar: 'https://i.pravatar.cc/150?img=68',
    postIds: [4],
  },
}

export function getUser(username) {
  return USERS[username] || null
}
