const ProductFilter = ({ filters, setFilters, categories, brands }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value, page: 1 }));
  };

  const handleClear = () => {
    setFilters({ category: '', brand: '', gender: '', concentration: '', sort: 'newest', page: 1 });
  };

  return (
    <div className="glass p-6 h-fit sticky top-28">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
        <h3 className="font-display text-sm tracking-crazy uppercase text-white">Filters</h3>
        <button onClick={handleClear} className="text-[9px] text-glacier hover:text-white transition-colors uppercase tracking-crazy">
          Clear
        </button>
      </div>

      <div className="space-y-8">
        {/* Category */}
        <div>
          <h4 className="text-[10px] uppercase tracking-crazy text-gray-500 mb-4">Category</h4>
          <div className="space-y-3">
            {categories.map(c => (
              <label key={c.id} className="flex items-center space-x-3 cursor-pointer group">
                <input 
                  type="radio" name="category" value={c.slug}
                  checked={filters.category === c.slug}
                  onChange={handleChange}
                  className="accent-glacier w-3 h-3"
                />
                <span className="text-gray-400 group-hover:text-white transition-colors text-xs tracking-wider uppercase">{c.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Brand */}
        <div>
          <h4 className="text-[10px] uppercase tracking-crazy text-gray-500 mb-4">Brand</h4>
          <div className="space-y-3">
            {brands.map(b => (
              <label key={b.id} className="flex items-center space-x-3 cursor-pointer group">
                <input 
                  type="radio" name="brand" value={b.name}
                  checked={filters.brand === b.name}
                  onChange={handleChange}
                  className="accent-glacier w-3 h-3"
                />
                <span className="text-gray-400 group-hover:text-white transition-colors text-xs tracking-wider uppercase">{b.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gender */}
        <div>
          <h4 className="text-[10px] uppercase tracking-crazy text-gray-500 mb-4">Gender</h4>
          <select 
            name="gender" 
            value={filters.gender} 
            onChange={handleChange}
            className="w-full bg-dark/50 border border-white/10 text-gray-300 py-2.5 px-3 text-[10px] uppercase tracking-crazy focus:outline-none focus:border-glacier transition-colors"
          >
            <option value="">All</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="unisex">Unisex</option>
          </select>
        </div>

        {/* Concentration */}
        <div>
          <h4 className="text-[10px] uppercase tracking-crazy text-gray-500 mb-4">Concentration</h4>
          <select 
            name="concentration" 
            value={filters.concentration} 
            onChange={handleChange}
            className="w-full bg-dark/50 border border-white/10 text-gray-300 py-2.5 px-3 text-[10px] uppercase tracking-crazy focus:outline-none focus:border-glacier transition-colors"
          >
            <option value="">All</option>
            <option value="parfum">Parfum</option>
            <option value="edp">EDP</option>
            <option value="edt">EDT</option>
            <option value="edc">EDC</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;
