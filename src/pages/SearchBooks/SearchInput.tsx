import { useState } from 'react';
import { useSearchHistory } from '../../hooks/useSearchHistory';
import IconSearch from '../../assets/icons/icon-search.svg?react';
import IconClose from '../../assets/icons/icon-close.svg?react';
import cn from 'classnames';

interface SearchInputProps {
  onSearch: (keyword: string) => void;
}

export const SearchInput = ({ onSearch }: SearchInputProps) => {
  const [inputValue, setInputValue] = useState('');
  const { history, addHistory, removeHistory } = useSearchHistory();

  const handleSearch = (keyword: string) => {
    const trimmed = keyword.trim();
    if (!trimmed) return;
    addHistory(trimmed);
    onSearch(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch(inputValue);
    }
  };

  return (
    <div
      className={cn(
        'bg-palette-lightgray w-full max-w-[480px] mt-4',
        history.length > 0 ? 'rounded-3xl' : 'rounded-full'
      )}
    >
      {/* 검색 입력창 */}
      <div className="flex items-center gap-3 px-2.5 py-2.5">
        <IconSearch className="w-7.5 h-7.5 shrink-0 text-text-primary" />
        <input
          className="flex-1 bg-transparent outline-none caption text-text-primary placeholder:text-text-subtitle"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="검색어 입력"
        />
      </div>

      {/* 검색 기록 */}
      {history.length > 0 && (
        <ul className="pb-3">
          {history.map((item) => (
            <li
              key={item}
              className="flex items-center justify-between pl-[51px] pr-6 py-3 gap-3"
            >
              <button
                type="button"
                className="flex-1 text-left caption text-text-secondary truncate cursor-pointer"
                onClick={() => {
                  setInputValue(item);
                  handleSearch(item);
                }}
              >
                {item}
              </button>
              <button
                type="button"
                className="shrink-0 cursor-pointer"
                onClick={() => removeHistory(item)}
              >
                <IconClose className="w-5 h-5 shrink-0 text-text-subtitle" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
