import { db } from '@/lib/db';
import CategoryForm from '../[categoryId]/components/category-form';

const CreateNewCategory = async ({
  params,
}: {
  params: { storeId: string };
}) => {
  const billboards = await db.billboard.findMany({
    where: {
      storeId: params.storeId,
    },
  });

  return <CategoryForm initialData={null} billboards={billboards} />;
};

export default CreateNewCategory;
