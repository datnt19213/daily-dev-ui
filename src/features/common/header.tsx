"use client"
import React from 'react';

import { FlexLayout } from '@/components/customs/FlexLayout';
import { useIsMobile } from '@/hooks/common/useMobile';

const Header = () => {
  const isMobile = useIsMobile(1020)
  return (
    <FlexLayout style={{
      height: isMobile ? '56px' : '64px',
    }} className='border-b border-gray-300'>
      Header
    </FlexLayout>
  )
}

export default Header