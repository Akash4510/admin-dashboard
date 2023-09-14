import { db } from '@/lib/db';

export const getTotalSales = async (storeId: string) => {
  const salesCount = db.order.count({
    where: {
      storeId,
      isPaid: true,
    },
  });

  return salesCount;
};
