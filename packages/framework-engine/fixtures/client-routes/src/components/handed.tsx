export type HandedProps = {
  readonly pathname: string;
  readonly request?: unknown;
};

export function Handed({ pathname, request }: HandedProps) {
  return (
    <p id="handed">
      {`${pathname} ${request === undefined ? 'without' : 'with'} a request`}
    </p>
  );
}
