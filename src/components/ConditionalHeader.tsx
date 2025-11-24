'use client';

import { usePathname } from 'next/navigation';
import SimpleHeader from './SimpleHeader';
import AuthHeader from './AuthHeader';

const ConditionalHeader = () => {
  const pathname = usePathname();
  
  console.log('ConditionalHeader - Current pathname:', pathname);
  
  // Use AuthHeader for login and register pages
  if (pathname === '/login' || pathname === '/register') {
    console.log('Using AuthHeader for:', pathname);
    return <AuthHeader />;
  }
  
  // Use regular Header for all other pages
  console.log('Using regular Header for:', pathname);
  return <SimpleHeader />;
};

export default ConditionalHeader;
