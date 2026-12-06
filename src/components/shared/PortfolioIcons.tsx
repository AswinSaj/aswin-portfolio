import { DockIconArtwork } from '../DockIcons';
import { PortfolioApp } from '../../data/portfolio';

export function PortfolioIconArtwork({ id }: { id: PortfolioApp['id'] }) {
  switch (id) {
    case 'works':
      // Safari compass icon
      return <DockIconArtwork id="safari" />;

    case 'about':
      // Finder smiling face icon
      return <DockIconArtwork id="finder" />;

    case 'photos':
      // Photos 8-petal flower icon
      return <DockIconArtwork id="photos" />;

    case 'maps':
      // Maps icon
      return <DockIconArtwork id="maps" />;

    case 'contact':
      // Mail envelope icon
      return <DockIconArtwork id="mail" />;

    case 'library':
      // Orange Apple Books icon matching Screenshot 3
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="booksBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFA91E" />
              <stop offset="100%" stopColor="#FF7A00" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#booksBg)" />
          {/* Left open book page */}
          <path
            d="M12 20C12 18.5 14 17 18.5 17C23.5 17 28 18.8 30.8 21V47C28 45 23.5 43.5 18.5 43.5C15 43.5 12 44.5 12 46V20Z"
            fill="#FFFFFF"
          />
          {/* Right open book page */}
          <path
            d="M52 20C52 18.5 50 17 45.5 17C40.5 17 36 18.8 33.2 21V47C36 45 40.5 43.5 45.5 43.5C49 43.5 52 44.5 52 46V20Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'notes':
      // Notes ruled pad icon
      return <DockIconArtwork id="notes" />;
  }
}
