import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { navLinks } from '../data/content';
import { useScrolled, useScrollSpy } from '../hooks/useScroll';
import './Header.css';

type HeaderProps = {
  onDiscuss: () => void;
};

export function Header({ onDiscuss }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy();
  const scrolled = useScrolled(12);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    document.body.classList.add('menu-open');
    menuRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleDiscuss = () => {
    setMenuOpen(false);
    onDiscuss();
  };

  return (
    <>
      <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header__inner">
          <a href="#home" className="header__logo">
            <Logo />
          </a>

          <nav className="header__nav" aria-label="Основная навигация">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`header__link${active === link.section ? ' is-active' : ''}`}
                aria-current={active === link.section ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button type="button" className="btn btn--primary header__cta" onClick={handleDiscuss}>
            Обсудить мой компьютер
            <Icon name="arrow-right" />
          </button>

          <button
            ref={burgerRef}
            type="button"
            className={`header__burger${menuOpen ? ' is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <>
          <div className="mobile-menu__backdrop" onClick={closeMenu} aria-hidden="true" />
          <div
            id="mobile-menu"
            className="mobile-menu"
            ref={menuRef}
            tabIndex={-1}
            aria-label="Мобильное меню"
          >
            <nav className="mobile-menu__nav" aria-label="Мобильная навигация">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`mobile-menu__link${active === link.section ? ' is-active' : ''}`}
                  aria-current={active === link.section ? 'true' : undefined}
                  onClick={closeMenu}
                >
                  <span>{link.label}</span>
                  <Icon name="arrow-right" size={18} />
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="btn btn--primary mobile-menu__cta"
              onClick={handleDiscuss}
            >
              Обсудить мой компьютер
              <Icon name="arrow-right" />
            </button>
            <p className="mobile-menu__note">Сборка · подбор · апгрейд · ремонт</p>
          </div>
        </>
      )}
    </>
  );
}
