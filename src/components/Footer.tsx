import { Icon } from './Icon';
import { Logo } from './Logo';
import { navLinks } from '../data/content';
import { contacts, isContactReady } from '../config/contacts';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <Logo className="logo--footer" />
            </a>
            <p className="footer__description">
              Сборка, подбор комплектующих, апгрейд и ремонт компьютеров.
            </p>
            <ul className="footer__tags" aria-label="Направления работы">
              <li>Игровые ПК</li>
              <li>Рабочие ПК</li>
              <li>Бюджетные ПК</li>
            </ul>
          </div>

          <nav className="footer__col" aria-label="Разделы сайта">
            <h2 className="footer__col-title">Разделы</h2>
            <ul className="footer__links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__col-title">Контакты</h2>
            <ul className="footer__links">
              {contacts.map((contact) => (
                <li key={contact.id}>
                  {isContactReady(contact) ? (
                    <a
                      href={contact.href}
                      className="footer__link footer__contact-link"
                      {...(contact.href.startsWith('http')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {contact.label}
                      <Icon name="arrow-right" size={14} />
                    </a>
                  ) : (
                    <span className="footer__contact-pending">{contact.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} Сборка ПК. Все права защищены.</p>
          <p className="footer__disclaimer">
            Стоимость и условия обсуждаются индивидуально.
          </p>
          <a href="#home" className="footer__up">
            Наверх
            <Icon name="arrow-up" size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
