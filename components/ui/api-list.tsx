'use client';

import { useParams } from 'next/navigation';

import { useOrigin } from '@/hooks/use-origin';
import ApiAlert from './api-alert';

interface ApiListProps {
  entityName: string;
  entityIdName: string;
}

const ApiList = ({ entityName, entityIdName }: ApiListProps) => {
  const params = useParams();
  const origin = useOrigin();

  const baseUrl = `${origin}/api/${params.storeId}`;

  return (
    <>
      <ApiAlert
        title="Fetch all billboards"
        method="GET"
        variant="public"
        url={`${baseUrl}/${entityName}`}
      />

      <ApiAlert
        title="Fetch billboard"
        method="GET"
        variant="public"
        url={`${baseUrl}/${entityName}/{${entityIdName}}`}
      />

      <ApiAlert
        title="Create billboard"
        method="POST"
        variant="admin"
        url={`${baseUrl}/${entityName}`}
      />

      <ApiAlert
        title="Update billboard"
        method="PATCH"
        variant="admin"
        url={`${baseUrl}/${entityName}/{${entityIdName}}`}
      />

      <ApiAlert
        title="Delete billboard"
        method="DELETE"
        variant="admin"
        url={`${baseUrl}/${entityName}/{${entityIdName}}`}
      />
    </>
  );
};

export default ApiList;
