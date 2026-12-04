import { useMemo, useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { TreatmentCard } from './components/TreatmentCard';
import { TreatmentDetailDialog } from './components/TreatmentDetailDialog';
import { DEFAULT_FILTERS, FilterSidebar, type FilterState } from './components/FilterSidebar';
import {
  CONCERNS,
  CONCERN_ORDER,
  treatmentResults,
  type TreatmentResult,
} from './data/treatmentResults';

type SortOption = 'concern' | 'sessions-low' | 'sessions-high';

/** Chữ thường, bỏ dấu tiếng Việt — để gõ "mun" vẫn tìm ra "Mụn" */
const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

function App() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('concern');
  const [selected, setSelected] = useState<TreatmentResult | null>(null);

  const filteredAndSortedResults = useMemo(() => {
    const query = normalize(filters.search.trim());

    const filtered = treatmentResults.filter((item) => {
      if (query) {
        const haystack = normalize(
          [item.title, CONCERNS[item.concern], item.clinic, item.location ?? ''].join(' '),
        );
        if (!haystack.includes(query)) return false;
      }
      if (item.sessions > filters.maxSessions) return false;
      if (filters.concern && item.concern !== filters.concern) return false;
      if (filters.clinic && item.clinic !== filters.clinic) return false;
      return true;
    });

    // Array.sort giữ nguyên thứ tự gốc khi bằng nhau
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'sessions-low':
          return a.sessions - b.sessions;
        case 'sessions-high':
          return b.sessions - a.sessions;
        case 'concern':
        default:
          return CONCERN_ORDER.indexOf(a.concern) - CONCERN_ORDER.indexOf(b.concern);
      }
    });
  }, [filters, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Kết quả điều trị Flex MD</h1>
          <p className="mt-1 text-gray-600">
            Hình ảnh trước &amp; sau liệu trình chiếu đèn LED sinh học Dermalux Flex MD
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Bộ lọc */}
          <aside className="lg:w-80 flex-shrink-0">
            <FilterSidebar filters={filters} onFiltersChange={setFilters} />
          </aside>

          {/* Kết quả */}
          <main className="flex-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-gray-700">
                  <span className="font-semibold">{filteredAndSortedResults.length}</span> ca điều trị
                </div>

                <div className="flex items-center gap-3">
                  <ArrowUpDown className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Sắp xếp:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="concern">Theo tình trạng</option>
                    <option value="sessions-low">Số buổi: Ít → Nhiều</option>
                    <option value="sessions-high">Số buổi: Nhiều → Ít</option>
                  </select>
                </div>
              </div>
            </div>

            {filteredAndSortedResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAndSortedResults.map((item) => (
                  <TreatmentCard key={item.id} result={item} onViewDetails={setSelected} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <p className="text-gray-500 text-lg">Không có ca điều trị nào phù hợp với bộ lọc.</p>
                <p className="text-gray-400 text-sm mt-2">Hãy thử điều chỉnh lại tiêu chí tìm kiếm.</p>
              </div>
            )}

            <p className="mt-8 text-center text-xs text-gray-400">
              Hình ảnh: © Dermalux Vietnam và các spa, phòng khám đối tác. Kết quả có thể khác nhau
              tùy cơ địa và tình trạng da của mỗi người.
            </p>
          </main>
        </div>
      </div>

      <TreatmentDetailDialog result={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default App;
