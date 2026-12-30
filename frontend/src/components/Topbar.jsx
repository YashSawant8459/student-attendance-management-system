
import { CloseIcon, MenuIcon, PlusIcon, RefreshIcon, SearchIcon } from './Icons';

function Topbar({
  title,
  subtitle,
  searchQuery,
  onSearchChange,
  onAddClick,
  onRefresh,
  isRefreshing,
  onMenuClick,
  role,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <MenuIcon size={19} />
        </button>

        <div className="topbar-title-group">
          <h1 className="topbar-title">{title}</h1>
          <p className="topbar-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-search">
          <span className="topbar-search-icon">
            <SearchIcon size={16} />
          </span>
          <input
            type="text"
            placeholder="Search name or roll no..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search students by name or roll number"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <CloseIcon size={12} />
            </button>
          )}
        </div>

        <button
          type="button"
          className={`icon-btn ${isRefreshing ? 'spin' : ''}`}
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Refresh student records"
          aria-label="Refresh student records"
        >
          <RefreshIcon size={16} />
        </button>

        {role === 'ADMIN' && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={onAddClick}
          >
            <PlusIcon size={16} />
            <span className="btn-label-desktop">Add Student</span>
          </button>
        )}
      </div>
    </header>
  );
}

export default Topbar;
