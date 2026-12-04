import { message } from '@k8ordo/i18n';

export const introduction = message({
  ja: '`setInterval`と`setTimeout`、`requestAnimationFrame`を、後始末を書かずにコンポーネントから使えるようになります。`useTimeout`の`restart`でウォッチドッグも作れます。',
  en: 'Use `setInterval`, `setTimeout` and `requestAnimationFrame` from a component without writing the cleanup, and build a watchdog with `useTimeout`’s `restart`.',
});

export const intervalTitle = message({
  ja: '一定の間隔',
  en: 'An interval',
});

export const intervalRun = message({
  ja: '`useInterval(ms, callback)`は、マウントされている間、`ms`ミリ秒ごとに最新の`callback`を呼びます。上の例は、5秒ごとにほかのウィンドウへ生きていることを知らせます。',
  en: '`useInterval(ms, callback)` calls the latest `callback` every `ms` milliseconds while mounted. The example tells another window this one is alive, every five seconds.',
});

export const intervalNull = message({
  ja: '`ms`に`null`を渡すと止まります。`ms`を別の値に変えると、そこから数え直します。',
  en: '`null` stops it, and a different `ms` starts the count again.',
});

export const timeoutTitle = message({
  ja: '1回の呼び出し',
  en: 'A timeout',
});

export const timeoutRun = message({
  ja: '`useTimeout(ms, callback)`は、マウントから`ms`ミリ秒後に`callback`を一度だけ呼びます。上の例は、3秒たったらヒントを表示します。',
  en: '`useTimeout(ms, callback)` calls the callback once, `ms` after mounting. The example shows a hint after three seconds.',
});

export const timeoutCancel = message({
  ja: 'その前にアンマウントされたときは呼びません。`ms`に`null`を渡すと取り消します。',
  en: 'It is not called if the component unmounts first, and `null` cancels it.',
});

export const restartTitle = message({
  ja: '`restart`',
  en: '`restart`',
});

export const restartCallout = message({
  ja: '知らせを受け取るたびに待ち直す',
  en: 'Each message starts the wait again',
});

export const restartWhat = message({
  ja: '`useTimeout`は`restart`を返します。`restart`を呼ぶと、その時点から待ち直します。呼ぶとコンポーネントは再描画されます。',
  en: '`useTimeout` returns `restart`, which starts the wait again from now. Calling it re-renders the component.',
});

export const restartWatchdog = message({
  ja: '上の例は、発表者のウィンドウを閉じるウォッチドッグです。閲覧者のウィンドウから知らせを受け取るたびに待ち直し、15秒受け取らなければ閉じます。',
  en: 'The example is a watchdog that closes the presenter’s window. Each sign of life from the viewer’s window starts the wait again, and fifteen seconds without one closes it.',
});

export const frameTitle = message({
  ja: 'フレームごと',
  en: 'Every frame',
});

export const frameRunningCallout = message({
  ja: '全件を描いたら止まる',
  en: 'Stops once every row is drawn',
});

export const frameRun = message({
  ja: '`useAnimationFrame(running, callback)`は、ブラウザが描画するフレームの前ごとに`callback`を呼び、フレームの時刻を渡します。`running`が`false`の間は呼びません。マウントしている間ずっと呼ぶなら`true`を渡します。',
  en: '`useAnimationFrame(running, callback)` calls `callback` before every frame the browser paints, with the frame’s timestamp. While `running` is `false` it calls nothing; pass `true` to call it for as long as the component is mounted.',
});

export const frameBatch = message({
  ja: '例は、長い一覧をフレームごとに50件ずつ足して描きます。一度に全件を描く長いタスクを作らずに済みます。',
  en: 'The example draws a long list fifty rows a frame, so no single task draws it all.',
});

export const frameLatest = message({
  ja: '`callback`は、最後にコミットした描画のものです。transitionがコミットされる前に来たフレームは同じ`count`を読むので、足すのはフレームの数ではなく1回分です。',
  en: '`callback` is the last committed render’s. Frames that come before the transition commits read the same `count`, so they add one batch, not one per frame.',
});

export const refusedTitle = message({
  ja: '拒まれる値',
  en: 'Refused values',
});

export const refusedMs = message({
  ja: '負の数や`Infinity`、`NaN`を`ms`に渡すと、`useInterval: ms must be a non-negative number of milliseconds or null`で始まるエラーになります。',
  en: 'A negative, infinite or `NaN` `ms` throws an error starting with `useInterval: ms must be a non-negative number of milliseconds or null`.',
});

export const refusedTimeout = message({
  ja: '`useTimeout`も同じ値を拒みます。エラーは`useTimeout:`で始まります。',
  en: '`useTimeout` refuses the same values, with `useTimeout:` at the start of the error.',
});
