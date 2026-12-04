import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  CONCERNS,
  resultImages,
  sessionMinutes,
  type TreatmentResult,
} from '../data/treatmentResults';

interface TreatmentDetailDialogProps {
  result: TreatmentResult | null;
  onClose: () => void;
}

type View = 'compare' | 'original';

export function TreatmentDetailDialog({ result, onClose }: TreatmentDetailDialogProps) {
  const [view, setView] = useState<View>('compare');

  // Mỗi lần mở ca mới thì quay về chế độ so sánh
  useEffect(() => setView('compare'), [result?.id]);

  const images = result ? resultImages(result) : null;

  return (
    <Dialog open={result !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-3xl max-h-[92vh] overflow-y-auto">
        {result && images && (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl">{result.title}</DialogTitle>
              <DialogDescription>
                {CONCERNS[result.concern]} · Dermalux Flex MD · {result.sessions} buổi
              </DialogDescription>
            </DialogHeader>

            <div className="inline-flex self-start rounded-md border border-gray-200 bg-gray-50 p-1 text-sm">
              {(
                [
                  ['compare', 'So sánh trước / sau'],
                  ['original', 'Ảnh gốc'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setView(key)}
                  className={`rounded px-3 py-1.5 transition-colors ${
                    view === key ? 'bg-white text-blue-700 shadow-sm font-medium' : 'text-gray-600'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {view === 'compare' ? (
              <div>
                <BeforeAfterSlider
                  before={images.before}
                  after={images.after}
                  alt={result.title}
                  className="mx-auto aspect-[4/5] w-full max-w-md rounded-md"
                />
                <p className="mt-2 text-center text-xs text-gray-500">
                  Kéo thanh trượt sang trái / phải để so sánh
                </p>
              </div>
            ) : (
              <ImageWithFallback
                src={images.original}
                alt={`${result.title} – ảnh gốc trước và sau điều trị`}
                className="mx-auto w-full max-w-xl rounded-md border border-gray-200"
              />
            )}

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Info label="Tình trạng" value={CONCERNS[result.concern]} />
              <Info
                label="Số buổi chiếu"
                value={`${result.sessions} buổi${result.weeks ? ` · ${result.weeks} tuần` : ''}`}
              />
              <Info label="Thời gian" value={`${sessionMinutes(result)} phút / buổi`} />
              <Info label="Thiết bị" value="Dermalux Flex MD" />
            </div>

            <p className="text-sm text-gray-600">
              Hình ảnh do <span className="font-medium text-gray-900">{result.clinic}</span>
              {result.location ? ` (${result.location})` : ''} cung cấp.
            </p>
            {result.note && <p className="text-sm text-gray-500 italic">{result.note}</p>}

            <p className="border-t border-gray-100 pt-3 text-xs text-gray-400">
              © Dermalux Vietnam. Kết quả có thể khác nhau tùy cơ địa và tình trạng da của mỗi người.
            </p>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-gray-200 bg-gray-50 p-3">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="mt-0.5 text-sm font-semibold text-gray-900">{value}</div>
    </div>
  );
}
