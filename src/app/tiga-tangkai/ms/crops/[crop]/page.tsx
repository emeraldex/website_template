import { notFound } from 'next/navigation';
import { cropById, crops } from '@/templates/tiga-tangkai/data/crops';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { CropPage } from '@/templates/tiga-tangkai/pages/Crops';

type Props = { params: { crop: string } };

export const generateStaticParams = () => crops.map(({ id }) => ({ crop: id }));

export function generateMetadata({ params }: Props) {
  const crop = cropById(params.crop);
  return crop ? pageMeta(`/crops/${crop.id}`, 'ms', crop.product, crop.about) : {};
}

export default function Page({ params }: Props) {
  const crop = cropById(params.crop);
  if (!crop) notFound();
  return <CropPage id={crop.id} lang="ms" />;
}
