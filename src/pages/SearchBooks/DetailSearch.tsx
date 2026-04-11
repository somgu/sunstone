import { useState, useRef, useEffect } from 'react';
import type { BookSearchParams } from '../../api/kakaoBook';
import IconChevronDown from '../../assets/icons/icon-chevron-down.svg?react';
import IconClose from '../../assets/icons/icon-close.svg?react';
import cn from 'classnames';

type SearchTarget = '제목' | '저자명' | '출판사';

const TARGET_MAP: Record<
  SearchTarget,
  NonNullable<BookSearchParams['target']>
> = {
  제목: 'title',
  저자명: 'person',
  출판사: 'publisher',
};

const ALL_TARGETS: SearchTarget[] = ['제목', '저자명', '출판사'];

interface DetailSearchProps {
  onSearch: (
    keyword: string,
    target: NonNullable<BookSearchParams['target']>
  ) => void;
}

export const DetailSearch = ({ onSearch }: DetailSearchProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTarget, setSelectedTarget] = useState<SearchTarget>('제목');
  const [keyword, setKeyword] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const remainingTargets = ALL_TARGETS.filter((t) => t !== selectedTarget);

  const handleOpen = () => {
    setSelectedTarget('제목');
    setKeyword('');
    setIsDropdownOpen(false);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  const handleSearch = () => {
    if (!keyword.trim()) return;
    onSearch(keyword.trim(), TARGET_MAP[selectedTarget]);
    handleClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        handleClose();
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        className={cn(
          'p-2.5 border rounded-lg border-text-subtitle mt-6 ml-6 cursor-pointer',
          'body2 text-text-subtitle'
        )}
        onClick={handleOpen}
      >
        상세검색
      </button>

      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3.5 w-[360px] bg-white rounded-2xl shadow-lg py-9 px-6 z-10">
          {/* 닫기 버튼 */}
          <div className="flex justify-end">
            <button
              type="button"
              className="shrink-0 text-text-subtitle hover:text-text-primary transition-colors cursor-pointer"
              onClick={handleClose}
            >
              <IconClose width={12} height={12} className="text-[#B1B8C0]" />
            </button>
          </div>

          {/* 검색 조건 row */}
          <div className="flex items-center gap-3">
            {/* 타겟 드롭다운 */}
            <div className="relative">
              <button
                type="button"
                className={cn(
                  'flex items-center justify-between cursor-pointer border-b border-[#D2D6DA] h-[36px] px-2 py-1.5',
                  'text-text-primary whitespace-nowrap caption'
                )}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
              >
                {selectedTarget}
                <IconChevronDown
                  width={10}
                  height={6}
                  className={cn(
                    'ml-[46px] text-[#B1B8C0] transition-transform',
                    isDropdownOpen && 'rotate-180'
                  )}
                />
              </button>

              {isDropdownOpen && (
                <ul className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-md z-20 overflow-hidden">
                  {remainingTargets.map((target) => (
                    <li key={target}>
                      <button
                        type="button"
                        className="w-full text-left px-4 py-2.5 body2 text-text-secondary hover:text-text-primary hover:bg-palette-lightgray cursor-pointer whitespace-nowrap"
                        onClick={() => {
                          setSelectedTarget(target);
                          setIsDropdownOpen(false);
                        }}
                      >
                        {target}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* 검색어 입력 */}
            <input
              className={cn(
                'flex-1 outline-none min-w-0 h-[36px] border-b border-palette-primary',
                'caption text-text-primary placeholder:text-text-subtitle'
              )}
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="검색어 입력"
              autoFocus
            />
          </div>

          {/* 검색하기 버튼 */}
          <button
            type="button"
            className={cn(
              'w-full mt-4 py-3 bg-palette-primary rounded-xl cursor-pointer',
              'text-white caption'
            )}
            onClick={handleSearch}
          >
            검색하기
          </button>
        </div>
      )}
    </div>
  );
};
