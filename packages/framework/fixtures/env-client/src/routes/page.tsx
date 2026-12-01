import { ReadsDatabase } from '../components/reads-database';
import { ReadsEnv } from '../components/reads-env';
import { databaseUrl } from '../lib/database';

export default function HomePage() {
  return (
    <>
      <p>{String(databaseUrl())}</p>
      <ReadsEnv />
      <ReadsDatabase />
    </>
  );
}
