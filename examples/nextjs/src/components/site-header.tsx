import Link from 'next/link';

import {
  contact,
  external,
  home,
  preferences,
  products,
} from '../messages/nav';
import { SchemeToggle } from './scheme-toggle';

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-xl items-center gap-4 px-8 pt-8">
      <nav className="flex gap-4">
        <Link href="/">{home()}</Link>
        <Link href="/preferences">{preferences()}</Link>
        <Link href="/products">{products()}</Link>
        <Link href="/contact">{contact()}</Link>
        <Link href="/external">{external()}</Link>
      </nav>
      <SchemeToggle />
    </header>
  );
}
