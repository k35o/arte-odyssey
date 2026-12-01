import { env } from '../../../src/runtime/env';

// 型は生成した Register が付けるが、このパッケージからは @k8ordo/framework を
// 解決できないので、名前で読む
export const greeting: unknown = Reflect.get(env, 'GREETING');
