import { db } from '@/lib/db';
import BillboardForm from './components/billboard-form';

const BillboardPage = async ({
  params,
}: {
  params: { billboardId: string };
}) => {
  const billboard = await db.billboard.findUnique({
    where: {
      id: params.billboardId,
    },
  });

  return <BillboardForm initialData={billboard} />;
};

export default BillboardPage;
