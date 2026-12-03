'use client';

import type { MouseEventHandler } from 'react';

import { createSafeContext } from '../../../helpers/create-safe-context';

export const [AccordionItemContext, useAccordionItem] = createSafeContext<{
  id: string;
  summaryOnClick: MouseEventHandler<HTMLElement> | undefined;
}>('Accordion: no <Accordion.Item> above it');
