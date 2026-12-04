import { field } from '@k8ordo/field';
import { defineCookieState } from '@k8ordo/state';

// 表示の好み。Cookie に置くので、ページ（サーバー）はリクエストの Cookie
// から読み、JavaScript の無いフォームを受けた Server Action も書ける
export const prefsState = defineCookieState('prefs', {
  fields: {
    density: field.enum(['comfortable', 'compact'], {
      default: 'comfortable',
    }),
  },
});
