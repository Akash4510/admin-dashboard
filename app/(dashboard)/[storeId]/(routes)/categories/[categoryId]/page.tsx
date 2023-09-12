import { db } from '@/lib/db';
import CategoryForm from './components/category-form';

const CategoryPage = async ({
  params,
}: {
  params: { categoryId: string; storeId: string };
}) => {
  const category = await db.category.findUnique({
    where: {
      id: params.categoryId,
    },
  });

  const billboards = await db.billboard.findMany({
    where: {
      storeId: params.storeId,
    },
  });

  return <CategoryForm initialData={category} billboards={billboards} />;
};

export default CategoryPage;
