import type { Page } from '../App';

const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard',
  results: 'Results',
  reports: 'Reports',
};

interface HeaderProps {
  page: Page;
}

export default function Header({ page }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 px-6 lg:px-8 py-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-slate-800">{pageTitles[page]}</h2>
      </div>
    </header>
  );
}

