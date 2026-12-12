import type { CSSProperties } from 'react';
import { Icon, type IconName } from '../components/Icon';
import { contacts, isContactReady, type ContactId } from '../config/contacts';
import './Contacts.css';

const contactIcons: Record<ContactId, IconName> = {
  phone: 'phone',
  telegram: 'send',
  vk: 'vk',
  other: 'globe',
};

export function Contacts() {
  return (
    <section className="section contacts" id="contacts" aria-labelledby="contacts-title">
      <div className="container">
        <div className="contacts__shell">
          <div className="contacts__intro" data-reveal>
            <span className="eyebrow">Контакты</span>
            <h2 className="section-title" id="contacts-title">
              Остались вопросы? Свяжитесь с мастером!
            </h2>
            <p className="section-sub">
              Есть идея для будущей сборки, нужен апгрейд или компьютер требует ремонта?
              Напишите удобным способом.
            </p>

            <div className="contacts__note">
              <span className="contacts__note-icon">
                <Icon name="spark" size={18} />
              </span>
              <p>
                <strong>Начнём с задачи.</strong> Расскажите, для чего нужен компьютер и какой
                бюджет рассматриваете — этого достаточно, чтобы обсудить варианты.
              </p>
            </div>
          </div>

          <div className="contacts__grid">
            {contacts.map((contact, index) => {
              const ready = isContactReady(contact);
              const isExternal = contact.href.startsWith('http');

              const body = (
                <>
                  <div className="contact-card__head">
                    <span className="contact-card__icon">
                      <Icon name={contactIcons[contact.id]} size={21} />
                    </span>
                    {ready && (
                      <span className="contact-card__arrow" aria-hidden="true">
                        <Icon name="arrow-right" size={17} />
                      </span>
                    )}
                  </div>
                  <span className="contact-card__label">{contact.label}</span>
                  <span className="contact-card__value">{contact.value}</span>
                  <span className="contact-card__hint">
                    {ready ? contact.action : contact.description}
                  </span>
                </>
              );

              return ready ? (
                <a
                  key={contact.id}
                  href={contact.href}
                  className="contact-card"
                  data-reveal
                  style={{ '--d': `${index * 60}ms` } as CSSProperties}
                  {...(isExternal
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {body}
                </a>
              ) : (
                <div
                  key={contact.id}
                  className="contact-card contact-card--pending"
                  data-reveal
                  style={{ '--d': `${index * 60}ms` } as CSSProperties}
                >
                  {body}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
