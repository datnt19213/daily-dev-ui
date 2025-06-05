import * as React from 'react';
import {
  useEffect,
  useState,
} from 'react';

import clsx from 'clsx';
import { LucideSearch } from 'lucide-react';

import {
  Command,
  CommandEmpty,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { PopoverContent } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

import { Input } from '../ui/input';
import { FlexLayout } from './FlexLayout';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => Promise<string[]>;
}

export function SearchBar({ placeholder = "Search...", onSearch }: SearchBarProps) {
  const [searchValue, setSearchValue] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmed = searchValue.trim();
    if (trimmed === "") {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timeout = setTimeout(() => {
      onSearch(trimmed).then((res) => {
        setResults(res);
        setLoading(false);
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchValue, onSearch]);

  return (
    <FlexLayout direction='col' className='w-full max-w-[420px] min-h-[48px]'>
        <FlexLayout className="relative w-full">
          <Input 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder={placeholder}
            className={cn()}
          />
          <LucideSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
        </FlexLayout>
      <PopoverContent
        className={clsx(
          "w-[var(--radix-popover-trigger-width)] p-0 mt-2",
          "rounded-xl border bg-popover text-popover-foreground shadow-lg"
        )}
        sideOffset={8}
      >
        <Command>
          <CommandList className="max-h-60 overflow-y-auto">
            {loading && (
              <div className="p-2 text-center text-sm text-muted-foreground">Loading...</div>
            )}
            {!loading && results.length === 0 && (
              <CommandEmpty>No results found.</CommandEmpty>
            )}
            {results.map((item) => (
              <CommandItem
                key={item}
                onSelect={() => {
                  setSearchValue(item);
                  setOpen(false);
                }}
                className="cursor-pointer px-4 py-2 hover:bg-accent hover:text-accent-foreground"
              >
                {item}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </FlexLayout>
  );
}
