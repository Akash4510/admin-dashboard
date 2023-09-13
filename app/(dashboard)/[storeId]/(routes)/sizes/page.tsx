import { format } from 'date-fns';

import { db } from '@/lib/db';
import SizesClinet from './components/client';
import { SizeColumn } from './components/columns';

const SizesPage = async ({ params }: { params: { storeId: string } }) => {
  const sizes = await db.size.findMany({
    where: {
      storeId: params.storeId,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const formattedSizes: SizeColumn[] = sizes.map((size) => ({
    id: size.id,
    name: size.name,
    value: size.value,
    createdAt: format(size.createdAt, 'MMMM dd, yyyy'),
  }));

  return (
    <>
      <SizesClinet data={formattedSizes} />
    </>
  );
};

export default SizesPage;
