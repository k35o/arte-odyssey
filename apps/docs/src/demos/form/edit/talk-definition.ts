import { field } from '@k8ordo/field';
import { defineForm } from '@k8ordo/form';

import * as m from '../../../messages';

// ディレクティブ無し: ページ（Server Component）だけが読む。文言は関数のまま
// 渡すので、描画の中で formFields が呼んだときのロケールで引かれる。
export const talkForm = defineForm({
  fields: {
    title: field.string({
      required: true,
      maxLength: 60,
      messages: {
        valueMissing: m.formEdit.demoTitleMissing,
        tooLong: m.formEdit.demoTitleTooLong,
      },
    }),
    public: field.boolean(),
  },
});
