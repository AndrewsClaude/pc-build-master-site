import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type SyntheticEvent,
} from 'react';
import { Icon } from './Icon';
import { leadForm, type LeadContactMethod, type LeadPayload } from '../config/leadForm';
import './LeadModal.css';

type LeadModalProps = {
  open: boolean;
  onClose: () => void;
};

type FieldErrors = {
  fullName?: string;
  contact?: string;
};

type Delivery = 'endpoint' | 'mailto' | 'none';

type LeadResponse = {
  ok?: boolean;
  error?: string;
};

type SubmitState =
  | { status: 'idle' }
  | { status: 'sending' }
  | { status: 'success'; delivery: Delivery; name: string }
  | { status: 'error'; message: string };

const NAME_PATTERN = /^[\p{L}][\p{L}\s'-]{1,59}$/u;
const EMAIL_PATTERN =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

function validateFullName(value: string): string | undefined {
  const normalized = value.trim().replace(/\s+/g, ' ');
  const parts = normalized.split(' ').filter(Boolean);

  if (!normalized) return 'Введите фамилию и имя.';
  if (parts.length < 2) return 'Укажите и фамилию, и имя: например, Иванов Иван.';
  if (normalized.length < 4) return 'Фамилия и имя слишком короткие.';
  if (!NAME_PATTERN.test(normalized)) {
    return 'Фамилия и имя могут содержать только буквы, пробел и дефис.';
  }

  return undefined;
}

function getTenDigitPhone(value: string): string {
  const digits = value.replace(/\D/g, '');

  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    return digits.slice(1);
  }

  return digits;
}

function validatePhone(value: string): string | undefined {
  const normalized = value.trim();

  if (!normalized) return 'Введите номер телефона.';
  if (!/^[+\d\s()-]+$/.test(normalized)) {
    return 'Телефон может содержать только цифры, пробелы, скобки, «+» и дефис.';
  }

  if (!/^\d{10}$/.test(getTenDigitPhone(normalized))) {
    return 'Введите телефон в формате +7 (999) 123-45-67.';
  }

  return undefined;
}

function formatPhone(value: string): string {
  const local = getTenDigitPhone(value);

  if (local.length !== 10) return value;

  return `+7 (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6, 8)}-${local.slice(8, 10)}`;
}

function validateEmail(value: string): string | undefined {
  const normalized = value.trim();

  if (!normalized) return 'Введите email.';
  if (normalized.length > 254) return 'Email слишком длинный.';
  if (
    !EMAIL_PATTERN.test(normalized) ||
    normalized.includes('..') ||
    normalized.startsWith('.') ||
    normalized.split('@')[0]?.endsWith('.')
  ) {
    return 'Введите корректный email, например name@example.com.';
  }

  return undefined;
}

async function deliverLead(payload: LeadPayload): Promise<Delivery> {
  const endpoint = leadForm.endpoint.trim();

  if (endpoint) {
    const isGoogleAppsScript = endpoint.includes('script.google.com');
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        // Apps Script не принимает preflight-запросы, поэтому отправляем
        // простой text/plain-запрос с JSON внутри.
        'Content-Type': isGoogleAppsScript
          ? 'text/plain;charset=utf-8'
          : 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get('content-type') ?? '';
    const result = contentType.includes('application/json')
      ? ((await response.json().catch(() => null)) as LeadResponse | null)
      : null;

    if (!response.ok) {
      throw new Error(result?.error ?? `Приёмник заявок ответил кодом ${response.status}`);
    }

    // Apps Script всегда отвечает 200, поэтому ошибку скрипта определяем по телу.
    if (result?.ok === false) {
      throw new Error(result.error ?? 'Приёмник заявок отклонил запрос');
    }

    return 'endpoint';
  }

  const email = leadForm.email.trim();

  if (email) {
    const subject = 'Заявка с сайта «Сборка ПК»';
    const body = [
      'Заявка с сайта «Сборка ПК»',
      '',
      `Фамилия и имя: ${payload.fullName}`,
      `Способ связи: ${payload.contactMethod === 'phone' ? 'Телефон' : 'Email'}`,
      `Контакт: ${payload.contact}`,
    ].join('\n');

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    return 'mailto';
  }

  return 'none';
}

export function LeadModal({ open, onClose }: LeadModalProps) {
  const uid = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fullNameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const successTitleRef = useRef<HTMLHeadingElement>(null);

  const [fullName, setFullName] = useState('');
  const [method, setMethod] = useState<LeadContactMethod>('phone');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const titleId = `${uid}-title`;
  const fullNameId = `${uid}-full-name`;
  const fullNameErrorId = `${uid}-full-name-error`;
  const contactId = `${uid}-contact`;
  const contactErrorId = `${uid}-contact-error`;

  const isSending = submitState.status === 'sending';
  const success = submitState.status === 'success';
  const activeTitleId = success ? `${uid}-success-title` : titleId;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      const frame = window.requestAnimationFrame(() => fullNameRef.current?.focus());
      return () => window.cancelAnimationFrame(frame);
    }

    if (dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, [open]);

  useEffect(() => {
    if (success) successTitleRef.current?.focus();
  }, [success]);

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setMethod('phone');
    setErrors({});
    setSubmitState({ status: 'idle' });
  };

  const handleClose = () => {
    if (success) resetForm();
    onClose();
  };

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    handleClose();
  };

  const handleBackdropClick = (event: ReactMouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) handleClose();
  };

  const handleFullNameChange = (value: string) => {
    setFullName(value);
    if (errors.fullName) {
      setErrors((current) => ({ ...current, fullName: validateFullName(value) }));
    }
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    if (errors.contact) {
      setErrors((current) => ({ ...current, contact: validatePhone(value) }));
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (errors.contact) {
      setErrors((current) => ({ ...current, contact: validateEmail(value) }));
    }
  };

  const handleMethodChange = (nextMethod: LeadContactMethod) => {
    setMethod(nextMethod);
    setErrors((current) => ({ ...current, contact: undefined }));
    if (submitState.status === 'error') setSubmitState({ status: 'idle' });
  };

  const handleContactBlur = () => {
    if (method === 'phone') {
      const error = validatePhone(phone);
      setErrors((current) => ({ ...current, contact: error }));
      if (!error && phone) setPhone(formatPhone(phone));
      return;
    }

    setErrors((current) => ({ ...current, contact: validateEmail(email) }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedFullName = fullName.trim().replace(/\s+/g, ' ');
    const fullNameError = validateFullName(normalizedFullName);
    const contactError = method === 'phone' ? validatePhone(phone) : validateEmail(email);

    if (fullNameError || contactError) {
      setErrors({ fullName: fullNameError, contact: contactError });
      if (fullNameError) {
        fullNameRef.current?.focus();
      } else {
        contactRef.current?.focus();
      }
      return;
    }

    const normalizedContact = method === 'phone' ? formatPhone(phone) : email.trim();
    if (method === 'phone') setPhone(normalizedContact);
    setFullName(normalizedFullName);
    setErrors({});
    setSubmitState({ status: 'sending' });

    try {
      const delivery = await deliverLead({
        fullName: normalizedFullName,
        contactMethod: method,
        contact: normalizedContact,
      });

      setSubmitState({
        status: 'success',
        delivery,
        name: normalizedFullName,
      });
    } catch (error) {
      // Подробности видны в консоли браузера (F12), посетителю показываем
      // короткое сообщение без внутренних деталей.
      console.error('[Форма заявки] Не удалось отправить заявку:', error);

      // На локальном компьютере показываем причину, чтобы владелец сайта
      // мог быстро найти проблему. На опубликованном сайте — только общий текст.
      const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      const detail = isLocal && error instanceof Error ? ` Причина: ${error.message}` : '';

      setSubmitState({
        status: 'error',
        message: `Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с мастером другим способом.${detail}`,
      });
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="lead-modal"
      aria-labelledby={activeTitleId}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className="lead-modal__panel">
        <button
          type="button"
          className="lead-modal__close"
          onClick={handleClose}
          aria-label="Закрыть форму"
        >
          <Icon name="close" size={19} />
        </button>

        {success ? (
          <div className="lead-modal__success">
            <span className="lead-modal__success-icon">
              <Icon name="check" size={30} />
            </span>
            <h2
              ref={successTitleRef}
              id={`${uid}-success-title`}
              className="lead-modal__success-title"
              tabIndex={-1}
            >
              {submitState.delivery === 'endpoint'
                ? 'Заявка отправлена'
                : submitState.delivery === 'mailto'
                  ? 'Письмо готово'
                  : 'Заявка заполнена'}
            </h2>
            <p className="lead-modal__success-text">
              Спасибо, <strong>{submitState.name}</strong>!
            </p>
            <p className="lead-modal__success-text">
              {submitState.delivery === 'endpoint'
                ? 'Мастер свяжется с вами по указанному контакту.'
                : submitState.delivery === 'mailto'
                  ? 'Почтовый клиент открыт. Отправьте письмо, чтобы заявка дошла до мастера.'
                  : 'Данные прошли проверку. Чтобы передать заявку, воспользуйтесь контактами мастера на сайте.'}
            </p>
            <button type="button" className="btn btn--primary lead-modal__success-button" onClick={handleClose}>
              Закрыть
            </button>
          </div>
        ) : (
          <>
            <div className="lead-modal__head">
              <span className="eyebrow">Заявка</span>
              <h2 id={titleId} className="lead-modal__title">
                Обсудить мой компьютер
              </h2>
              <p className="lead-modal__subtitle">
                Оставьте фамилию и имя, а также удобный способ связи — этого достаточно, чтобы
                обсудить задачу.
              </p>
            </div>

            <form className="lead-form" noValidate onSubmit={handleSubmit}>
              <div className="lead-form__field">
                <label className="lead-form__label" htmlFor={fullNameId}>
                  Ваша фамилия и имя
                </label>
                <input
                  ref={fullNameRef}
                  id={fullNameId}
                  className={`lead-form__input${errors.fullName ? ' is-invalid' : ''}`}
                  type="text"
                  name="fullName"
                  value={fullName}
                  onChange={(event) => handleFullNameChange(event.target.value)}
                  onBlur={() =>
                    setErrors((current) => ({
                      ...current,
                      fullName: validateFullName(fullName),
                    }))
                  }
                  placeholder="Иванов Иван"
                  autoComplete="name"
                  maxLength={60}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? fullNameErrorId : undefined}
                  required
                />
                {errors.fullName && (
                  <p className="lead-form__error" id={fullNameErrorId}>
                    {errors.fullName}
                  </p>
                )}
              </div>

              <fieldset className="lead-form__fieldset">
                <legend className="lead-form__label">Как с вами связаться?</legend>
                <div className="lead-form__methods">
                  <label
                    className={`lead-form__method${method === 'phone' ? ' is-active' : ''}`}
                  >
                    <input
                      type="radio"
                      name="contact-method"
                      value="phone"
                      checked={method === 'phone'}
                      onChange={() => handleMethodChange('phone')}
                    />
                    <span className="lead-form__method-icon">
                      <Icon name="phone" size={17} />
                    </span>
                    <span>Телефон</span>
                    <span className="lead-form__method-check" aria-hidden="true">
                      <Icon name="check" size={13} />
                    </span>
                  </label>

                  <label
                    className={`lead-form__method${method === 'email' ? ' is-active' : ''}`}
                  >
                    <input
                      type="radio"
                      name="contact-method"
                      value="email"
                      checked={method === 'email'}
                      onChange={() => handleMethodChange('email')}
                    />
                    <span className="lead-form__method-icon">
                      <Icon name="mail" size={17} />
                    </span>
                    <span>Email</span>
                    <span className="lead-form__method-check" aria-hidden="true">
                      <Icon name="check" size={13} />
                    </span>
                  </label>
                </div>
              </fieldset>

              <div className="lead-form__field">
                <label className="lead-form__label" htmlFor={contactId}>
                  {method === 'phone' ? 'Телефон' : 'Email'}
                </label>
                <input
                  ref={contactRef}
                  id={contactId}
                  className={`lead-form__input${errors.contact ? ' is-invalid' : ''}`}
                  type={method === 'phone' ? 'tel' : 'email'}
                  name={method === 'phone' ? 'phone' : 'email'}
                  value={method === 'phone' ? phone : email}
                  onChange={(event) =>
                    method === 'phone'
                      ? handlePhoneChange(event.target.value)
                      : handleEmailChange(event.target.value)
                  }
                  onBlur={handleContactBlur}
                  placeholder={method === 'phone' ? '+7 (999) 123-45-67' : 'name@example.com'}
                  autoComplete={method === 'phone' ? 'tel' : 'email'}
                  inputMode={method === 'phone' ? 'tel' : 'email'}
                  maxLength={method === 'phone' ? 20 : 254}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? contactErrorId : undefined}
                  required
                />
                {errors.contact && (
                  <p className="lead-form__error" id={contactErrorId}>
                    {errors.contact}
                  </p>
                )}
              </div>

              {submitState.status === 'error' && (
                <p className="lead-form__error-banner" role="alert">
                  {submitState.message}
                </p>
              )}

              <button
                type="submit"
                className="btn btn--primary lead-form__submit"
                disabled={isSending}
                aria-busy={isSending}
              >
                {isSending ? 'Отправляем…' : 'Отправить заявку'}
                <Icon name="arrow-right" />
              </button>

              <p className="lead-form__meta">Фамилия, имя и один контакт — этого достаточно.</p>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
