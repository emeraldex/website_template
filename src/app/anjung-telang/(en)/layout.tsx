import { Shell } from '@/templates/anjung-telang/components/layout/Shell';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
