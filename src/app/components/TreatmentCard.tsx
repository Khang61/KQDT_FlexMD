import { Building2, Sparkles } from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { CONCERNS, resultImages, type TreatmentResult } from '../data/treatmentResults';

interface TreatmentCardProps {
  result: TreatmentResult;
  onViewDetails: (result: TreatmentResult) => void;
}

export function TreatmentCard({ result, onViewDetails }: TreatmentCardProps) {
  const { title, concern, clinic, location, sessions, weeks } = result;
  const images = resultImages(result);

  return (
    <div className="flex flex-col bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-200">
      <BeforeAfterSlider
        before={images.before}
        after={images.after}
        alt={title}
        className="aspect-[4/5]"
      />

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
            <Sparkles className="w-3 h-3" />
            {CONCERNS[concern]}
          </span>
        </div>

        <h3 className="font-semibold text-lg mb-1">{title}</h3>
        <div className="flex items-start text-gray-600 text-sm mb-3">
          <Building2 className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0" />
          <span>
            {clinic}
            {location && <span className="block text-xs text-gray-400">{location}</span>}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span className="text-gray-600 text-sm">Flex MD</span>
            <div className="mt-1">
              <span className="text-2xl font-semibold text-blue-600">{sessions}</span>
              <span className="text-gray-600 text-sm ml-1">
                buổi chiếu{weeks ? ` · ${weeks} tuần` : ''}
              </span>
            </div>
          </div>
          <button
            onClick={() => onViewDetails(result)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            Xem chi tiết
          </button>
        </div>
      </div>
    </div>
  );
}
