'use client';

import { createContext } from 'react';
import type { Context } from 'react';

import type { RequestSeed } from './request-seed';

/**
 * The `RequestSeed` the tree below renders its first time with, or `null`
 * where nothing seeds it. `@k8ordo/framework`'s runtime provides it from
 * the payload, and `@k8ordo/state`'s `StateSeed` from what the application
 * hands it; `useAppState` reads it for the server and hydration renders.
 */
// 各パッケージがこのモジュールを同梱するので、globalThis に置いて 1 つの
// context を指す
const KEY = Symbol.for('@k8ordo/state/request-seed');

type Global = { [KEY]?: Context<RequestSeed | null> };

export const RequestSeedContext: Context<RequestSeed | null> = ((
  globalThis as Global
)[KEY] ??= createContext<RequestSeed | null>(null));
