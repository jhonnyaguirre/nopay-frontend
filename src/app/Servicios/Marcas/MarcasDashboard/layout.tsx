import type { ReactNode } from 'react';
import { privateUtilityMetadata } from '../../../../lib/seo/config';

export const metadata = privateUtilityMetadata;

export default function PrivateUtilityLayout({ children }: { children: ReactNode }) {
  return children;
}
