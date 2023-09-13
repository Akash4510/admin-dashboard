import { format } from 'date-fns';

import { db } from '@/lib/db';
import ProductsClient from './components/client';
import { ProductColumn } from './components/columns';
import { formatter } from '@/lib/utils';

const ProductsPage = async ({ params }: { params: { storeId: string } }) => {
  const products = await db.product.findMany({
    where: {
      storeId: params.storeId,
    },
    include: {
      category: true,
      size: true,
      color: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const formattedProducts: ProductColumn[] = products.map((product) => ({
    id: product.id,
    name: product.name,
    price: formatter.format(product.price),
    category: product.category.name,
    size: product.size.name,
    color: product.color,
    isArchived: product.isArchived,
    isFeatured: product.isFeatured,
    createdAt: format(product.createdAt, 'MMMM dd, yyyy'),
  }));

  return (
    <>
      <ProductsClient data={formattedProducts} />
    </>
  );
};

export default ProductsPage;
