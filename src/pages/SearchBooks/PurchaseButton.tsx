import cn from 'classnames';

interface PurchaseButtonProps {
  href: string | null | undefined;
  className?: string;
}

export const PurchaseButton = ({ href, className }: PurchaseButtonProps) => {
  return (
    <a
      href={href ?? undefined}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'flex items-center justify-center bg-palette-primary rounded-lg',
        'text-white caption whitespace-nowrap',
        !href && 'opacity-50 pointer-events-none',
        className
      )}
    >
      구매하기
    </a>
  );
};
