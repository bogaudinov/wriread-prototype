// Единый источник данных — сертификаты
// Используется: Certificates, CertificateDetail, SelectWork, CertificateConfirm

export const UNCERTIFIED_WORKS = [
  { id: 101, title: 'Тишина после дождя',    genre: 'Миниатюра', date: '1 июн 2026'  },
  { id: 102, title: 'Письма никому',          genre: 'Эссе',      date: '28 мая 2026' },
  { id: 103, title: 'Последний вечер лета',   genre: 'Рассказ',   date: '20 мая 2026' },
  { id: 104, title: 'Голос в темноте',        genre: 'Стихи',     date: '15 мая 2026' },
  { id: 105, title: 'Утренний ритуал',        genre: 'Заметки',   date: '8 мая 2026'  },
]

export const CERTIFICATES = [
  {
    id: 1, title: 'Когда тишина громче слов',  certId: 'WR-YFJA-19128-YC8E',
    genre: 'Рассказ',   author: 'Елена Морозова', username: 'elle_writer', postId: 1,
    date: '24 мая 2026', time: '16:32:18 (UTC+3)',
    sha: 'a3f9b2c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1',
  },
  {
    id: 2, title: 'Хранитель забытых историй', certId: 'WR-5B99-287-0A99',
    genre: 'Рассказ',   author: 'Елена Морозова', username: 'elle_writer', postId: 5,
    date: '18 мая 2026', time: '09:15:44 (UTC+3)',
    sha: 'b4e8c3f2a1d0e9f8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4',
  },
  {
    id: 3, title: 'Письма из прошлого',        certId: 'WR-F044-4EBF-1A10',
    genre: 'Проза',     author: 'Елена Морозова', username: 'elle_writer', postId: null,
    date: '12 мая 2026', time: '21:47:03 (UTC+3)',
    sha: 'c5f1d0e3b2a4f7e6c8d9b0a1e2f3c4d5b6a7f8e9c0d1b2a3f4e5c6d7b8a9f0e1',
  },
  {
    id: 4, title: 'Между строк',               certId: 'WR-H20X-1F3A-78AC',
    genre: 'Поэзия',    author: 'Елена Морозова', username: 'elle_writer', postId: 7,
    date: '5 мая 2026',  time: '16:20:57 (UTC+3)',
    sha: 'd6a2e1f4c3b5e0f9d8c7b6a5e4f3d2c1b0a9e8f7d6c5b4a3e2f1d0c9b8a7e6f5',
  },
  {
    id: 5, title: 'Сцена без названия',        certId: 'WR-3A7B-8C10-DE1F',
    genre: 'Сценарий',  author: 'Елена Морозова', username: 'elle_writer', postId: null,
    date: '28 апр 2026', time: '11:08:22 (UTC+3)',
    sha: 'e7b3f2a5d4c6f1e0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6',
  },
  {
    id: 6, title: 'Разные заметки',            certId: 'WR-6F18-303C-4B5A',
    genre: 'Заметки',   author: 'Елена Морозова', username: 'elle_writer',
    date: '15 апр 2026', time: '08:55:11 (UTC+3)',
    sha: 'f8c4a3b6e5d7f2a1e0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7',
  },
]

export function getCertificate(id) {
  return CERTIFICATES.find(c => c.id === Number(id)) || null
}

export function getWork(id) {
  return UNCERTIFIED_WORKS.find(w => w.id === Number(id)) || null
}
