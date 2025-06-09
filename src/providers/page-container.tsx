import React, { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

type Props = {
  children?: React.ReactNode
  className?: string
} & HTMLAttributes<HTMLDivElement>
const PageContainer: React.FC<Props> = ({ children, className, ...props }) => {
  return (
    <div className={cn('pt-[100px] sm:pt-16 w-full', className)} {...props}>
      {children}
    </div>
  )
}

export default PageContainer