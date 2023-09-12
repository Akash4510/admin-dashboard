import { format } from 'date-fns';

import { db } from '@/lib/db';
import BillboardsClient from './components/client';
import { BillboardColumn } from './components/columns';

const BillboardsPage = async ({ params }: { params: { storeId: string } }) => {
  const billboards = await db.billboard.findMany({
    where: {
      storeId: params.storeId,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const formattedBillboards: BillboardColumn[] = billboards.map(
    (billboard) => ({
      id: billboard.id,
      label: billboard.label,
      createdAt: format(billboard.createdAt, 'MMMM dd, yyyy'),
    })
  );

  return (
    <>
      <BillboardsClient data={formattedBillboards} />
    </>
  );
};

export default BillboardsPage;
