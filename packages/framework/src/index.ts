/**
 * What an application's own code imports: the router's links, matching and
 * page types, named here so a framework application reads everything from
 * one package. Listed by name rather than `export *`, because the router also
 * exports what only a hand-written table or the framework's own runtime uses
 * (`index.test.ts` keeps the two lists honest). The router stays a peer and
 * is never bundled in, so a page and the framework share its one copy.
 */
export {
  bindParams,
  href,
  isNotFound,
  matchPath,
  normalizePathname,
  notFound,
  useMatch,
  usePageView,
  usePathname,
  usePendingPathname,
  withBase,
} from '@k8ordo/router';
export type {
  BoundParams,
  ErrorProps,
  LayoutProps,
  MatchablePattern,
  MatchOptions,
  PageProps,
  PageView,
  RegisteredNavigablePattern,
  RegisteredPageParams,
  RegisteredParams,
  RegisteredPattern,
  RouteContext,
} from '@k8ordo/router';
export type { RedirectTarget } from '@k8ordo/framework-engine/redirect';
export type { Paths } from './paths-type';
export { field } from './field';
// 推論した宣言の型を d.ts に書けるよう、宣言の型はここから出す。出さないと、
// 型が framework の dist の中の束ねた場所を指して書けなくなる
export type {
  BooleanData,
  EnumData,
  Field,
  FieldData,
  ListData,
  NumberData,
  ObjectData,
  ScalarData,
  TextBuilders,
  TextData,
  TextKind,
  TimeData,
  TimeKind,
  ValueOf,
  ValuesOf,
} from '@k8ordo/field';
