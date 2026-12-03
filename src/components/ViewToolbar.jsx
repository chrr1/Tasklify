import { Icon } from './Icon';
import { CATEGORIES, VIEW_TABS } from '../data/todoData';

export function ViewToolbar({
  activeTab,
  onSelectTab,
  categoryFilter,
  onCategoryFilter,
  sortBy,
  onToggleSort,
  onOpenCreate,
}) {
  return (
    <div className="tabs">
      <div className="tabset">
        {VIEW_TABS.map(({ label, icon }) => (
          <button
            key={label}
            type="button"
            className={`tab${activeTab === label ? ' on' : ''}`}
            onClick={() => onSelectTab(label)}
          >
            <Icon name={icon} size={13} />
            {label}
          </button>
        ))}
      </div>

      <div className="filter-pills">
        {['All', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`fpill${categoryFilter === cat ? ' on' : ''}`}
            onClick={() => onCategoryFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <span className="sp" />

      <button
        type="button"
        className="sq"
        onClick={onToggleSort}
        title="Ubah urutan tugas"
      >
        <Icon name="ud" size={13} />
        {sortBy === 'dueDate' ? 'Urut Tanggal' : 'Urut Prioritas'}
      </button>

      <button type="button" className="nbtn" onClick={onOpenCreate}>
        <Icon name="plus" size={13} />
        Tugas Baru
      </button>
    </div>
  );
}
