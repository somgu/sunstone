import IconChevronDown from '../../assets/icons/icon-chevron-down.svg?react';
import cn from 'classnames';

interface DetailToggleButtonProps {
  isExpanded: boolean;
  onClick: () => void;
  className?: string;
}

export const DetailToggleButton = ({
  isExpanded,
  onClick,
  className,
}: DetailToggleButtonProps) => {
  return (
    <button
      type="button"
      className={cn(
        'flex items-center gap-[5px] py-4 px-5 bg-palette-lightgray rounded-lg',
        'text-text-secondary caption whitespace-nowrap cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      상세보기
      <IconChevronDown
        className={cn(
          'w-3.5 h-2 text-[#B1B8C0] transition-transform',
          isExpanded && 'rotate-180'
        )}
      />
    </button>
  );
};
