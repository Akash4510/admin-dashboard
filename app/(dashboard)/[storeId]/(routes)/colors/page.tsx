import { format } from 'date-fns';

import { db } from '@/lib/db';
import ColorsClinet from './components/client';
import { ColorColumn } from './components/columns';

const ColorsPage = async ({ params }: { params: { storeId: string } }) => {
  const colors = await db.color.findMany({
    where: {
      storeId: params.storeId,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const formattedColors: ColorColumn[] = colors.map((color) => ({
    id: color.id,
    name: color.name,
    value: color.value,
    createdAt: format(color.createdAt, 'MMMM dd, yyyy'),
  }));

  return (
    <>
      <ColorsClinet data={formattedColors} />
    </>
  );
};

export default ColorsPage;
