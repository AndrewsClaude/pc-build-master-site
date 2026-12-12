import type { CSSProperties } from 'react';
import { Icon } from '../components/Icon';
import { problems } from '../data/content';
import './Solutions.css';

export function Solutions() {
  return (
    <section className="section solutions" id="solutions" aria-labelledby="solutions-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Как помогаем</span>
          <h2 className="section-title" id="solutions-title">
            Компьютер под ваши задачи, а не наоборот
          </h2>
          <p className="section-sub">
            Не просто меняем детали, а решаем задачу: подбираем совместимые компоненты,
            объясняем выбор и предлагаем вариант, который подходит под ваши цели и бюджет.
          </p>
        </div>

        <div className="solutions__list">
          {problems.map((problem, index) => (
            <article
              key={problem.number}
              className="solution-row"
              data-reveal
              style={{ '--d': `${index * 80}ms` } as CSSProperties}
            >
              <div className="solution-row__side solution-row__side--problem">
                <span className="solution-row__tag">
                  <Icon name={problem.icon} size={15} />
                  Проблема {index + 1}
                </span>
                <h3 className="solution-row__title">{problem.title}</h3>
                <span className="solution-row__watermark" aria-hidden="true">
                  <Icon name={problem.icon} size={92} />
                </span>
              </div>

              <div className="solution-row__link" aria-hidden="true">
                <span className="solution-row__line" />
                <span className="solution-row__badge">
                  <Icon name="arrow-right" size={18} />
                </span>
                <span className="solution-row__line" />
              </div>

              <div className="solution-row__side solution-row__side--solution">
                <span className="solution-row__tag solution-row__tag--accent">
                  <Icon name="spark" size={15} />
                  Решение {index + 1}
                </span>
                <h3 className="solution-row__title">{problem.solutionTitle}</h3>
                <p className="solution-row__text">
                  <strong>{problem.solutionProcess}</strong>
                  <span className="solution-row__arrow-text" aria-hidden="true">
                    →
                  </span>{' '}
                  {problem.solutionText}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
