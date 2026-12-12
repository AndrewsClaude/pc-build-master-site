import { Icon } from '../components/Icon';
import './Cta.css';

const checklist = [
  'Подбор комплектующих с учётом ваших задач и бюджета.',
  'Сборка игрового, рабочего или бюджетного компьютера.',
  'Апгрейд и ремонт уже имеющегося компьютера.',
];

type CtaProps = {
  onDiscuss: () => void;
};

export function Cta({ onDiscuss }: CtaProps) {
  return (
    <section className="cta-section" id="cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta" data-reveal>
          <div className="cta__grid">
            <div className="cta__content">
              <span className="eyebrow eyebrow--dark">Обсудим задачу</span>
              <h2 className="cta__title" id="cta-title">
                Нужен компьютер? Давайте подберём подходящий вариант!
              </h2>
              <p className="cta__text">
                Расскажите, для чего вам нужен ПК, какой бюджет вы рассматриваете или с какой
                проблемой столкнулись.
              </p>

              <ul className="cta__list">
                {checklist.map((item) => (
                  <li key={item}>
                    <span className="cta__check">
                      <Icon name="check" size={14} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="cta__aside">
              <div className="cta__note">
                <span className="cta__note-icon">
                  <Icon name="spark" size={20} />
                </span>
                <h3>Не откладывайте покупку комплектующих наугад.</h3>
                <p>
                  Планируете собирать ПК? Напишите мастеру до покупки деталей, чтобы заранее
                  обсудить конфигурацию и избежать ошибок при выборе.
                </p>
                <div className="cta__divider" />
                <p className="cta__terms">
                  <strong>Стоимость и условия обсуждаются индивидуально.</strong> Сначала
                  расскажите о своей задаче — вместе с мастером можно определить, какая услуга
                  вам необходима и во сколько она обойдётся.
                </p>
              </div>

              <button
                type="button"
                className="btn btn--primary cta__button"
                onClick={onDiscuss}
              >
                Обсудить мой компьютер
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
