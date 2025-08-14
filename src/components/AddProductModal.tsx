import { useState } from 'react';
import type { InputState } from "../types/index";

import StepModal from './StepModal';
import { stepMessages } from './StepModal';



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
            [`step${currentStep}`]: value
        }));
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