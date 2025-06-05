import * as React from 'react';
import {
  useEffect,
  useState,
} from 'react';

import { LucideSearch } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/lib/utils';

import { Input } from '../ui/input';
import { FlexLayout } from './FlexLayout';

interface SearchBarProps {
	placeholder?: string;
	onSearch: (query: string) => Promise<string[]>;
}

export function SearchBar({placeholder = "Search...", onSearch}: SearchBarProps) {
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
		<FlexLayout direction="col" className="w-full relative max-w-[420px] min-h-[48px]">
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
			<FlexLayout
				direction="col"
				className={cn("absolute", searchValue?.trim()?.length > 0 ? "!flex" : "!hidden")}
			>
				<FlexLayout direction="col" className="max-h-60 overflow-y-auto">
					{loading && (
						<div className="p-2 text-center text-sm text-muted-foreground">Loading...</div>
					)}
					{!loading && results.length === 0 && <span>No results found.</span>}
					{results.map((item) => (
						<Link
							key={item}
              href={`#`}
							onSelect={() => {
								setSearchValue(item);
								setOpen(false);
							}}
							className="cursor-pointer px-4 py-2 hover:bg-accent hover:text-accent-foreground"
						>
							{item}
						</Link>
					))}
				</FlexLayout>
			</FlexLayout>
		</FlexLayout>
	);
}
