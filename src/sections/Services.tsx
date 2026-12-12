import type { CSSProperties } from 'react';
import { Icon } from '../components/Icon';
import { services } from '../data/content';
import './Services.css';

type ServicesProps = {
  onDiscuss: () => void;
};

export function Services({ onDiscuss }: ServicesProps) {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Услуги</span>
          <h2 className="section-title" id="services-title">
            Всё необходимое для вашего компьютера
          </h2>
          <p className="section-sub">
            От подбора комплектующих до сборки, модернизации и ремонта — поможем на каждом
            этапе и объясним, что действительно нужно в вашем случае.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="service-card"
              data-reveal
              style={{ '--d': `${index * 65}ms` } as CSSProperties}
            >
              <div className="service-card__top">
                <span className="service-card__icon">
                  <Icon name={service.icon} size={23} />
                </span>
                <span className="service-card__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__text">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="services__note" data-reveal>
          <p>
            Не уверены, какая услуга нужна? Опишите задачу — подскажем, что подойдёт именно вам.
          </p>
          <button type="button" className="services__note-link" onClick={onDiscuss}>
            Обсудить задачу
            <Icon name="arrow-right" size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
