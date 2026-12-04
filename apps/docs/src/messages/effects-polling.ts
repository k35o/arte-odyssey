import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: 'サーバーへの問い合わせを、返ってきた答えに合わせた間隔で繰り返せるようになります。間隔を延ばすのも止めるのも、`poll`の戻り値で書きます。',
  en: 'Ask a server again and again, at intervals its answers set. Backing off and stopping are both return values of `poll`.',
});

export const pollTitle = message({
  ja: '`poll`の戻り値',
  en: 'What `poll` returns',
});

export const pollAgainCallout = message({
  ja: '2秒後にもう一度呼ぶ',
  en: 'Asks again in two seconds',
});

export const pollStopCallout = message({
  ja: 'ポーリングを終える',
  en: 'Stops polling',
});

export const pollCall = message({
  ja: '`usePolling(key, poll)`は、マウントしたときに`poll`を呼びます。そのあとは`poll`が返したミリ秒だけ待ってもう一度呼び、`null`を返すまで繰り返します。',
  en: '`usePolling(key, poll)` calls `poll` once the component mounts, then again as many milliseconds later as it resolves to, until it resolves to `null`.',
});

export const pollInterval = message({
  ja: '次に呼ぶまでの間隔は、毎回`poll`が返します。失敗のあとに間隔を延ばすのも、終わりそうなときに早めに聞くのも、戻り値を変えるだけです。',
  en: 'Each answer sets the wait until the next call, so backing off after a failure, or asking sooner while something is about to finish, is a return value.',
});

export const pollLatest = message({
  ja: '`poll`は最新の描画のものが呼ばれ、いまのpropsとstateを読みます。1つ目の引数のキーは、その回のポーリングを始めたときのキーです。',
  en: '`poll` is the latest render’s, so it reads current props and state. The key it receives is the one this round started with.',
});

export const keyTitle = message({
  ja: 'キー',
  en: 'The key',
});

export const keyRestart = message({
  ja: 'キーが変わると、実行中の`poll`を`signal`で中断し、最初からやり直します。`null`を渡すとポーリングを止めます。上の例は、`mode`が`null`の間は問い合わせません。',
  en: 'A new key aborts the call in flight through `signal` and starts again, and `null` stops polling. The example asks nothing while `mode` is `null`.',
});

export const keyPrimitive = message({
  ja: 'キーは文字列か数値、真偽値で、`Object.is`で比べます。描画のたびに作るオブジェクトは毎回やり直しを起こすので、型エラーになります。やり直したい値から文字列を作って渡します。',
  en: 'A key is a string, a number or a boolean, compared with `Object.is`. An object made during render would restart polling every render, so it is a type error. Build a string from what should restart it.',
});

export const failureTitle = message({
  ja: '失敗',
  en: 'Failures',
});

export const failureThrow = message({
  ja: '`poll`がrejectされると、ポーリングは止まります。次の描画でコンポーネントがそのエラーで失敗し、いちばん近いエラーバウンダリが受け取ります。',
  en: 'A rejected `poll` stops polling, and the component fails with that error in its next render, for the nearest error boundary.',
});

export const failureInvalid = message({
  ja: '負の数や有限でない数を返したときも同じです。エラーは`usePolling: poll must resolve to a non-negative number of milliseconds or null`で始まります。',
  en: 'So does a `poll` that resolves to a negative or non-finite number, with an error starting with `usePolling: poll must resolve to a non-negative number of milliseconds or null`.',
});

export const failureKeep = message({
  ja: '失敗のあとも続けるなら、上のように`poll`の中でエラーを捕まえて、次までの間隔を返します。',
  en: 'To keep polling after a failure, catch it inside `poll` and return the delay, as above.',
});
