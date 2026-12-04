import { message } from '@k8ordo/i18n';

export const title = message({ ja: '外部システム', en: 'External systems' });
export const connection = message({
  ja: (online: boolean) => (online ? 'オンライン' : 'オフライン'),
  en: (online) => (online ? 'Online' : 'Offline'),
});
export const lastKey = message({
  ja: (key: string) => `最後に押したキー：${key}`,
  en: (key) => `Last key pressed: ${key}`,
});
export const noKey = message({
  ja: 'キーはまだ押されていません',
  en: 'No key pressed yet',
});
export const loading = message({ ja: '読み込み中', en: 'Loading' });
