import { env } from '@k8ordo/framework/env';

export const databaseUrl = (): unknown => Reflect.get(env, 'DATABASE_URL');
