import { responseHeaders } from '@k8ordo/framework/server';

// ルートの guard はすべてのページ・ルート・404 の前に走る。通すときに
// 応答へ添えたいものを書き、何も返さない。Content-Security-Policy は
// フレームワークがこの応答の nonce で書くので、ここでは書かない
export default function guard(): void {
  responseHeaders().set('x-content-type-options', 'nosniff');
}
