import { CodeBlock } from '../../../../components/code-block';
import { DocPage, DocSection } from '../../../../components/doc-page';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.externalHowItWorks;

const ONLINE = `const subscribe = (onChange: () => void) => {
  const controller = new AbortController();
  const { signal } = controller;
  window.addEventListener('online', onChange, { signal });
  window.addEventListener('offline', onChange, { signal });
  return () => {
    controller.abort();
  };
};

export const useOnline = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );`;

const WINDOW_EVENT = `export const useWindowEvent = <K extends keyof WindowEventMap>(
  type: K,
  handler: (event: WindowEventMap[K]) => void,
): void => {
  const onEvent = useEffectEvent(handler);
  useEffect(() => {
    const controller = new AbortController();
    window.addEventListener(
      type,
      (event) => {
        onEvent(event);
      },
      { signal: controller.signal },
    );
    return () => {
      controller.abort();
    };
  }, [type]);
};`;

export default function ExternalHowItWorksPage() {
  return (
    <DocPage
      introduction={t.introduction}
      path="/:locale/external/how-it-works"
    >
      <DocSection id="snapshots" title={t.snapshotsTitle}>
        <CodeBlock
          callouts={{
            14: t.snapshotsBrowserCallout(),
            15: t.snapshotsServerCallout(),
          }}
          code={ONLINE}
          lang="ts"
          marks={{ 14: 'highlight', 15: 'highlight' }}
          title="online.ts"
        />
        <p>
          <Rich>{t.snapshotsStore()}</Rich>
        </p>
        <p>
          <Rich>{t.snapshotsAfter()}</Rich>
        </p>
      </DocSection>

      <DocSection id="effects" title={t.effectsTitle}>
        <CodeBlock
          callouts={{
            5: t.effectsLatestCallout(),
            18: t.effectsTypeCallout(),
          }}
          code={WINDOW_EVENT}
          lang="ts"
          marks={{ 5: 'highlight', 18: 'highlight' }}
          title="events.ts"
        />
        <p>
          <Rich>{t.effectsMount()}</Rich>
        </p>
        <p>
          <Rich>{t.effectsUnmount()}</Rich>
        </p>
        <p>
          <Rich>{t.effectsLatest()}</Rich>
        </p>
      </DocSection>

      <DocSection id="scroll" title={t.scrollTitle}>
        <p>
          <Rich>{t.scrollShared()}</Rich>
        </p>
        <p>
          <Rich>{t.scrollStart()}</Rich>
        </p>
      </DocSection>

      <DocSection id="polling" title={t.pollingTitle}>
        <p>
          <Rich>{t.pollingRound()}</Rich>
        </p>
        <p>
          <Rich>{t.pollingFailure()}</Rich>
        </p>
      </DocSection>

      <DocSection id="resources" title={t.resourcesTitle}>
        <p>
          <Rich>{t.resourcesCache()}</Rich>
        </p>
        <p>
          <Rich>{t.resourcesRefresh()}</Rich>
        </p>
        <p>
          <Rich>{t.resourcesServer()}</Rich>
        </p>
      </DocSection>

      <DocSection id="guarantees" title={t.guaranteesTitle}>
        <ul>
          {[
            t.guaranteeHydration,
            t.guaranteeResourceServer,
            t.guaranteeLatest,
            t.guaranteeStop,
            t.guaranteeOnce,
            t.guaranteeScroll,
            t.guaranteeRefused,
          ].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="non-guarantees" title={t.nonGuaranteesTitle}>
        <ul>
          {[
            t.nonGuaranteeMarkup,
            t.nonGuaranteeOnline,
            t.nonGuaranteeFullscreen,
            t.nonGuaranteeScroll,
            t.nonGuaranteeChannel,
            t.nonGuaranteePolling,
            t.nonGuaranteeResource,
          ].map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
      </DocSection>
    </DocPage>
  );
}
