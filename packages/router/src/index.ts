export { normalizePathname, TreePathname } from '@k8ordo/contracts';

export { withBase, withoutBase } from './base';
export type { ErrorComponent, ErrorProps } from './boundary';
export { defineRoutes } from './define-routes';
export type {
  Match,
  NavigablePatternOf,
  PatternOf,
  RouteComponent,
  RouteNode,
  Routes,
  RoutesRecord,
} from './define-routes';
export { bindParams, href } from './links';
export type { BoundParams } from './links';
export { BrowserPathname, PathnameProvider, usePathname } from './location';
export { matchPath, useMatch } from './match';
export { isNotFound, notFound } from './not-found';
export type { MatchablePattern, MatchOptions } from './match';
export {
  NavigationGeneration,
  useInterceptedNavigation,
  usePendingPathname,
} from './navigation';
export type { NavigationHandler } from './navigation';
export type {
  ParamsOf,
  ParamsSchemaFor,
  ParamValue,
  ParsedParams,
  ParsedParamsMap,
  PathFor,
  SchemaOutput,
} from './paths';
export type {
  LayoutProps,
  PageProps,
  Register,
  RegisteredNavigablePattern,
  RegisteredPageParams,
  RegisteredParams,
  RegisteredPattern,
  RouteContext,
} from './register';
export { Outlet } from './outlet';
export { ShownPage, usePageShow } from './page-show';
export type { PageShow, Shown } from './page-show';
export { Router, useParams, useRoute } from './router';
