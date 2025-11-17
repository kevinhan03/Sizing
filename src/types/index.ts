export type InputState = {
    step1: string; // 브랜드명
    step2: string; // 카테고리 
    step3: string; // 상품명
    step4: string; // 색상
    step5: string; // 사이즈 태그
    step6: string; // 상세사이즈
    step7: string; // 상품 URL
};

export type Measurements = {
총장?: string;
어깨?: string;
가슴?: string;
소매?: string;
허리?: string;
엉덩이?: string;
허벅지?: string;
밑위?: string;
밑단?: string;
};

export type ClosetItem = {
id: string;
brand: string;
category: 'outer' | 'top' | 'bottom' | '';
name: string;
color: string;
sizeTag: string; // 표기 사이즈 (예: M, 100, 28)
measurements: Measurements; // 실제 치수(cm)
productUrl?: string;
createdAt: number; // Date.now()
};