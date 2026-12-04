const START = 'k8ordo:head';
const END = '/k8ordo:head';

/**
 * The scripts the framework puts in `<head>` for the concerns it places, as
 * the HTML carries them: between two comments that mark them as the
 * framework's.
 */
export const markedHead = (markup: string): string =>
  markup === '' ? '' : `<!--${START}-->${markup}<!--${END}-->`;

/**
 * Takes out of `head` what `markedHead` put there, once it has run. React
 * hydrates `<head>` by claiming the first `<script>` it meets for each one
 * the root layout renders, so a script it did not render, left ahead of the
 * layout's own, would be claimed in its place and fail hydration.
 */
export const removeMarkedHead = (head: HTMLHeadElement): void => {
  let inside = false;
  let node = head.firstChild;
  while (node !== null) {
    const next = node.nextSibling;
    const marker = node.nodeType === Node.COMMENT_NODE ? node.nodeValue : null;
    if (marker === START) inside = true;
    if (inside) node.remove();
    if (marker === END) inside = false;
    node = next;
  }
};
