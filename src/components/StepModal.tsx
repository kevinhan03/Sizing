import styled from 'styled-components';

interface StepModalProps {
    step: number;
    value: string;
    onChange: (value:string) => void;
    onNext: () => void;
    isLast: boolean;
    stepMessage?: string;
    category?: string;
}

interface DetailedSize {
    총장?: string;
    어깨?: string;
    가슴?: string;
    소매?: string;
    허리?: string;
    엉덩이?: string;
    허벅지?: string;
    밑위?: string;
    밑단?: string;

}

export const stepMessages = [
    "브랜드명",
    "카테고리",
    "상품명",
    "색상",
    "사이즈",
    "상세사이즈",
    "상품 URL"
];

export const categoryOptions = [
    { value: "", label: "카테고리를 선택해주세요" },
    { value: "outer", label: "> 아우터" },
    { value: "top", label: "> 상의" },
    { value: "bottom", label: "> 하의" },
];

const ModalOverlay = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const ModalContent = styled.div<{ step?: number }>`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${props => {
        switch (props.step) {
        case 6:
            return '2rem';
        default:
            return '5rem';}
    }};

`;

const MSG = styled.h3`
    font-size: 2.3rem;
    font-weight: 600;
    letter-spacing: 0.1rem;
    color: gray;

`;

const DataInput = styled.input`
    width: 20rem;
    height: 3rem;
    background-color: white;
    border-radius: 0.8rem;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    border: none;
    padding: 1rem;
    
`;

const Btn = styled.button`
    width: 7rem;
    height: 3rem;
    background-color: #8B7C7C;
    opacity: 0.8;
    color: white;
    border: none;
    border-radius: 0.8rem;
    cursor: pointer;
    font-size: 1rem;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    font-weight: 600;
`;

const DataSelect = styled.select`
    width: 20rem;
    height: 3rem;
    background-color: white;
    border-radius: 0.8rem;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    border: none;
    padding: 1rem;
    font-size: 1rem;
    cursor: pointer;
    
    /* 화살표 스타일링 */
    appearance: none;
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
    background-position: right 0.5rem center;
    background-repeat: no-repeat;
    background-size: 1.5em 1.5em;
    padding-right: 2.5rem;
`;

const TableDescription = styled.p`
    font-size: 0.8rem;
    font-weight: 500;
    color: #666;
    margin-bottom: 1rem;
    text-align: center;
`;

const SizeTable = styled.div`
    display: flex;
    flex-direction: column;
    width: 25rem;
    background-color: white;
    border-radius: 0.8rem;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    overflow: hidden;
`;

const TableHeader = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    background-color: #f8f9fa;
    padding: 0.7rem;
    font-weight: 600;
    font-size: 0.9rem;
    color: #333;
    border-bottom: 1px solid #e9ecef;
`;

const SizeRow = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 0.7rem;
    align-items: center;
    
    border-bottom: 1px solid #f1f3f4;

    &:last-child {
        border-bottom: none;
    }
    
    &:nth-child(even) {
        background-color: #fbfbfb;
    }
`;

const SizeLabel = styled.label`
    font-size: 0.8rem;
    font-weight: 500;
    padding-left: 1rem;
    color: #333;
`;

const SizeInput = styled.input`
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 0.4rem;
    font-size: 0.7rem;
    
    &:focus {
        outline: none;
        border-color:rgb(4, 60, 22);
    }
`;

const isUppercaseRequiredStep = (step: number): boolean => {
    return [1, 3, 4, 5].includes(step);
};

interface SizeField {
    key: string;
    label: string;
}

const getSizeFieldsByCategory = (category: string) => {
    switch (category) {
        case 'top': 
            return [
                {key: '총장', label: '총장'},
                {key: '어깨', label: '어깨'},
                {key: '가슴', label: '가슴'},
                {key: '소매', label: '소매'},
            ];
        case 'bottom': 
            return [
                {key: '총장', label: '총장'},
                {key: '허리', label: '허리'},
                {key: '엉덩이', label: '엉덩이'},
                {key: '허벅지', label: '허벅지'},
                {key: '밑위', label: '밑위'},
            ];
        case 'outer':
            return [
                {key: '총장', label: '총장'},
                {key: '어깨', label: '어깨'},
                {key: '가슴', label: '가슴'},
                {key: '소매', label: '소매'},
                
            ];
        default: // 모든 케이스에 대해 기본값 반환
            return [
                { key: '총장', label: '총장 (cm)'},
                { key: '어깨', label: '어깨 (cm)'},
                { key: '가슴', label: '가슴 (cm)'},
                { key: '소매', label: '소매 (cm)' },
            ];
    }
};

const getTableInfo = (category: string) => {
    switch (category) {
        case 'top':
            return { title: '상의 상세 치수', description: 'cm 단위로 치수를 입력해주세요' };
    
        case 'bottom':
            return { title: '하의 상세 치수', description: 'cm 단위로 치수를 입력해주세요' };
        case 'outer':
            return { title: '아우터 상세 치수', description: 'cm 단위로 치수를 입력해주세요' };
    };
}

const StepModal: React.FC<StepModalProps> = ({
    step,
    value,
    onChange,
    onNext,
    isLast,
    stepMessage,
    category,

}) => {
    // 상세사이즈 데이터 파싱
    const parseDetailedSize = (value: string): DetailedSize => {
        try {
            return JSON.parse(value || '{}');
        } catch {
            return {};
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && value.trim()) {
            e.preventDefault();
            onNext();
        }
    };
    // 카테고리(아우터/상의/하의) 선택 step
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onChange(e.target.value);
    };

    const renderInput = () => {
        if (step === 2) {
            return (
                <DataSelect 
                    value={value}
                    onChange={handleSelectChange}
                >
                    {categoryOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </DataSelect>
            );
        }

        // step 6 - 상세사이즈 테이블
        if (step === 6) {
            const currentSize = parseDetailedSize(value);
            const sizeFields : SizeField[] = getSizeFieldsByCategory(category || '');
            const tableInfo = getTableInfo(category || '');

            return (
                <div>
                    <TableDescription>{tableInfo?.description}</TableDescription>
                    <SizeTable>
                        <TableHeader>
                            <div>측정 부위</div>
                            <div>치수 cm</div>
                        </TableHeader>
                        {sizeFields.map((field:SizeField) => (
                            <SizeRow key={field.key}>
                                <SizeLabel>{field.label.replace(' cm', '')}</SizeLabel>
                                <SizeInput
                                    type="number"
                                    value={currentSize[field.key as keyof DetailedSize] || ''}
                                    onChange={(e) => handleSizeChange(field.key, e.target.value)}
                                    
                                />
                            </SizeRow>
                        ))}
                    </SizeTable>
                </div>
                
            )

        }

        const inputType = step === 7 ? "url" : "text";
            return (
                <DataInput
                    type={inputType}
                    value={value}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    
                />
            );
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let inputValue = e.target.value;
        if (isUppercaseRequiredStep(step)) {
            inputValue = inputValue.toUpperCase();

            const filteredValue = inputValue.replace(/[^A-Z0-9\s\-_]/g, '');
            
            if (filteredValue !== inputValue) {
                alert(`${stepMessage || `Step ${step}`}는 영어 대문자로만 입력해주세요.`);
            }
            
            onChange(filteredValue);
            return;
        }
        onChange(inputValue);
    };

    // 상세사이즈 테이블 입력 핸들러
    const handleSizeChange = (field: string, fieldValue: string) => {
        const currentSize = parseDetailedSize(value);
        const updatedSize = {
            ...currentSize,
            [field]: fieldValue
        };
        onChange(JSON.stringify(updatedSize));
    }


    return (
        <ModalOverlay>
            <ModalContent step={step}>
                <MSG> {stepMessage || `Step ${step}`} </MSG>
                {renderInput()}
                <Btn onClick={onNext} disabled={!value.trim()}>
                    {isLast ? "추가하기" : "다음"}
                </Btn>
            </ModalContent>
        </ModalOverlay>
    )
    
}


export default StepModal;