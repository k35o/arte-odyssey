import { message } from '@k8ordo/i18n';

export const title = message({ ja: 'お問い合わせ', en: 'Contact' });
export const name = message({ ja: '名前', en: 'Name' });
export const email = message({ ja: 'メールアドレス', en: 'Email' });
export const body = message({ ja: '本文', en: 'Message' });
export const send = message({ ja: '送る', en: 'Send' });
export const sent = message({
  ja: 'お問い合わせを受け付けました',
  en: 'Your message has been received',
});
export const nameRequired = message({
  ja: '名前を入力してください',
  en: 'Enter your name',
});
export const nameTooLong = message({
  ja: '名前は40文字までです',
  en: 'A name is at most 40 characters',
});
export const emailInvalid = message({
  ja: 'メールアドレスの形で入力してください',
  en: 'Enter an email address',
});
export const bodyRequired = message({
  ja: '本文を入力してください',
  en: 'Enter a message',
});
