// Знаю, что регуляркой не покрыть RFC 5322 целиком — для формы подписки
// этого хватает. Реальная валидация всё равно на стороне сервера, когда
// он появится. Тут только отсечь явный мусор.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return EMAIL_RE.test(email.trim());
}

export default isValidEmail;
