import { Search } from 'react-feather';
import { usePatientContext } from '../../hooks/usePatientContext';
import GlassIcon from '../common/GlassIcon';

/**
 * SearchBar Component
 * Large, prominent search bar with glassmorphism icon
 */
const SearchBar = () => {
  const { searchQuery, handleSearch } = usePatientContext();

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="relative">
        {/* Glass Icon Container for Search */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
          <GlassIcon size="md" variant="secondary">
            <Search size={20} className="text-secondary-700" />
          </GlassIcon>
        </div>
        
        {/* Search Input */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search by name, email, contact, physician, diagnosis..."
          className="
            w-full 
            pl-20 
            pr-6 
            py-4 
            text-lg
            bg-white 
            border-2 border-gray-200 
            rounded-2xl 
            shadow-lg
            focus:outline-none 
            focus:ring-2 
            focus:ring-teal-300 
            focus:border-teal-400
            transition-all duration-300
            placeholder:text-gray-400
          "
        />
      </div>
      
      {/* Search Results Count */}
      {searchQuery && (
        <div className="mt-3 text-center">
          <p className="text-sm text-gray-600">
            Press <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300 text-xs">Enter</kbd> to search
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
