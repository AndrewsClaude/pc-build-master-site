import type { CSSProperties } from 'react';
import { Icon } from '../components/Icon';
import { problems } from '../data/content';
import './Problems.css';

export function Problems() {
  return (
    <section className="section problems" id="problems" aria-labelledby="problems-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Знакомые ситуации</span>
          <h2 className="section-title" id="problems-title">
            Не знаете, с чего начать выбор компьютера?
          </h2>
          <p className="section-sub">
            Если вы узнали себя хотя бы в одной из этих ситуаций — это уже повод спокойно
            обсудить задачу и найти понятное решение.
          </p>
        </div>

        <div className="problems__grid">
          {problems.map((problem, index) => (
            <article
              key={problem.number}
              className="problem-card"
              data-reveal
              style={{ '--d': `${index * 80}ms` } as CSSProperties}
            >
              <div className="problem-card__top">
                <span className="problem-card__num">{problem.number}</span>
                <span className="problem-card__icon">
                  <Icon name={problem.icon} size={21} />
                </span>
              </div>
              <h3 className="problem-card__title">{problem.title}</h3>
              <p className="problem-card__text">«{problem.text}»</p>
            </article>
          ))}
        </div>

        <a href="#solutions" className="problems__bridge" data-reveal>
          <span>Посмотрите, как это решается</span>
          <span className="problems__bridge-icon">
            <Icon name="arrow-down" size={17} />
          </span>
        </a>
      </div>
    </section>
  );
}
