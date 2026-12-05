import { cookies, requestHeaders } from '@k8ordo/framework/server';

export default function HomePage() {
  return (
    <h1>
      {`home visits:${cookies().get('visits') ?? 'none'} language:${requestHeaders().get('accept-language') ?? 'none'}`}
    </h1>
  );
}
