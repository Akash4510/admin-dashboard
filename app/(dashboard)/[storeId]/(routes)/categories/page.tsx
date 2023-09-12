import { format } from 'date-fns';

import { db } from '@/lib/db';
import CategoriesClient from './components/client';
import { CategoryColumn } from './components/columns';

const CategoriesPage = async ({ params }: { params: { storeId: string } }) => {
  const categories = await db.category.findMany({
    where: {
      storeId: params.storeId,
    },
    include: {
      billboard: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const formattedCategories: CategoryColumn[] = categories.map((category) => ({
    id: category.id,
    name: category.name,
    billboardLabel: category.billboard.label,
    createdAt: format(category.createdAt, 'MMMM dd, yyyy'),
  }));

  return (
    <>
      <CategoriesClient data={formattedCategories} />
    </>
  );
};

export default CategoriesPage;
