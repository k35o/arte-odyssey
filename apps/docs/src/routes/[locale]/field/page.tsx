import { CodeBlock } from '../../../components/code-block';
import { LandingClaim, LandingHero } from '../../../components/landing';
import * as m from '../../../messages';

import styles from '../../../styles/pages/field.module.css';

const HERO_DECLARE = `import { field } from '@k8ordo/field';

export const filter = {
  q: field.string({ maxLength: 100 }),
  page: field.integer({ min: 1, default: 1 }),
  sort: field.enum(['new', 'price'], { default: 'new' }),
};`;

const HERO_TYPE = `type Filter = ValuesOf<typeof filter>;
// { q: string; page: number; sort: 'new' | 'price' }`;

const CLAIM_DATA = `field.integer({ min: 1, default: 1 });
// { '~kind': 'integer', min: 1, default: 1 }`;

const CLAIM_TYPES = `field.integer(); // number | undefined
field.integer({ default: 1 }); // number
field.enum(['new', 'price']); // 'new' | 'price' | undefined`;

const CLAIM_FLAGS = `read(field.integer({ min: 1 }), '0').issues;
// [{ path: [], flag: 'rangeUnderflow', … }]

explain(issues[0]);
// 'is below 1'`;

export default function FieldPage() {
  return (
    <div className={styles.root}>
      <LandingHero
        code={
          <>
            <CodeBlock
              code={HERO_DECLARE}
              lang="ts"
              title="src/lib/filter.ts"
            />
            <CodeBlock code={HERO_TYPE} lang="ts" />
          </>
        }
        directory="field"
        install="@k8ordo/field"
        name="@k8ordo/field"
        tagline={m.field.tagline}
      />
      <LandingClaim body={m.field.claimDataBody} title={m.field.claimDataTitle}>
        <CodeBlock code={CLAIM_DATA} lang="ts" />
      </LandingClaim>
      <LandingClaim
        body={m.field.claimTypesBody}
        title={m.field.claimTypesTitle}
      >
        <CodeBlock code={CLAIM_TYPES} lang="ts" />
      </LandingClaim>
      <LandingClaim
        body={m.field.claimFlagsBody}
        title={m.field.claimFlagsTitle}
      >
        <CodeBlock code={CLAIM_FLAGS} lang="ts" />
      </LandingClaim>
    </div>
  );
}
