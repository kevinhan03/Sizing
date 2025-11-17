import { useState } from 'react';
import type { InputState, ClosetItem, Measurements } from "../types/index";

import StepModal from './StepModal';
import { stepMessages } from './StepModal';
import { firestore } from '../../firebase';
import { collection, addDoc, doc } from 'firebase/firestore';
import useAuth from '../pages/AuthPages/Auth';


export default function AddProductModal() {
    const [currentStep, setCurrentStep] = useState(1);
    const [inputs, setInputs] = useState<InputState>({
        step1: "", 
        step2: "",
        step3: "",
        step4: "",
        step5: "",
        step6: "",
        step7: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { user } = useAuth();

    const handleNext = () => {
        if (currentStep < 7) {
            setCurrentStep((prev) => prev + 1);
        } else {
            saveToFirebase(inputs);
        }
    };

    const handleInputChange = (value: string) => {
        setInputs(prev => ({
            ...prev,
            [`step${currentStep}`]: value,
        }));
    };

    const saveToFirebase = async (data: InputState) => {
        if (!user) {
            alert("로그인 후 이용해주세요.");
            return;
        }
        try {
            setIsSubmitting(true);
            const measurements: Measurements = safeParseJSON<Measurements>(data.step6) || {};
            const newItem: Omit<ClosetItem, 'id'> = {
                brand: data.step1.trim(),
                category: (data.step2 as ClosetItem['category']) || '',
                name: data.step3.trim(),
                color: data.step4.trim(),
                sizeTag: data.step5.trim(),
                measurements,
                productUrl: data.step7.trim() || undefined,
                createdAt: Date.now(),
            };

            const parent = doc(firestore, 'users', user.uid);
            const colRef = collection(parent, 'closetItems');
            const added = await addDoc(colRef, newItem);

            alert("제품이 성공적으로 추가되었습니다.");
            // 초기화
            setInputs({ step1: '', step2: '', step3: '', step4: '', step5: '', step6: '', step7: ''});
            setCurrentStep(1);

        } catch (e) {
            console.error("저장 중에 문제가 발생했습니다. 다시 시도해주세요.");
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <div>
            {currentStep <= 7 && (
                <StepModal 
                    step={currentStep}
                    value={inputs[`step${currentStep}` as keyof InputState]}
                    onChange={handleInputChange}
                    onNext={handleNext}
                    isLast={currentStep === 7}
                    stepMessage={stepMessages[currentStep - 1]}
                    category={inputs.step2}
                />
            )}
            {isSubmitting && <div>저장 중...</div>}
        </div>
    );
};

function safeParseJSON<T>(raw: string): T | null {
    try {
        const v = JSON.parse(raw);
        return v as T;
    } catch {
        return null;
    }
}