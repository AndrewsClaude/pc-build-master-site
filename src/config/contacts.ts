/**
 * Контактные данные мастера.
 *
 * ЭТО ЕДИНСТВЕННОЕ МЕСТО, ГДЕ НУЖНО ЗАМЕНИТЬ ДАННЫЕ ПЕРЕД ПУБЛИКАЦИЕЙ.
 * Пока `href` пустой, карточка не является ссылкой и показывает заполнитель.
 * Как только вы добавите корректную ссылку, карточка автоматически станет кликабельной.
 *
 * Примеры заполнения:
 *   phone:    { value: '+7 (900) 123-45-67', href: 'tel:+79001234567' }
 *   telegram: { value: '@master_pc',         href: 'https://t.me/master_pc' }
 *   vk:       { value: 'vk.com/master_pc',   href: 'https://vk.com/master_pc' }
 *   other:    { value: 'WhatsApp',           href: 'https://wa.me/79001234567' }
 */
export type ContactId = 'phone' | 'telegram' | 'vk' | 'other';

export type ContactChannel = {
  id: ContactId;
  label: string;
  value: string;
  href: string;
  action: string;
  description: string;
};

export const contacts: ContactChannel[] = [
  {
    id: 'phone',
    label: 'Телефон',
    value: '+7 (___) ___-__-__',
    href: '',
    action: 'Позвонить',
    description: 'Звонок или сообщение',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@username',
    href: '',
    action: 'Написать',
    description: 'Быстрый способ связи',
  },
  {
    id: 'vk',
    label: 'ВКонтакте',
    value: 'vk.com/username',
    href: '',
    action: 'Открыть',
    description: 'Сообщения и обсуждение',
  },
  {
    id: 'other',
    label: 'Другие соцсети',
    value: 'Ссылка на профиль',
    href: '',
    action: 'Перейти',
    description: 'Дополнительный канал связи',
  },
];

/** Ссылка считается готовой, если она задана и ведёт на реальный адрес. */
export function isContactReady(contact: ContactChannel): boolean {
  const { href } = contact;
  return href.trim().length > 0 && !href.includes('__') && href !== '#';
}
