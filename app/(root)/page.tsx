'use client';

import { useEffect } from 'react';

import { useStoreModal } from '@/hooks/use-store-modal';

const SetupPage = () => {
  const { isOpen, open } = useStoreModal();

  useEffect(() => {
    if (!isOpen) {
      open();
    }
  }, [isOpen, open]);

  return <div className="p-4">Root Page</div>;
};

export default SetupPage;
