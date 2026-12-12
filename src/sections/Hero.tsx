import { Icon } from '../components/Icon';
import { HeroVisual } from '../components/HeroVisual';
import './Hero.css';

const features = [
  'Подбор под задачи и бюджет',
  'Проверка совместимости',
  'Помощь на всех этапах',
];

type HeroProps = {
  onDiscuss: () => void;
};

export function Hero({ onDiscuss }: HeroProps) {
  return (
    <section className="hero" id="home">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">
            Соберём компьютер{' '}
            <br />
            <span className="hero__accent">под ваши задачи</span>{' '}
            <br />
            и бюджет
          </h1>

          <h2 className="hero__lead">
            Игровые, рабочие и бюджетные ПК, подбор комплектующих, апгрейд и ремонт. Поможем
            разобраться с выбором и подобрать подходящее решение, даже если вы не разбираетесь
            в характеристиках компьютеров.
          </h2>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onDiscuss}>
              Обсудить мой компьютер
              <Icon name="arrow-right" />
            </button>
            <a href="#services" className="btn btn--ghost">
              Посмотреть услуги
              <Icon name="arrow-right" />
            </a>
          </div>

          <ul className="hero__features">
            {features.map((feature) => (
              <li key={feature}>
                <Icon name="check" size={16} />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
