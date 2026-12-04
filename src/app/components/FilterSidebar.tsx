import { AVAILABLE_CONCERNS, CONCERNS, type Concern } from '../data/treatmentResults';

export interface FilterState {
  concern: Concern | '';
}

export const DEFAULT_FILTERS: FilterState = {
  concern: '',
};

interface FilterSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function FilterSidebar({ filters, onFiltersChange }: FilterSidebarProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <label htmlFor="concern-filter" className="block text-sm font-medium mb-2 text-gray-700">
        Tình trạng
      </label>
      <select
        id="concern-filter"
        value={filters.concern}
        onChange={(e) => onFiltersChange({ concern: e.target.value as Concern | '' })}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Tất cả tình trạng</option>
        {AVAILABLE_CONCERNS.map((key) => (
          <option key={key} value={key}>
            {CONCERNS[key]}
          </option>
        ))}
      </select>
    </div>
  );
}
