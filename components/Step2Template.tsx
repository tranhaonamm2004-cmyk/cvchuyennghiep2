
import React from 'react';
import type { CustomizationOptions, TemplateID, FontID } from '../types';

interface Step2TemplateProps {
  customization: CustomizationOptions;
  setCustomization: React.Dispatch<React.SetStateAction<CustomizationOptions>>;
  language: 'vi' | 'en';
}

const translations = {
    vi: {
        mainTitle: "Bước 2: Chọn mẫu CV và Tùy chỉnh",
        selectTemplate: "Chọn mẫu CV",
        selectColor: "Chọn màu chủ đạo",
        selectFont: "Chọn Font chữ",
        templates: {
            professional: 'Chuyên nghiệp',
            modern: 'Hiện đại',
            minimalist: 'Tối giản',
            creative: 'Sáng tạo',
            executive: 'Điều hành',
            technical: 'Kỹ thuật',
            elegant: 'Thanh lịch',
            corporate: 'Doanh nghiệp',
            dynamic: 'Năng động',
            academic: 'Học thuật',
            bold: 'Táo bạo',
            simple: 'Đơn giản',
            impact: 'Ấn tượng',
            classic: 'Cổ điển',
            'corporate-blue': 'Doanh nghiệp Xanh',
            breezy: 'Nhẹ nhàng',
        },
        colors: {
            '#1e40af': 'Xanh Navy',
            '#374151': 'Xám đậm',
            '#14532d': 'Xanh rêu',
            '#881337': 'Đỏ đô',
            '#E5A1AA': 'Hồng nhạt',
            '#227C9D': 'Xanh biển',
            '#8D5B4C': 'Nâu',
            '#4C8577': 'Xanh lá cây',
            '#6D435A': 'Tím',
        }
    },
    en: {
        mainTitle: "Step 2: Choose Template and Customize",
        selectTemplate: "Select CV Template",
        selectColor: "Select Accent Color",
        selectFont: "Select Font",
        templates: {
            professional: 'Professional',
            modern: 'Modern',
            minimalist: 'Minimalist',
            creative: 'Creative',
            executive: 'Executive',
            technical: 'Technical',
            elegant: 'Elegant',
            corporate: 'Corporate',
            dynamic: 'Dynamic',
            academic: 'Academic',
            bold: 'Bold',
            simple: 'Simple',
            impact: 'Impact',
            classic: 'Classic',
            'corporate-blue': 'Corporate Blue',
            breezy: 'Breezy',
        },
        colors: {
            '#1e40af': 'Navy Blue',
            '#374151': 'Dark Gray',
            '#14532d': 'Forest Green',
            '#881337': 'Maroon',
            '#E5A1AA': 'Light Pink',
            '#227C9D': 'Sea Blue',
            '#8D5B4C': 'Brown',
            '#4C8577': 'Green',
            '#6D435A': 'Purple',
        }
    }
};

const templates: { id: TemplateID; name: string; imgSrc: string }[] = [
    { id: 'professional', name: 'Chuyên nghiệp', imgSrc: 'https://img.upanh.moe/G4wJsLM2/955105bd64cd.png' },
    { id: 'modern', name: 'Hiện đại', imgSrc: 'https://img.upanh.moe/Q7DhhKzx/c0e5cf0364bb.png' },
    { id: 'elegant', name: 'Thanh lịch', imgSrc: 'https://img.upanh.moe/bg1qnwM9/bcb7488319da.png' },
    { id: 'corporate', name: 'Doanh nghiệp', imgSrc: 'https://img.upanh.moe/MyrbtNf4/ae3a484414fd.png' },
    { id: 'corporate-blue', name: 'Doanh nghiệp Xanh', imgSrc: 'https://img.upanh.moe/rfHtQz1m/ea869355065b.png' },
];

const colors = [
    { name: 'Xanh Navy', value: '#1e40af' },
    { name: 'Xám đậm', value: '#374151' },
    { name: 'Xanh rêu', value: '#14532d' },
    { name: 'Đỏ đô', value: '#881337' },
    { name: 'Hồng nhạt', value: '#E5A1AA' },
    { name: 'Xanh biển', value: '#227C9D' },
    { name: 'Nâu', value: '#8D5B4C' },
    { name: 'Xanh lá cây', value: '#4C8577' },
    { name: 'Tím', value: '#6D435A' },
];

const fonts: { id: FontID; name: string }[] = [
    { id: 'roboto', name: 'Roboto' },
    { id: 'calibri', name: 'Calibri' },
    { id: 'arial', name: 'Arial' },
    { id: 'times', name: 'Times New Roman' },
    { id: 'helvetica', name: 'Helvetica' },
    { id: 'garamond', name: 'Garamond' },
];

const fontClasses: Record<FontID, string> = {
    roboto: 'font-roboto',
    calibri: 'font-calibri',
    arial: 'font-arial',
    times: 'font-times',
    helvetica: 'font-helvetica',
    garamond: 'font-garamond',
};

export const Step2Template: React.FC<Step2TemplateProps> = ({ customization, setCustomization, language }) => {
    const t = translations[language];

    const handleCustomizationChange = <K extends keyof CustomizationOptions>(
        key: K,
        value: CustomizationOptions[K]
    ) => {
        setCustomization(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="max-w-4xl mx-auto p-8">
            <h2 className="text-2xl font-bold text-center text-primary mb-6">{t.mainTitle}</h2>
            
            <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.selectTemplate}</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {templates.map(template => (
                        <div 
                            key={template.id} 
                            onClick={() => handleCustomizationChange('template', template.id)}
                            className={`border-2 rounded-lg overflow-hidden cursor-pointer transition-all ${customization.template === template.id ? 'border-secondary ring-2 ring-secondary' : 'border-gray-300'}`}
                        >
                            <img src={template.imgSrc} alt={template.name} className="w-full h-auto object-cover aspect-[3/4]" />
                            <p className="text-center py-2 bg-gray-50 text-sm font-medium">{t.templates[template.id]}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.selectColor}</h3>
                <div className="flex flex-wrap gap-4">
                    {colors.map(color => (
                        <div key={color.value} className="flex items-center gap-2">
                             <button
                                type="button"
                                onClick={() => handleCustomizationChange('color', color.value)}
                                className={`w-8 h-8 rounded-full border-2 transition-all ${customization.color === color.value ? 'ring-2 ring-offset-2 ring-secondary' : 'border-gray-300'}`}
                                style={{ backgroundColor: color.value }}
                                aria-label={`Chọn màu ${color.name}`}
                            />
                            <span className="text-sm">{t.colors[color.value as keyof typeof t.colors]}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.selectFont}</h3>
                <div className="flex flex-wrap gap-4">
                    {fonts.map(font => (
                         <button
                            key={font.id}
                            type="button"
                            onClick={() => handleCustomizationChange('font', font.id)}
                            className={`px-6 py-3 rounded-lg border-2 transition-all ${customization.font === font.id ? 'bg-secondary text-white border-secondary' : 'bg-white text-gray-700 border-gray-300'}`}
                        >
                            <span className={fontClasses[font.id]}>{font.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
