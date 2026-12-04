import { Search, SlidersHorizontal } from 'lucide-react';
import {
  AVAILABLE_CONCERNS,
  CLINICS,
  CONCERNS,
  MAX_SESSIONS,
  type Concern,
} from '../data/treatmentResults';

export interface FilterState {
  search: string;
  maxSessions: number;
  concern: Concern | '';
  clinic: string;
}

export const DEFAULT_FILTERS: FilterState = {
  search: '',
  maxSessions: MAX_SESSIONS,
  concern: '',
  clinic: '',
};

interface FilterSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const selectClass =
  'w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500';

export function FilterSidebar({ filters, onFiltersChange }: FilterSidebarProps) {
  const updateFilters = (updates: Partial<FilterState>) => {
    onFiltersChange({ ...filters, ...updates });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <SlidersHorizontal className="w-5 h-5 mr-2 text-gray-700" />
          <h2 className="font-semibold text-lg">Bộ lọc</h2>
        </div>
        <button
          onClick={() => onFiltersChange(DEFAULT_FILTERS)}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          Đặt lại
        </button>
      </div>

      {/* Tìm kiếm */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-gray-700">Tìm kiếm</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Mụn, meso, tên spa..."
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Tình trạng */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-gray-700">Tình trạng</label>
        <select
          value={filters.concern}
          onChange={(e) => updateFilters({ concern: e.target.value as Concern | '' })}
          className={selectClass}
        >
          <option value="">Tất cả tình trạng</option>
          {AVAILABLE_CONCERNS.map((key) => (
            <option key={key} value={key}>
              {CONCERNS[key]}
            </option>
          ))}
        </select>
      </div>

      {/* Số buổi */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-gray-700">Số buổi chiếu tối đa</label>
        <div className="space-y-3">
          <input
            type="range"
            min="1"
            max={MAX_SESSIONS}
            step="1"
            value={filters.maxSessions}
            onChange={(e) => updateFilters({ maxSessions: Number(e.target.value) })}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>1 buổi</span>
            <span className="font-medium text-gray-900">≤ {filters.maxSessions} buổi</span>
          </div>
        </div>
      </div>

      {/* Spa / phòng khám */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700">Spa / phòng khám</label>
        <select
          value={filters.clinic}
          onChange={(e) => updateFilters({ clinic: e.target.value })}
          className={selectClass}
        >
          <option value="">Tất cả</option>
          {CLINICS.map((clinic) => (
            <option key={clinic} value={clinic}>
              {clinic}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
