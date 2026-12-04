import { ApiEntry } from '../../../../components/api-entry';
import { DocPage } from '../../../../components/doc-page';
import * as m from '../../../../messages';

const t = m.effectsReference;
const FROM = '@k8ordo/effects';
const FROM_TESTING = '@k8ordo/effects/testing';

export default function EffectsReferencePage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/effects/reference">
      <ApiEntry
        from={FROM}
        id="use-online"
        name="useOnline"
        returns={{ type: 'boolean', description: t.onlineReturns }}
        signature="useOnline(): boolean"
        summary={t.onlineSummary}
      />

      <ApiEntry
        caveats={t.fullscreenCaveats}
        from={FROM}
        id="use-fullscreen"
        name="useFullscreen"
        returns={{
          type: '[boolean, (fullscreen: boolean) => Promise<void>]',
          description: t.fullscreenReturns,
        }}
        signature="useFullscreen(): [boolean, (fullscreen: boolean) => Promise<void>]"
        summary={t.fullscreenSummary}
      />

      <ApiEntry
        caveats={t.scrollCaveats}
        from={FROM}
        id="use-scroll-direction"
        name="useScrollDirection"
        params={[
          {
            name: 'options.threshold',
            type: 'number = 0',
            description: t.scrollThreshold,
          },
        ]}
        returns={{
          type: 'ScrollDirection | null',
          description: t.scrollReturns,
        }}
        signature={`useScrollDirection(
  options?: ScrollDirectionOptions,
): ScrollDirection | null`}
        summary={t.scrollSummary}
      />

      <ApiEntry
        caveats={t.eventCaveats}
        from={FROM}
        id="use-window-event"
        name="useWindowEvent"
        params={[
          {
            name: 'type',
            type: '(K extends keyof WindowEventMap) | null',
            description: t.eventType,
          },
          {
            name: 'handler',
            type: '(event: WindowEventMap[K]) => void',
            description: t.eventHandler,
          },
        ]}
        signature={`useWindowEvent<K extends keyof WindowEventMap>(
  type: K | null,
  handler: (event: WindowEventMap[K]) => void,
): void`}
        summary={t.windowEventSummary}
      />

      <ApiEntry
        caveats={t.eventCaveats}
        from={FROM}
        id="use-document-event"
        name="useDocumentEvent"
        params={[
          {
            name: 'type',
            type: '(K extends keyof DocumentEventMap) | null',
            description: t.eventType,
          },
          {
            name: 'handler',
            type: '(event: DocumentEventMap[K]) => void',
            description: t.eventHandler,
          },
        ]}
        signature={`useDocumentEvent<K extends keyof DocumentEventMap>(
  type: K | null,
  handler: (event: DocumentEventMap[K]) => void,
): void`}
        summary={t.documentEventSummary}
      />

      <ApiEntry
        caveats={t.channelCaveats}
        from={FROM}
        id="use-broadcast-channel"
        name="useBroadcastChannel"
        params={[
          {
            name: 'name',
            type: 'string | null',
            description: t.channelName,
          },
          {
            name: 'options.parse',
            type: '(data: unknown) => T | undefined',
            description: t.channelParse,
          },
          {
            name: 'options.onMessage',
            type: '((message: T) => void) | undefined',
            description: t.channelOnMessage,
          },
        ]}
        returns={{
          type: '(message: T) => void',
          description: t.channelReturns,
        }}
        signature={`useBroadcastChannel<T>(
  name: string | null,
  options: BroadcastChannelOptions<T>,
): (message: T) => void`}
        summary={t.channelSummary}
      />

      <ApiEntry
        caveats={t.intervalCaveats}
        from={FROM}
        id="use-interval"
        name="useInterval"
        params={[
          { name: 'ms', type: 'number | null', description: t.intervalMs },
          {
            name: 'callback',
            type: '() => void',
            description: t.timerCallback,
          },
        ]}
        signature="useInterval(ms: number | null, callback: () => void): void"
        summary={t.intervalSummary}
      />

      <ApiEntry
        caveats={t.timeoutCaveats}
        from={FROM}
        id="use-timeout"
        name="useTimeout"
        params={[
          { name: 'ms', type: 'number | null', description: t.timeoutMs },
          {
            name: 'callback',
            type: '() => void',
            description: t.timerCallback,
          },
        ]}
        returns={{ type: '() => void', description: t.timeoutReturns }}
        signature={`useTimeout(
  ms: number | null,
  callback: () => void,
): () => void`}
        summary={t.timeoutSummary}
      />

      <ApiEntry
        from={FROM}
        id="use-animation-frame"
        name="useAnimationFrame"
        params={[
          { name: 'running', type: 'boolean', description: t.frameRunning },
          {
            name: 'callback',
            type: '(time: DOMHighResTimeStamp) => void',
            description: t.frameCallback,
          },
        ]}
        signature={`useAnimationFrame(
  running: boolean,
  callback: (time: DOMHighResTimeStamp) => void,
): void`}
        summary={t.frameSummary}
      />

      <ApiEntry
        caveats={t.pollingCaveats}
        from={FROM}
        id="use-polling"
        name="usePolling"
        params={[
          { name: 'key', type: 'K | null', description: t.pollingKey },
          {
            name: 'poll',
            type: '(key: K, signal: AbortSignal) => Promise<number | null>',
            description: t.pollingPoll,
          },
        ]}
        signature={`usePolling<K extends PollingKey>(
  key: K | null,
  poll: (key: K, signal: AbortSignal) => Promise<number | null>,
): void`}
        summary={t.pollingSummary}
      />

      <ApiEntry
        caveats={t.defineCaveats}
        from={FROM}
        id="define-resource"
        name="defineResource"
        params={[
          {
            name: 'options.load',
            type: '(key: K) => Promise<T>',
            description: t.defineLoad,
          },
        ]}
        returns={{ type: 'Resource<K, T>', description: t.defineReturns }}
        signature={`defineResource<K extends ResourceKey, T>(
  options: ResourceOptions<K, T>,
): Resource<K, T>`}
        summary={t.defineSummary}
      />

      <ApiEntry
        caveats={t.useResourceCaveats}
        from={FROM}
        id="use-resource"
        name="useResource"
        params={[
          {
            name: 'resource',
            type: 'Resource<K, T>',
            description: t.useResourceResource,
          },
          { name: 'key', type: 'K', description: t.useResourceKey },
        ]}
        returns={{ type: 'T', description: t.useResourceReturns }}
        signature={`useResource<K extends ResourceKey, T>(
  resource: Resource<K, T>,
  key: K,
): T`}
        summary={t.useResourceSummary}
      />

      <ApiEntry
        caveats={t.resetCaveats}
        from={FROM_TESTING}
        id="reset-resources"
        name="resetResources"
        signature="resetResources(): void"
        summary={t.resetSummary}
      />

      <ApiEntry
        from={FROM}
        id="broadcast-channel-options"
        name="BroadcastChannelOptions"
        signature={`type BroadcastChannelOptions<T> = {
  readonly parse: (data: unknown) => T | undefined;
  readonly onMessage?: (message: T) => void;
};`}
        summary={t.channelOptionsSummary}
      />

      <ApiEntry
        from={FROM}
        id="polling-key"
        name="PollingKey"
        signature="type PollingKey = string | number | boolean;"
        summary={t.pollingKeySummary}
      />

      <ApiEntry
        fields={[
          {
            name: 'refresh',
            type: '(key: K) => void',
            description: t.resourceRefresh,
          },
        ]}
        from={FROM}
        id="resource"
        name="Resource"
        signature={`type Resource<K extends ResourceKey, T> = {
  readonly refresh: (key: K) => void;
};`}
        summary={t.resourceSummary}
      />

      <ApiEntry
        from={FROM}
        id="resource-key"
        name="ResourceKey"
        signature={`type ResourceKey =
  | string
  | number
  | boolean
  | null
  | readonly ResourceKey[]
  | { readonly [field: string]: ResourceKey };`}
        summary={t.resourceKeySummary}
      />

      <ApiEntry
        from={FROM}
        id="resource-options"
        name="ResourceOptions"
        signature={`type ResourceOptions<K extends ResourceKey, T> = {
  readonly load: (key: K) => Promise<T>;
};`}
        summary={t.resourceOptionsSummary}
      />

      <ApiEntry
        from={FROM}
        id="scroll-direction"
        name="ScrollDirection"
        signature="type ScrollDirection = 'up' | 'down';"
        summary={t.scrollDirectionSummary}
      />

      <ApiEntry
        from={FROM}
        id="scroll-direction-options"
        name="ScrollDirectionOptions"
        signature={`type ScrollDirectionOptions = {
  readonly threshold?: number;
};`}
        summary={t.scrollOptionsSummary}
      />
    </DocPage>
  );
}
