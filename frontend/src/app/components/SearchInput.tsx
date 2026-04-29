import { KeyboardEvent, useRef } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  isLoading?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
}

export function SearchInput({
  value,
  onChange,
  onSearch,
  isLoading = false,
  placeholder = 'Search AWS, GCP, or Azure service...',
  autoFocus = false,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      onSearch();
    }
    if (e.key === 'Escape') {
      onChange('');
      inputRef.current?.blur();
    }
  }

  function handleClear() {
    onChange('');
    inputRef.current?.focus();
  }

  return (
    <div className="relative w-full group">
      <div
        className="flex items-center gap-3 w-full px-4 py-3.5 rounded-2xl border border-border bg-background shadow-sm ring-0 transition-all duration-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:shadow-md"
        role="search"
      >
        {/* Search icon */}
        <div className="flex-shrink-0">
          {isLoading ? (
            <Loader2 className="w-5 h-5 text-blue-500 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="w-5 h-5 text-muted-foreground group-focus-within:text-blue-500 transition-colors duration-200" aria-hidden="true" />
          )}
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="search"
          id="search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoFocus={autoFocus}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Search cloud services"
          aria-busy={isLoading}
          className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground min-w-0"
          style={{ fontSize: '1rem' }}
          disabled={isLoading}
        />

        {/* Clear button */}
        <AnimatePresence>
          {value && !isLoading && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-muted hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-3 h-3" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Search button */}
      <button
        type="button"
        onClick={onSearch}
        disabled={isLoading || !value.trim()}
        aria-label="Search"
        className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        style={{ fontWeight: 600 }}
      >
        {isLoading ? 'Searching...' : 'Search'}
      </button>
    </div>
  );
}
