'use client';

import { OrderColumn, columns } from './columns';
import Heading from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { DataTable } from '@/components/ui/data-table';

interface OrdersClientProps {
  data: OrderColumn[];
}

const OrdersClient = ({ data }: OrdersClientProps) => {
  return (
    <>
      <Heading
        title={`Orders (${data.length})`}
        description="Manage orders for your store"
      />
      <Separator />

      <DataTable columns={columns} data={data} searchKey="products" />
    </>
  );
};

export default OrdersClient;
