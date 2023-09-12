'use client';

import { useParams } from 'next/navigation';

import { useOrigin } from '@/hooks/use-origin';
import ApiAlert from './api-alert';

interface ApiListProps {
  entityName: string;
  entitySingularName: string;
  entityIdName: string;
}

const ApiList = ({
  entityName,
  entitySingularName,
  entityIdName,
}: ApiListProps) => {
  const params = useParams();
  const origin = useOrigin();

  const baseUrl = `${origin}/api/${params.storeId}`;

  return (
    <>
      <ApiAlert
        title={`Fetch all ${entitySingularName}s`}
        method="GET"
        variant="public"
        url={`${baseUrl}/${entityName}`}
      />

      <ApiAlert
        title={`Fetch ${entitySingularName}`}
        method="GET"
        variant="public"
        url={`${baseUrl}/${entityName}/{${entityIdName}}`}
      />

      <ApiAlert
        title={`Create ${entitySingularName}`}
        method="POST"
        variant="admin"
        url={`${baseUrl}/${entityName}`}
      />

      <ApiAlert
        title={`Update ${entitySingularName}`}
        method="PATCH"
        variant="admin"
        url={`${baseUrl}/${entityName}/{${entityIdName}}`}
      />

      <ApiAlert
        title={`Delete ${entitySingularName}`}
        method="DELETE"
        variant="admin"
        url={`${baseUrl}/${entityName}/{${entityIdName}}`}
      />
    </>
  );
};

export default ApiList;
