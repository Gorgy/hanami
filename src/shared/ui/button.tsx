import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@shared/lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-full text-center font-sans uppercase no-underline transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-cult-accent text-white hover:bg-[#129764]',
        ghost: 'bg-transparent text-cult-ink hover:text-cult-accent-strong',
      },
      size: {
        sm: 'px-[15px] py-[5px] text-xs font-normal',
        md: 'px-[38px] py-2.5 text-sm font-medium',
        hero: 'px-4 py-1.5 text-sm font-medium leading-[21px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export type TButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export const Button = ({ asChild = false, className, size, variant, ...props }: TButtonProps) => {
  const Component = asChild ? Slot : 'button';

  return <Component className={cn(buttonVariants({ className, size, variant }))} {...props} />;
};
