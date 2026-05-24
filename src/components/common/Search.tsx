import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Fuse, { type FuseResult, type FuseResultMatch } from 'fuse.js';
import { Search as SearchIcon, X, Loader2 } from 'lucide-react';
import type { SearchDocument, SearchDocumentKind } from '../../types';

let hasSearchController = false;
let openSearchModal: null | (() => void) = null;

type SearchResult = FuseResult<SearchDocument>;

const SEARCH_KIND_LABEL: Record<SearchDocumentKind, string> = {
  post: '文章',
  note: '笔记',
  page: '页面',
};

function withSearchQuery(url: string, query: string) {
  const [base, hash = ''] = url.split('#');
  const separator = base.includes('?') ? '&' : '?';
  const suffix = hash ? `#${hash}` : '';

  return `${base}${separator}q=${encodeURIComponent(query)}${suffix}`;
}

export default function Search() {
  const [isOpen, setIsOpen] = useState(false);
  const [isController, setIsController] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [index, setIndex] = useState<SearchDocument[]>([]);
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (hasSearchController) {
      return;
    }

    hasSearchController = true;
    setIsController(true);

    return () => {
      hasSearchController = false;
      openSearchModal = null;
    };
  }, []);

  useEffect(() => {
    if (!isController) {
      return;
    }

    const handleOpen = () => setIsOpen(true);
    openSearchModal = handleOpen;

    return () => {
      if (openSearchModal === handleOpen) {
        openSearchModal = null;
      }
    };
  }, [isController]);

  // Load index on first open
  useEffect(() => {
    if (isController && isOpen && index.length === 0) {
      setIsLoading(true);
      fetch('/search-index.json')
        .then((res) => res.json())
        .then((data) => {
          setIndex(data as SearchDocument[]);
          setIsLoading(false);
        })
        .catch((err) => {
          console.error('Failed to load search index', err);
          setIsLoading(false);
        });
    }
  }, [isController, isOpen, index.length]);

  // Focus input when open
  useEffect(() => {
    if (isController && isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isController, isOpen]);

  // Handle search
  useEffect(() => {
    if (!query || index.length === 0) {
      setResults([]);
      return;
    }

    const fuse = new Fuse(index, {
      keys: [
        { name: 'title', weight: 2 },
        { name: 'tags', weight: 1.5 },
        { name: 'description', weight: 1 },
        { name: 'body', weight: 0.5 },
      ],
      includeMatches: true,
      threshold: 0.4,
      minMatchCharLength: 2,
      ignoreLocation: true,
    });

    const searchResults = fuse.search(query);
    setResults(searchResults);
  }, [query, index]);

  // Close on Escape or click outside
  useEffect(() => {
    if (!isController) {
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
    };
    
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    if (isOpen) window.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isController, isOpen]);

  // Highlight helper
  const HighlightedText = ({ text, matches, type }: { text: string, matches?: readonly FuseResultMatch[], type: string }) => {
    if (!matches) return <>{text}</>;

    const match = matches.find((m) => m.key === type);
    if (!match) return <>{text}</>;

    const indices = match.indices;

    // For body text, we want a snippet
    if (type === 'body') {
        const firstMatchIndex = indices[0][0];
        const start = Math.max(0, firstMatchIndex - 50);
        const end = Math.min(text.length, indices[0][1] + 150);
        const rawSnippet = text.substring(start, end);
        
        return (
             <span className="text-sm text-gray-500 dark:text-gray-400 block mt-2">
                 {start > 0 && '...'}
                 {rawSnippet.split('').map((char, i) => {
                     const globalIndex = start + i;
                     const isHighlighted = indices.some(([s, e]: [number, number]) => globalIndex >= s && globalIndex <= e);
                     return isHighlighted ? <mark key={i} className="bg-yellow-200 dark:bg-yellow-900/50 text-inherit rounded-sm px-0.5">{char}</mark> : char;
                 })}
                 {end < text.length && '...'}
             </span>
        );
    }

    return (
      <span>
        {text.split('').map((char, i) => {
             const isHighlighted = indices.some(([s, e]: [number, number]) => i >= s && i <= e);
             return isHighlighted ? <mark key={i} className="bg-yellow-200 dark:bg-yellow-900/50 text-inherit rounded-sm px-0.5">{char}</mark> : char;
        })}
      </span>
    );
  };

  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm">
      <div 
        ref={modalRef}
        className="w-full max-w-xl bg-white dark:bg-[#1a1a1a] rounded-3xl shadow-[0_0_50px_-10px_rgba(249,115,22,0.3)] overflow-hidden flex flex-col max-h-[70vh] ring-1 ring-orange-100 dark:ring-orange-900/20 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Input Section */}
        <div className="p-6 pb-2">
          <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800/50 rounded-2xl px-4 py-3 border border-gray-100 dark:border-gray-800">
            <SearchIcon className="w-5 h-5 text-gray-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索文章、笔记或页面..."
              className="flex-1 bg-transparent border-none outline-none text-lg text-gray-900 dark:text-gray-100 placeholder-gray-400"
            />
            {isLoading ? (
              <Loader2 className="w-5 h-5 text-[var(--accent)] animate-spin" />
            ) : query && (
              <button 
                onClick={() => setQuery('')}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Results Section */}
        <div className="flex-1 overflow-y-auto px-6 pb-4 min-h-[150px]">
          {results.length === 0 && query && !isLoading && (
             <div className="text-center py-8 text-gray-500 dark:text-gray-400">
               未找到 "{query}" 相关内容
             </div>
          )}
          
          {results.length === 0 && !query && (
              <div className="text-center py-12 text-gray-400 dark:text-gray-600">
                  <div className="flex justify-center mb-3">
                    <SearchIcon className="w-12 h-12 opacity-20" />
                  </div>
                  <p>输入关键词开始搜索文章、笔记和页面</p>
              </div>
          )}

          <div className="space-y-1">
            {results.map((result, idx) => (
              <a
                key={result.item.id}
                href={withSearchQuery(result.item.url, query)}
                className={`block py-5 border-b border-gray-100 dark:border-gray-800 last:border-0 group ${idx === 0 ? 'pt-2' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-brand transition-colors">
                    <HighlightedText text={result.item.title} matches={result.matches} type="title" />
                </h3>
                
                <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-200">
                        {SEARCH_KIND_LABEL[result.item.kind]}
                    </span>
                    {result.item.tags.map((tag: string) => (
                        <span key={tag} className="px-2.5 py-0.5 text-xs font-medium bg-brand text-white rounded-full flex items-center gap-1">
                            <span className="opacity-70">#</span>
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Show body snippet or description */}
                {result.matches?.some((m: FuseResultMatch) => m.key === 'body') ? (
                     <HighlightedText text={result.item.body} matches={result.matches} type="body" />
                ) : (
                     <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                         <HighlightedText text={result.item.description} matches={result.matches} type="description" />
                     </p>
                )}
              </a>
            ))}
          </div>
        </div>
        
        {/* Footer */}
        <div className="py-4 text-center border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
            <span className="text-xs text-gray-400 font-medium">Press ESC to close</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => {
          if (isController) {
            setIsOpen(true);
            return;
          }

          openSearchModal?.();
        }}
        className="p-2 text-gray-600 hover:text-[var(--accent)] transition-colors rounded-full hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
        aria-label="Search"
      >
        <SearchIcon className="w-5 h-5" />
      </button>

      {isController && isOpen && mounted && createPortal(modalContent, document.body)}
    </>
  );
}
