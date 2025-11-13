import React, { useState } from 'react';
import { Step1Form } from './components/Step1Form';
import { Step2Template } from './components/Step2Template';
import { Step3Preview } from './components/Step3Preview';
import type { CVData, CustomizationOptions } from './types';

const initialCVData: CVData = {
    personalInfo: {
        fullName: 'Nguyễn Văn A',
        position: 'Lập trình viên React',
        phone: '0987654321',
        email: 'nguyenvana@email.com',
        address: 'Hà Nội, Việt Nam',
        linkedin: 'https://linkedin.com/in/nguyenvana',
        avatar: '',
    },
    summary: 'Lập trình viên Frontend với hơn 3 năm kinh nghiệm làm việc với React, TypeScript và các công nghệ web hiện đại. Có đam mê xây dựng các giao diện người dùng đẹp, hiệu năng cao và dễ sử dụng. Mong muốn tìm kiếm một môi trường làm việc chuyên nghiệp để phát triển bản thân và đóng góp vào sự thành công của công ty.',
    experience: [],
    education: [],
    skills: [],
    certificates: [],
    projects: [],
};

const appTranslations = {
  vi: {
    step1: 'Nhập thông tin',
    step2: 'Chọn mẫu & Tùy chỉnh',
    step3: 'Xem trước & Xuất file',
    back: 'Quay lại',
    next: 'Tiếp theo',
  },
  en: {
    step1: 'Enter Information',
    step2: 'Choose Template & Customize',
    step3: 'Preview & Export',
    back: 'Back',
    next: 'Next',
  }
};


const StepTracker: React.FC<{ currentStep: number; setStep: (step: number) => void; t: typeof appTranslations['vi'] }> = ({ currentStep, setStep, t }) => {
    const steps = [
        { number: 1, title: t.step1 },
        { number: 2, title: t.step2 },
        { number: 3, title: t.step3 },
    ];

    return (
        <nav className="flex items-center justify-center p-4" aria-label="Progress">
            <ol role="list" className="flex items-center space-x-4 md:space-x-8">
                {steps.map((step, index) => (
                    <li key={step.title} className="flex items-center">
                        {index !== 0 && <div className="hidden md:block w-8 border-t-2 border-gray-300" />}
                        <a onClick={() => setStep(step.number)} className="cursor-pointer flex flex-col items-center">
                             <span className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                                currentStep === step.number ? 'bg-secondary border-secondary text-white' : 
                                currentStep > step.number ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-gray-300'
                             }`}>
                                {currentStep > step.number ? (
                                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                ) : (
                                   <span>{step.number}</span>
                                )}
                             </span>
                             <span className={`mt-2 text-sm font-medium ${currentStep === step.number ? 'text-secondary' : 'text-gray-500'}`}>{step.title}</span>
                        </a>
                    </li>
                ))}
            </ol>
        </nav>
    );
};


function App() {
    const [step, setStep] = useState(1);
    const [cvData, setCvData] = useState<CVData>(initialCVData);
    const [customization, setCustomization] = useState<CustomizationOptions>({
        template: 'professional',
        color: '#1e40af',
        font: 'roboto',
    });
    const [jobDescription, setJobDescription] = useState<string>('');
    const [language, setLanguage] = useState<'vi' | 'en'>('vi');

    const t = appTranslations[language];
    
    const renderStep = () => {
        switch (step) {
            case 1:
                return <Step1Form cvData={cvData} setCvData={setCvData} jd={jobDescription} setJd={setJobDescription} language={language} setLanguage={setLanguage} />;
            case 2:
                return <Step2Template customization={customization} setCustomization={setCustomization} language={language} />;
            case 3:
                return <Step3Preview cvData={cvData} setCvData={setCvData} customization={customization} language={language} />;
            default:
                return <Step1Form cvData={cvData} setCvData={setCvData} jd={jobDescription} setJd={setJobDescription} language={language} setLanguage={setLanguage} />;
        }
    };
    
    return (
        <div className="bg-neutral-50 min-h-screen font-sans">
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <StepTracker currentStep={step} setStep={setStep} t={t} />
            </header>
            
            <main>
                {renderStep()}
            </main>
            
            <footer className="w-full bg-white p-4 mt-8 shadow-inner">
                <div className="max-w-6xl mx-auto flex justify-between items-center sticky bottom-0 bg-white p-4 rounded-lg shadow-lg border">
                    <div>
                        {step > 1 && (
                            <button
                                onClick={() => setStep(s => s - 1)}
                                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                            >
                                {t.back}
                            </button>
                        )}
                    </div>
                    <div>
                        {step < 3 && (
                            <button
                                onClick={() => setStep(s => s + 1)}
                                className="px-6 py-2 bg-secondary text-white rounded-md hover:bg-primary"
                            >
                                {t.next}
                            </button>
                        )}
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;