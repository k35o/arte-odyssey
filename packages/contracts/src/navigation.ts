/**
 * What a `navigate` event says that decides whether the router takes it.
 * Spelled out rather than taking the event, because a `NavigateEvent` cannot
 * be constructed in a test — its destination is not constructible — and
 * this decision is the whole contract with the platform.
 */
export type NavigationFacts = Pick<
  NavigateEvent,
  'canIntercept' | 'hashChange' | 'downloadRequest' | 'navigationType'
> & {
  readonly formData: FormData | null;
  readonly destination: Pick<NavigationDestination, 'sameDocument'>;
};

/**
 * Whether `@k8ordo/router` intercepts a navigation: one it can, other than a
 * download, a reload, a form posted without JavaScript, or a move to a
 * fragment within the document, which the browser handles.
 *
 * A reload is a request for a fresh document, and a POST submission carries a
 * body only the server can act on: intercepting either means silently doing
 * nothing where the platform would have done the obvious thing. A GET form
 * has no `formData`, so the search-shaped navigations `@k8ordo/state` builds
 * still come through here.
 */
export const routerIntercepts = (event: NavigationFacts): boolean =>
  event.canIntercept &&
  // WebKit は fragment を外す移動（/p#a から /p）にも hashChange を立てるが、行き先を
  // 同じ文書とは言わず、横取りしなければ文書を読み込み直す。ブラウザに任せるのは
  // 文書の中の fragment への移動だけ
  !(event.hashChange && event.destination.sameDocument) &&
  event.downloadRequest === null &&
  event.navigationType !== 'reload' &&
  event.formData === null;
