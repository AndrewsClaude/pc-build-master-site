/**
 * Настройки доставки заявок из формы «Обсудить мой компьютер».
 *
 * endpoint — URL приёмника заявок. Для Google Таблиц это URL веб-приложения
 * Google Apps Script (заканчивается на /exec). Форма автоматически отправляет
 * такие заявки как text/plain, чтобы Apps Script не блокировал CORS preflight.
 *
 * email — запасной вариант: почтовый адрес мастера. Если endpoint не указан,
 * после проверки формы откроется почтовый клиент с готовым письмом.
 *
 * Пока оба поля пусты, форма проверяет данные, но не отправляет их.
 */
export const leadForm = {
  endpoint: 'https://script.google.com/macros/s/AKfycbxgofw9-1dGxOfPueTFK-h6gp0_MSEITWEsJKk8ncF-dNV3fUtLD-Mf_FJPEW7aaMxi/exec',
  email: '',
};

export type LeadContactMethod = 'phone' | 'email';

export type LeadPayload = {
  fullName: string;
  contactMethod: LeadContactMethod;
  contact: string;
};
