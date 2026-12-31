import { Shell } from '@/templates/tiga-tangkai/components/layout/Shell';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ms">{children}</Shell>;
}
