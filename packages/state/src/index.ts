export { definePageState, urlReader } from './page-state';
export type { PageState } from './page-state';
export { field } from './fields';
export type { HashField, StoredFields, UrlField, UrlFields } from './fields';
// 利用者が推論した定義の型を d.ts に書けるよう、宣言の型はすべてここから出す。
// 出さないと、型が state の dist の中の束ねた場所を指して書けなくなる
export type {
  BooleanData,
  EnumData,
  Field,
  FieldData,
  Flag,
  ListData,
  Message,
  FieldMessages,
  NumberData,
  ObjectData,
  ScalarData,
  StateBuilders,
  TextData,
  TextKind,
  TimeData,
  TimeKind,
  ValueOf,
  ValuesOf,
} from '@k8ordo/field';
export { defineLocalState, defineSessionState } from './storage-state';
export type { LocalState, SessionState } from './storage-state';
export { defineCookieState } from './cookie-state';
export type { CookieState } from './cookie-state';
export { defineMemoryState } from './memory-state';
export type { MemoryState } from './memory-state';
export { useAppState } from './use-app-state';
export type { AnyState } from './use-app-state';
export type { UpdateHandle } from './store/core';
export type { UpdateOptions } from './store/page-store';
export type { Versioning, VersionedOptions } from './row/codec';
export type { UrlInput } from './url/codec';
