"use client"
import React from 'react';

import { FlexLayout } from '@/components/customs/FlexLayout';
import { SearchBar } from '@/components/customs/SearchBar';
import { useIsMobile } from '@/hooks/common/useMobile';

const Header = () => {
  const isMobile = useIsMobile(1020)

  return (
    <FlexLayout style={{
      height: isMobile ? '56px' : '64px',
    }} justify='between' className='border-b border-gray-300'>
      <FlexLayout direction="row" className=""><SearchBar placeholder='Search Daily.dev' onSearch={() => Promise.resolve([])} /></FlexLayout>
    </FlexLayout>
  )
}

export default Header