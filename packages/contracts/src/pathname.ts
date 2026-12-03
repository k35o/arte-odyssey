/**
 * URLPattern treats `/products` and `/products/` as different pathnames;
 * `@k8ordo/router` does not. Everything is matched against the slashless
 * canonical form, root excepted, and a pathname compared with the router's
 * is put in that form first.
 */
export const normalizePathname = (pathname: string): string => {
  // 末尾を走査で落とす。`/\/+$/` は「/」だけの長い pathname に対して
  // 開始位置ごとに末尾まで走るので、URL から来る入力には二乗の穴になる。
  let end = pathname.length;
  while (end > 1 && pathname.charAt(end - 1) === '/') {
    end -= 1;
  }
  return pathname.slice(0, end);
};
