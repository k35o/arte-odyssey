import { forgetLeftAt } from './left-at';
import { forgetPendingPathname } from './navigation';

/**
 * Forgets what the router keeps for the document between navigations: the
 * position each history entry was left at, with its copy in
 * `sessionStorage`, and the pathname a page change is loading, which a
 * `<Router>` unmounted before that page arrived leaves behind. Unmount what
 * was rendered first.
 */
export const resetRouter = (): void => {
  forgetLeftAt();
  forgetPendingPathname();
};
