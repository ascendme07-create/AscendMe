'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import Logo from '@/components/ui/logo';
import NavLinks from './NavLinks';
import CTAButton from './CTAButton';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className='flex h-full flex-1 items-center justify-between lg:hidden'>
      <Logo size={32} showText />

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          className='flex h-10 w-10 items-center justify-center rounded-md hover:bg-white/10 transition-colors'
          aria-label='Open navigation menu'
        >
          <Menu className='h-6 w-6 text-white' />
        </SheetTrigger>

        <SheetContent
          side='right'
          className='w-full sm:w-[400px] bg-[#08111f] border-l border-white/10'
        >
          <SheetHeader className='mb-10'>
            <SheetTitle>
              <Logo size={32} />
            </SheetTitle>
          </SheetHeader>

          <div className='flex flex-col gap-6'>
            <NavLinks
              mobile
              onItemClick={() => setOpen(false)}
            />
          </div>

          <div className='mt-auto pt-8'>
            <CTAButton onClick={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
