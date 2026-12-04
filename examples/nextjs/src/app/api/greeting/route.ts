export const GET = (request: Request): Response => {
  const name = new URL(request.url).searchParams.get('name') ?? 'world';
  return Response.json({ greeting: `hello, ${name}` });
};
