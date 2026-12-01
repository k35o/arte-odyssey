import { defineRoutes } from '@k8ordo/router';
import type { Match } from '@k8ordo/router';
import type { FC, ReactElement, ReactNode } from 'react';
import { describe, expect, it } from 'vite-plus/test';

import { buildTable } from '../generate/emit';
import { parseRouteTree } from '../grammar/tree';
import { FallbackBoundary } from './fallback-boundary';
import { renderMatch, renderNotFound } from './render';
import type { RouteRequest } from './request';

type Rendered = ReactElement<{
  readonly params: Readonly<Record<string, unknown>>;
  readonly children?: ReactNode;
}>;

type Handed = ReactElement<{
  readonly request?: RouteRequest;
  readonly children?: ReactNode;
}>;

const nothing: FC = () => null;
const components = new Map<string, FC>();
// 同一性で stack を検証するので、ファイルごとに別のラッパーを作る
const component = (file: string): FC => {
  const existing = components.get(file);
  if (existing !== undefined) return existing;
  const made: FC = nothing.bind(null);
  components.set(file, made);
  return made;
};

const { tree } = parseRouteTree(['layout.tsx', 'products/[id]/page.tsx']);
const routes = defineRoutes(buildTable(tree, component));

const clientReferences = new Map<string, FC>();
const clientReference = (file: string): FC => {
  const existing = clientReferences.get(file);
  if (existing !== undefined) return existing;
  const made: FC = Object.assign(() => null, {
    $$typeof: Symbol.for('react.client.reference'),
  });
  clientReferences.set(file, made);
  return made;
};
const clientRoutes = defineRoutes(buildTable(tree, clientReference));

const request: RouteRequest = { headers: new Headers(), cookies: new Map() };

describe('renderMatch', () => {
  it('hands the page the parsed params and the layouts above it the strings', () => {
    const match = routes.match('/products/7');
    expect(match).not.toBeNull();

    const rendered = renderMatch(match as Match, {
      pathname: '/products/7',
      params: { id: 7 },
    }) as Rendered;

    expect(rendered.type).toBe(component('layout.tsx'));
    expect(rendered.props.params).toStrictEqual({ id: '7' });
    const page = rendered.props.children as Rendered;
    expect(page.type).toBe(component('products/[id]/page.tsx'));
    expect(page.props.params).toStrictEqual({ id: 7 });
  });
});

describe('renderMatch with a search', () => {
  it('hands the search to the page alone', () => {
    const match = routes.match('/products/7') as Match;
    const rendered = renderMatch(match, {
      pathname: '/products/7',
      search: { q: 'shoes' },
    }) as ReactElement<{ search?: unknown; children?: ReactNode }>;

    expect(rendered.props.search).toBeUndefined();
    const page = rendered.props.children as ReactElement<{ search?: unknown }>;
    expect(page.props.search).toStrictEqual({ q: 'shoes' });
  });

  it('gives no page a search it did not declare', () => {
    const match = routes.match('/products/7') as Match;
    const rendered = renderMatch(match, {
      pathname: '/products/7',
    }) as ReactElement<{ children?: ReactNode }>;
    const page = rendered.props.children as ReactElement<object>;
    expect('search' in page.props).toBe(false);
  });
});

describe('renderMatch with a request', () => {
  it('hands it to every Server Component in the stack', () => {
    const rendered = renderMatch(routes.match('/products/7') as Match, {
      pathname: '/products/7',
      request,
    }) as Handed;

    expect(rendered.props.request).toBe(request);
    expect((rendered.props.children as Handed).props.request).toBe(request);
  });

  it('hands it to no Client Component in the stack, whose props are written into the page', () => {
    const rendered = renderMatch(clientRoutes.match('/products/7') as Match, {
      pathname: '/products/7',
      request,
    }) as Handed;

    expect(rendered.type).toBe(clientReference('layout.tsx'));
    expect('request' in rendered.props).toBe(false);
    const page = rendered.props.children as Handed;
    expect(page.type).toBe(clientReference('products/[id]/page.tsx'));
    expect('request' in page.props).toBe(false);
  });

  it('hands it to a Server Component above a Client Component page', () => {
    const rendered = renderMatch(routes.match('/products/7') as Match, {
      pathname: '/products/7',
      request,
      page: clientReference('products/[id]/page.tsx'),
    }) as Handed;

    expect(rendered.props.request).toBe(request);
    const boundary = rendered.props.children as Handed;
    const page = boundary.props.children as Handed;
    expect(page.type).toBe(clientReference('products/[id]/page.tsx'));
    expect('request' in page.props).toBe(false);
  });
});

const shell: FC = () => null;

describe('renderMatch for a shell', () => {
  it('hands the layouts the params the shell knows and its own pathname, and the fallback.tsx nothing', () => {
    const match = routes.match('/products/!fallback') as Match;

    const rendered = renderMatch(
      { ...match, params: {} },
      { pathname: '/products/!fallback', page: shell, shell: true },
    ) as Rendered & ReactElement<{ pathname: string }>;

    expect(rendered.type).toBe(component('layout.tsx'));
    expect(rendered.props.params).toStrictEqual({});
    expect(rendered.props.pathname).toBe('/products/!fallback');
    const boundary = rendered.props.children as Rendered;
    expect(boundary.type).toBe(FallbackBoundary);
    const leaf = boundary.props.children as ReactElement<object>;
    expect(leaf.type).toBe(shell);
    expect(leaf.props).toStrictEqual({});
  });
});

describe('renderNotFound', () => {
  it('answers inside the root layout, so the document keeps its frame', () => {
    const rendered = renderNotFound(routes, '/nowhere') as Rendered;

    expect(rendered.type).toBe(component('layout.tsx'));
    expect(rendered.props.params).toStrictEqual({});
    expect(rendered.props.children).toBeDefined();
  });

  it('writes a document of its own when there is no root layout', () => {
    const bare = defineRoutes(
      buildTable(parseRouteTree(['page.tsx']).tree, component),
    );
    const rendered = renderNotFound(bare, '/nowhere') as Rendered;

    expect(rendered.type).toBe('html');
  });

  it('hands a Server Component root layout the request', () => {
    const rendered = renderNotFound(routes, '/nowhere', request) as Handed;

    expect(rendered.props.request).toBe(request);
  });

  it('hands a Client Component root layout no request', () => {
    const rendered = renderNotFound(
      clientRoutes,
      '/nowhere',
      request,
    ) as Handed;

    expect(rendered.type).toBe(clientReference('layout.tsx'));
    expect('request' in rendered.props).toBe(false);
  });
});
