import React from 'react';

type Props = {
  children: React.ReactNode
}

const Layout: React.FC<Props> = ({children}) => {
  return (
    <div className='flex flex-col items-center justify-center h-screen w-full bg-background'>
      {children}
    </div>
  )
}

export default Layout