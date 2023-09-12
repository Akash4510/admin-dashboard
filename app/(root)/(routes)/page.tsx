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

  return null;
};

export default SetupPage;
