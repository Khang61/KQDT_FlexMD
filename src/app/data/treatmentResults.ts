// =============================================================================
// DỮ LIỆU KẾT QUẢ ĐIỀU TRỊ — DERMALUX FLEX MD
// -----------------------------------------------------------------------------
// Ảnh nằm trong  public/results/flex-md/  với quy ước tên:
//   <mã-ca>-before.jpg   ảnh TRƯỚC (đã cắt từ ảnh gốc)
//   <mã-ca>-after.jpg    ảnh SAU   (đã cắt từ ảnh gốc)
//   <mã-ca>.jpg          ảnh gốc có khung Dermalux (hiện trong "Xem chi tiết")
//
// Thêm ca mới: chép 3 ảnh theo quy ước trên rồi thêm một mục vào danh sách bên dưới
// với id = <mã-ca>. Thông tin số buổi / nơi cung cấp lấy đúng theo ảnh gốc.
// =============================================================================

export type Concern =
  | 'acne'
  | 'post-meso'
  | 'post-laser'
  | 'post-microneedling'
  | 'post-peel'
  | 'dermatitis'
  | 'irritation'
  | 'hair-growth'
  | 'burn';

// Thứ tự khai báo ở đây = thứ tự hiển thị trong bộ lọc và khi sắp xếp "Theo tình trạng".
// Mục nào chưa có ca nào sẽ tự ẩn khỏi bộ lọc.
export const CONCERNS: Record<Concern, string> = {
  acne: 'Mụn',
  'post-meso': 'Sau Meso',
  'post-laser': 'Sau Laser',
  'post-microneedling': 'Sau Vi kim',
  'post-peel': 'Sau Peel',
  dermatitis: 'Viêm da',
  irritation: 'Kích ứng',
  'hair-growth': 'Mọc tóc',
  burn: 'Bỏng',
};

export const CONCERN_ORDER = Object.keys(CONCERNS) as Concern[];

export interface TreatmentResult {
  /** Mã ca = phần đầu tên file ảnh trong public/results/flex-md/ */
  id: string;
  title: string;
  concern: Concern;
  sessions: number;
  weeks?: number;
  /** Thời gian mỗi buổi chiếu (phút). Bỏ trống = DEFAULT_SESSION_MINUTES */
  sessionMinutes?: number;
  /** Spa / phòng khám cung cấp hình ảnh */
  clinic: string;
  location?: string;
  note?: string;
}

/** Thời gian mỗi buổi chiếu Flex MD áp dụng cho mọi ca (trừ khi ca đó ghi riêng sessionMinutes) */
export const DEFAULT_SESSION_MINUTES = 30;

export function sessionMinutes(result: TreatmentResult): number {
  return result.sessionMinutes ?? DEFAULT_SESSION_MINUTES;
}

const IMAGE_DIR = `${import.meta.env.BASE_URL}results/flex-md/`;

export function resultImages(result: TreatmentResult) {
  return {
    before: `${IMAGE_DIR}${result.id}-before.jpg`,
    after: `${IMAGE_DIR}${result.id}-after.jpg`,
    original: `${IMAGE_DIR}${result.id}.jpg`,
  };
}

export const treatmentResults: TreatmentResult[] = [
  // ---------- Mụn ----------
  {
    id: 'mun-ivy',
    title: 'Mụn vùng cằm',
    concern: 'acne',
    sessions: 1,
    clinic: 'IVY Beauty Spa',
    location: 'TP. Sa Đéc, Đồng Tháp',
  },
  {
    id: 'mun-dr-huy',
    title: 'Mụn vùng má',
    concern: 'acne',
    sessions: 1,
    clinic: 'BS. Nguyễn Quang Huy',
  },
  {
    id: 'mun-lyn',
    title: 'Mụn vùng má',
    concern: 'acne',
    sessions: 5,
    clinic: 'LYN Spa – Skincare & Treatment',
    location: 'Phường Cam Ly, Lâm Đồng',
  },

  // ---------- Sau Meso ----------
  {
    id: 'meso-catspa',
    title: 'Phục hồi sau tiêm Meso',
    concern: 'post-meso',
    sessions: 1,
    clinic: 'Cat Spa',
    location: 'Phường Tân An, TP. Cần Thơ',
  },
  {
    id: 'meso-hdibrows',
    title: 'Phục hồi sau tiêm Meso',
    concern: 'post-meso',
    sessions: 1,
    clinic: 'HDiBrows & Skincare',
    location: 'Phường Bình Thạnh, TP. Hồ Chí Minh',
  },
  {
    id: 'meso-ivy',
    title: 'Phục hồi sau tiêm Meso',
    concern: 'post-meso',
    sessions: 1,
    clinic: 'IVY Beauty Spa',
    location: 'TP. Sa Đéc, Đồng Tháp',
  },

  // ---------- Sau Laser: chưa có ảnh Flex MD ----------

  // ---------- Sau Vi kim ----------
  {
    id: 'lan-kim-noah',
    title: 'Phục hồi sau lăn kim',
    concern: 'post-microneedling',
    sessions: 3,
    clinic: 'NOAH Beauty Center',
    location: 'Phường Hưng Lợi, TP. Cần Thơ',
  },

  // ---------- Sau Peel ----------
  {
    id: 'peel-nhaphuong',
    title: 'Phục hồi sau Peel',
    concern: 'post-peel',
    sessions: 4,
    clinic: 'Nha Phương Beauty & Clinic',
    location: 'Phường Phú Thủy, Lâm Đồng',
  },

  // ---------- Viêm da ----------
  {
    id: 'viem-da-ivy-1',
    title: 'Viêm da vùng chân',
    concern: 'dermatitis',
    sessions: 2,
    clinic: 'IVY Beauty Spa',
    location: 'TP. Sa Đéc, Đồng Tháp',
  },
  {
    id: 'viem-da-ivy-2',
    title: 'Viêm da quanh miệng',
    concern: 'dermatitis',
    sessions: 3,
    clinic: 'IVY Beauty Spa',
    location: 'Phường Yên Phong, Bắc Ninh',
  },
  {
    id: 'viem-da-khavy',
    title: 'Viêm da',
    concern: 'dermatitis',
    sessions: 6,
    weeks: 2,
    clinic: 'Kha Vy Spa',
    location: 'TP. Hà Nội',
  },

  // ---------- Kích ứng ----------
  {
    id: 'kich-ung-ivy',
    title: 'Mẩn đỏ – kích ứng',
    concern: 'irritation',
    sessions: 1,
    clinic: 'IVY Beauty Spa',
    location: 'TP. Sa Đéc, Đồng Tháp',
  },
  {
    id: 'kich-ung-lyn',
    title: 'Mẩn đỏ – kích ứng',
    concern: 'irritation',
    sessions: 2,
    clinic: 'LYN Spa – Skincare & Treatment',
    location: 'Phường Cam Ly, Lâm Đồng',
  },
  {
    id: 'kich-ung-catspa',
    title: 'Mẩn đỏ – kích ứng',
    concern: 'irritation',
    sessions: 3,
    clinic: 'Cat Spa',
    location: 'Phường Tân An, TP. Cần Thơ',
  },

  // ---------- Mọc tóc: chưa có ảnh Flex MD ----------

  // ---------- Bỏng ----------
  {
    id: 'bong-trangspa',
    title: 'Bỏng vùng trán',
    concern: 'burn',
    sessions: 3,
    clinic: 'Trang Spa',
    location: 'Phường Tam Phước, Đồng Nai',
  },
  {
    id: 'bong-lung-dermalux',
    title: 'Bỏng vùng lưng',
    concern: 'burn',
    sessions: 16,
    clinic: 'Dermalux LED',
    note: 'Ảnh gốc gồm 3 giai đoạn; khung so sánh dùng ảnh đầu tiên và ảnh cuối cùng.',
  },
];

/** Tình trạng có ít nhất một ca, theo đúng thứ tự CONCERNS */
export const AVAILABLE_CONCERNS = CONCERN_ORDER.filter((c) =>
  treatmentResults.some((r) => r.concern === c),
);

