interface FilterProps {
  search: string;
  setSearch: (value: string) => void;
  accessibility: string;
  setAccessibility: (value: string) => void;
}

function Filter({ search, setSearch, accessibility, setAccessibility }: FilterProps) {
  return (
    <aside className="sidebar">
      <h2>Фільтри</h2>
      
      <label htmlFor="search-input">Пошук за назвою</label>
      <input
        type="search"
        id="search-input"
        placeholder="Введіть назву..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <fieldset className="filter-fieldset">
        <legend>Рівень доступності</legend>
        
        <label className="filter-radio">
          <input type="radio" name="accessibility-filter" value="all" checked={accessibility === 'all'} onChange={(e) => setAccessibility(e.target.value)} />
          <span>Усі</span>
        </label>
        
        <label className="filter-radio">
          <input type="radio" name="accessibility-filter" value="full" checked={accessibility === 'full'} onChange={(e) => setAccessibility(e.target.value)} />
          <span>🟢 Повністю доступно</span>
        </label>
        
        <label className="filter-radio">
          <input type="radio" name="accessibility-filter" value="partial" checked={accessibility === 'partial'} onChange={(e) => setAccessibility(e.target.value)} />
          <span>🟡 Частково доступно</span>
        </label>
        
        <label className="filter-radio">
          <input type="radio" name="accessibility-filter" value="none" checked={accessibility === 'none'} onChange={(e) => setAccessibility(e.target.value)} />
          <span>🔴 Недоступно</span>
        </label>
      </fieldset>
    </aside>
  );
}

export default Filter;