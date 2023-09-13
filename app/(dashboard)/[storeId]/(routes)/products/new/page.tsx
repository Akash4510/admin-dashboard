import { db } from '@/lib/db';
import ProductForm from '../[productId]/components/product-form';

const CreateNewProduct = async ({
  params,
}: {
  params: { storeId: string; productId: string };
}) => {
  const categories = await db.category.findMany({
    where: {
      storeId: params.storeId,
    },
  });

  const sizes = await db.size.findMany({
    where: {
      storeId: params.storeId,
    },
  });

  const colors = await db.color.findMany({
    where: {
      storeId: params.storeId,
    },
  });

  return (
    <ProductForm
      initialData={null}
      categories={categories}
      sizes={sizes}
      colors={colors}
    />
  );
};

export default CreateNewProduct;
