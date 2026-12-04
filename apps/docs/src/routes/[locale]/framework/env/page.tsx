import { Note, Pitfall } from '../../../../components/callout';
import { CodeBlock } from '../../../../components/code-block';
import {
  DocPage,
  DocSection,
  DocSubsection,
} from '../../../../components/doc-page';
import { LocaleAnchor } from '../../../../components/locale-anchor';
import { Rich } from '../../../../components/rich';
import * as m from '../../../../messages';

const t = m.frameworkEnv;

const DECLARATIONS = `import { field } from '@k8ordo/framework';

export const server = field.object({
  DATABASE_URL: field.url({ required: true }),
  DATABASE_TOKEN: field.string({ required: true }),
});

export const client = field.object({
  VITE_PAGE_SIZE: field.integer({ min: 1, default: 20 }),
});`;

const SERVER = `import 'server-only';

import { env } from '@k8ordo/framework/env';
import { createClient } from '@libsql/client';

export const database = createClient({
  url: env.DATABASE_URL,
  authToken: env.DATABASE_TOKEN,
});`;

const REFUSED = `@k8ordo/framework/env holds the server's environment, and a module the browser loads cannot read it — these are, and import it:
  src/components/settings.tsx
  src/lib/database.ts`;

const PUBLIC = `'use client';

export function PageSize() {
  const size = import.meta.env.VITE_PAGE_SIZE;
  return <p>{\`\${size} per page\`}</p>;
}`;

const TYPES = `declare module '@k8ordo/framework/env' {
  interface Register {
    env: Produced<typeof server>;
  }
}

declare global {
  interface ImportMetaEnv extends Readonly<Produced<typeof client>> {}
  interface ViteTypeOptions {
    strictImportMetaEnv: unknown;
  }
}`;

const START = `node --env-file=.env dist/server.js`;

export default function FrameworkEnvPage() {
  return (
    <DocPage introduction={t.introduction} path="/:locale/framework/env">
      <DocSection id="schemas" title={t.declareTitle}>
        <CodeBlock code={DECLARATIONS} lang="ts" title="src/env.ts" />
        <p>
          <Rich>{t.declareSchemas()}</Rich>
        </p>
        <p>
          <Rich>{t.declareNames()}</Rich>
        </p>
        <Note>
          <p>
            <Rich>{t.declarePrefix()}</Rich>
          </p>
        </Note>
        <DocSubsection id="reading" title={t.readTitle}>
          <p>
            <Rich>{t.readKinds()}</Rich>
          </p>
          <p>
            <Rich>{t.readUnset()}</Rich>
          </p>
          <p>
            <Rich>{t.readEmpty()}</Rich>
          </p>
        </DocSubsection>
      </DocSection>

      <DocSection id="server" title={t.serverTitle}>
        <CodeBlock
          code={SERVER}
          lang="ts"
          marks={{ 3: 'highlight', 7: 'highlight', 8: 'highlight' }}
          title="src/lib/database.ts"
        />
        <p>
          <Rich>{t.serverValue()}</Rich>
        </p>
        <p>
          <Rich>{t.serverWhere()}</Rich>
        </p>
        <CodeBlock code={REFUSED} lang="text" />
        <p>
          <Rich>{t.serverRefused()}</Rich>
        </p>
        <p>
          <Rich>{t.serverOutside()}</Rich>
        </p>
        <Pitfall>
          <p>
            <Rich>{t.serverProps()}</Rich>
          </p>
        </Pitfall>
      </DocSection>

      <DocSection id="public" title={t.publicTitle}>
        <CodeBlock
          code={PUBLIC}
          lang="tsx"
          marks={{ 4: 'highlight' }}
          title="src/components/page-size.tsx"
        />
        <p>
          <Rich>{t.publicVite()}</Rich>
        </p>
        <Pitfall>
          <p>
            <Rich>{t.publicSecret()}</Rich>
          </p>
        </Pitfall>
      </DocSection>

      <DocSection id="types" title={t.typesTitle}>
        <CodeBlock code={TYPES} lang="ts" title=".k8ordo/register.gen.ts" />
        <p>
          <Rich>{t.typesGenerated()}</Rich>
        </p>
        <p>
          <Rich>{t.typesUndefined()}</Rich>
        </p>
        <p>
          <Rich>{t.typesStrict()}</Rich>
        </p>
        <p>
          <Rich>{t.typesGenerate()}</Rich>
        </p>
      </DocSection>

      <DocSection id="when" title={t.whenTitle}>
        <p>
          <Rich>{t.whenLead()}</Rich>
        </p>
        <ul>
          {t.whenList.map((item) => (
            <li key={item()}>
              <Rich>{item()}</Rich>
            </li>
          ))}
        </ul>
        <CodeBlock code={START} lang="bash" />
        <p>
          <Rich>{t.whenEnvFile()}</Rich>
        </p>
        <p>
          <Rich>{t.whenStart()}</Rich>
        </p>
        <p>
          <Rich>{t.whenRuntimes()}</Rich>
        </p>
        <p>
          <Rich>{t.whenDeploy()}</Rich>
          <LocaleAnchor path="/:locale/framework/deploy">
            {m.framework.navDeploy()}
          </LocaleAnchor>
          <Rich>{t.whenDeployTail()}</Rich>
        </p>
        <Note>
          <p>
            <Rich>{t.whenNoValue()}</Rich>
          </p>
        </Note>
      </DocSection>
    </DocPage>
  );
}
