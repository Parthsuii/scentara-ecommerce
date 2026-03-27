import { motion } from 'framer-motion';

const ProductFilter = ({ filters, setFilters, categories, brands }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value, page: 1 }));
  };

  const handleClear = () => {
    setFilters({ category: '', brand: '', gender: '', concentration: '', sort: 'newest', page: 1 });
  };

  return (
    <div className="glass-card p-6 h-fit sticky top-24">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-border-glass">
        <h3 className="font-serif text-xl tracking-wider text-white">Filters</h3>
        <button onClick={handleClear} className="text-xs text-gold hover:text-rose-gold transition-colors uppercase tracking-widest">
          Clear All
        </button>
      </div>

      <div className="space-y-8">
        {/* Category */}
        <div>
          <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-4">Category</h4>
          <div className="space-y-3">
            {categories.map(c => (
              <label key={c.id} className="flex items-center space-x-3 cursor-pointer group">
                <input 
                  type="radio" name="category" value={c.slug}
                  checked={filters.category === c.slug}
                  onChange={handleChange}
                  className="form-radio text-gold focus:ring-gold bg-transparent border-gray-600 w-4 h-4"
                />
                <span className="text-gray-300 group-hover:text-gold transition-colors text-sm">{c.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Brand */}
        <div>
          <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-4">Brand</h4>
          <div className="space-y-3">
            {brands.map(b => (
              <label key={b.id} className="flex items-center space-x-3 cursor-pointer group">
                <input 
                  type="radio" name="brand" value={b.name}
                  checked={filters.brand === b.name}
                  onChange={handleChange}
                  className="form-radio text-gold focus:ring-gold bg-transparent border-gray-600 w-4 h-4"
                />
                <span className="text-gray-300 group-hover:text-gold transition-colors text-sm">{b.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gender */}
        <div>
          <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-4">Gender</h4>
          <select 
            name="gender" 
            value={filters.gender} 
            onChange={handleChange}
            className="w-full bg-darker border border-border-glass text-gray-300 py-2 px-3 rounded text-sm focus:outline-none focus:border-gold"
          >
            <option value="">All</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="unisex">Unisex</option>
          </select>
        </div>

        {/* Concentration */}
        <div>
          <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-4">Concentration</h4>
          <select 
            name="concentration" 
            value={filters.concentration} 
            onChange={handleChange}
            className="w-full bg-darker border border-border-glass text-gray-300 py-2 px-3 rounded text-sm focus:outline-none focus:border-gold"
          >
            <option value="">All</option>
            <option value="parfum">Parfum</option>
            <option value="edp">Eau de Parfum</option>
            <option value="edt">Eau de Toilette</option>
            <option value="edc">Eau de Cologne</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;
