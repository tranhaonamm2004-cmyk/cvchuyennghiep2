import React, { useState, useCallback, useRef, useEffect } from 'react';
import type { CVData, Experience, Education, Skill, Certificate, Project } from '../types';
import { extractInfoFromCV, rewriteSection, optimizeCVWithJD, extractAndOptimizeCV } from '../services/geminiService';
import { UploadIcon, AiIcon, TrashIcon, PlusIcon, Spinner } from './icons';

interface Step1FormProps {
  cvData: CVData;
  setCvData: React.Dispatch<React.SetStateAction<CVData>>;
  jd: string;
  setJd: React.Dispatch<React.SetStateAction<string>>;
  language: 'vi' | 'en';
  setLanguage: (lang: 'vi' | 'en') => void;
}

const translations = {
    vi: {
        mainTitle: "CV ATS Master by Chú Phương",
        subTitle: "Điền thông tin hoặc tải CV có sẵn để AI tự động phân tích.",
        vietnamese: "TIẾNG VIỆT",
        english: "ENGLISH",
        uploadClick: "Bấm để tải lên",
        uploadDrag: "hoặc kéo thả",
        uploadHint: "PDF, PNG, JPG (tối đa 5MB)",
        optimizingWait: "AI đang tối ưu CV, vui lòng chờ...",
        uploadSuccess: "✓ Tải lên thành công! Sẵn sàng để tối ưu.",
        selectAnotherFile: "Chọn file khác",
        jdLabel: "Dán mô tả công việc (JD) để AI tối ưu CV (tùy chọn)",
        jdPlaceholder: "Dán nội dung JD vào đây...",
        optimizeWithAI: "Tối ưu CV với AI",
        personalInfo: "Thông tin cá nhân",
        summary: "Tóm tắt bản thân",
        experience: "Kinh nghiệm làm việc",
        education: "Học vấn",
        skills: "Kỹ năng",
        certificates: "Chứng chỉ / Thành tích",
        projects: "Dự án cá nhân",
        avatarChange: "Đổi ảnh",
        avatarUpload: "Tải ảnh",
        avatarEdit: "Sửa ảnh",
        fullName: "Họ và tên",
        position: "Vị trí ứng tuyển",
        phone: "Số điện thoại",
        email: "Email",
        address: "Địa chỉ",
        linkedin: "Link LinkedIn/Portfolio",
        summaryPlaceholder: "Viết một đoạn giới thiệu ngắn về kỹ năng, kinh nghiệm và mục tiêu nghề nghiệp của bạn...",
        jobTitle: "Chức danh",
        company: "Công ty",
        location: "Địa điểm",
        startDate: "Ngày bắt đầu",
        endDate: "Ngày kết thúc",
        datePlaceholder: "MM/YYYY",
        endDatePlaceholder: "MM/YYYY hoặc Hiện tại",
        description: "Mô tả công việc",
        degree: "Bằng cấp / Chuyên ngành",
        institution: "Trường / Cơ sở đào tạo",
        additionalInfo: "Mô tả thêm",
        eduDescriptionPlaceholder: "GPA, đề tài tốt nghiệp...",
        commonSkillsHint: "Gợi ý kỹ năng phổ biến:",
        addSkillPlaceholder: "Thêm kỹ năng mới (vd: ReactJS)",
        addSkillButton: "Thêm",
        certName: "Tên chứng chỉ",
        certIssuer: "Tổ chức cấp",
        certDate: "Ngày cấp",
        certAttachment: "Đính kèm (ảnh)",
        projectName: "Tên dự án",
        projectLink: "Link dự án",
        projectLinkPlaceholder: "https://",
        projectDescription: "Mô tả dự án",
        addItemExp: "Thêm kinh nghiệm",
        addItemEdu: "Thêm học vấn",
        addItemCert: "Thêm chứng chỉ",
        addItemProj: "Thêm dự án",
        rewriteButton: "Viết hay với AI",
        rewriteTooltip: "Viết lại nội dung hay hơn với AI",
        avatarEditorTitle: "Chỉnh sửa ảnh đại diện chuyên nghiệp",
        rotateLabel: "Xoay ảnh:",
        cancelButton: "Hủy",
        saveButton: "Lưu",
        optimizeAlert: "Vui lòng tải lên CV hoặc nhập mô tả công việc (JD) để AI tối ưu.",
        rewriteEmptyAlert: "Vui lòng nhập nội dung trước khi dùng AI viết lại.",
        uploadErrorAlert: "Không thể tải ảnh lên. Vui lòng thử lại.",
        genericError: (msg: string) => `Đã xảy ra lỗi: ${msg}`,
        popup: {
            processing: "CV của bạn đang được xử lý với AI, xin vui lòng chờ trong giây lát. Nếu trong trường hợp dữ liệu vẫn chưa trích xuất đầy đủ, xin vui lòng bấm lại.",
            success: "CV của bạn đã tạo xong.",
            close: "Đóng"
        },
    },
    en: {
        mainTitle: "CV ATS Master by Chu Phuong",
        subTitle: "Fill in your information or upload an existing CV for AI analysis.",
        vietnamese: "TIẾNG VIỆT",
        english: "ENGLISH",
        uploadClick: "Click to upload",
        uploadDrag: "or drag and drop",
        uploadHint: "PDF, PNG, JPG (max 5MB)",
        optimizingWait: "AI is optimizing your CV, please wait...",
        uploadSuccess: "✓ Upload successful! Ready to optimize.",
        selectAnotherFile: "Choose a different file",
        jdLabel: "Paste job description (JD) for AI optimization (optional)",
        jdPlaceholder: "Paste JD content here...",
        optimizeWithAI: "Optimize CV with AI",
        personalInfo: "Personal Information",
        summary: "Summary",
        experience: "Work Experience",
        education: "Education",
        skills: "Skills",
        certificates: "Certificates / Achievements",
        projects: "Personal Projects",
        avatarChange: "Change Photo",
        avatarUpload: "Upload Photo",
        avatarEdit: "Edit Photo",
        fullName: "Full Name",
        position: "Position Applied For",
        phone: "Phone Number",
        email: "Email",
        address: "Address",
        linkedin: "LinkedIn/Portfolio Link",
        summaryPlaceholder: "Write a short introduction about your skills, experience, and career goals...",
        jobTitle: "Job Title",
        company: "Company",
        location: "Location",
        startDate: "Start Date",
        endDate: "End Date",
        datePlaceholder: "MM/YYYY",
        endDatePlaceholder: "MM/YYYY or Present",
        description: "Job Description",
        degree: "Degree / Major",
        institution: "School / Institution",
        additionalInfo: "Additional Description",
        eduDescriptionPlaceholder: "GPA, thesis topic...",
        commonSkillsHint: "Suggested common skills:",
        addSkillPlaceholder: "Add new skill (e.g., ReactJS)",
        addSkillButton: "Add",
        certName: "Certificate Name",
        certIssuer: "Issuing Organization",
        certDate: "Date Issued",
        certAttachment: "Attachment (image)",
        projectName: "Project Name",
        projectLink: "Project Link",
        projectLinkPlaceholder: "https://",
        projectDescription: "Project Description",
        addItemExp: "Add Experience",
        addItemEdu: "Add Education",
        addItemCert: "Add Certificate",
        addItemProj: "Add Project",
        rewriteButton: "Rewrite with AI",
        rewriteTooltip: "Rewrite content better with AI",
        avatarEditorTitle: "Professional Avatar Editor",
        rotateLabel: "Rotate image:",
        cancelButton: "Cancel",
        saveButton: "Save",
        optimizeAlert: "Please upload a CV or enter a job description (JD) for AI optimization.",
        rewriteEmptyAlert: "Please enter content before using AI to rewrite.",
        uploadErrorAlert: "Could not upload the image. Please try again.",
        genericError: (msg: string) => `An error occurred: ${msg}`,
        popup: {
            processing: "Your CV is being processed by AI, please wait a moment. If the data is not fully extracted, please click again.",
            success: "Your CV has been created.",
            close: "Close"
        },
    }
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-bold text-primary mb-4 border-b-2 border-primary pb-2">{title}</h2>
        {children}
    </div>
);

const InputField: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; placeholder?: string }> = ({ label, name, value, onChange, type = 'text', placeholder = '' }) => (
    <div className="mb-4">
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input type={type} id={name} name={name} value={value} onChange={onChange} placeholder={placeholder} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" />
    </div>
);

const AIEnhancedTextarea: React.FC<{
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    sectionName: 'Tóm tắt bản thân' | 'Mô tả kinh nghiệm' | 'Mô tả dự án';
    cvData: CVData;
    jd: string;
    language: 'vi' | 'en';
    placeholder?: string;
    rows?: number;
}> = ({ label, name, value, onChange, sectionName, cvData, jd, language, placeholder = '', rows = 5 }) => {
    const [isLoading, setIsLoading] = useState(false);
    const t = translations[language];

    const handleRewrite = async () => {
        setIsLoading(true);
        try {
            const suggestion = await rewriteSection(sectionName, value, cvData, jd);
            const syntheticEvent = {
                target: { name, value: suggestion }
            } as React.ChangeEvent<HTMLTextAreaElement>;
            onChange(syntheticEvent);
        } catch (error) {
            alert((error as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="mb-4">
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <div className="relative">
                <textarea id={name} name={name} value={value} onChange={onChange} placeholder={placeholder} rows={rows} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"></textarea>
                <button
                    type="button"
                    onClick={handleRewrite}
                    disabled={isLoading}
                    className="absolute bottom-2 right-2 flex items-center gap-1.5 px-2 py-1 bg-accent text-white rounded-md hover:bg-secondary disabled:bg-gray-400 transition-colors text-xs"
                    title={t.rewriteTooltip}
                >
                    {isLoading ? <Spinner className="w-4 h-4" /> : <AiIcon className="w-4 h-4" />}
                    <span>{t.rewriteButton}</span>
                </button>
            </div>
        </div>
    );
};


export const Step1Form: React.FC<Step1FormProps> = ({ cvData, setCvData, jd, setJd, language, setLanguage }) => {
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [cvFilePreview, setCvFilePreview] = useState<{ type: 'image' | 'pdf'; content: string; name: string } | null>(null);
    const [uploadedCvFile, setUploadedCvFile] = useState<File | null>(null);
    const [popup, setPopup] = useState<{ message: string | null; type: 'loading' | 'success' | 'error' }>({ message: null, type: 'loading' });
    const t = translations[language];
    
    // Avatar Editor State
    const [avatarEditor, setAvatarEditor] = useState<{ isOpen: boolean; image: string | null }>({ isOpen: false, image: null });
    
    const handleFileDrop = useCallback(async (files: FileList | null) => {
        if (files && files[0]) {
            const file = files[0];
            if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
                alert("Vui lòng chỉ upload file PDF, JPG, hoặc PNG.");
                return;
            }

            setUploadedCvFile(file);

            if(file.type.startsWith('image/')) {
                const base64 = await fileToBase64(file);
                setCvFilePreview({ type: 'image', content: base64, name: file.name });
            } else {
                setCvFilePreview({ type: 'pdf', content: '', name: file.name });
            }
        }
    }, []);
    
    const handleDragOver = (e: React.DragEvent<HTMLElement>) => e.preventDefault();
    const handleDrop = (e: React.DragEvent<HTMLElement>) => {
        e.preventDefault();
        handleFileDrop(e.dataTransfer.files);
    };

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            try {
                const base64 = await fileToBase64(e.target.files[0]);
                setAvatarEditor({ isOpen: true, image: base64 });
            } catch (error) {
                console.error("Lỗi upload ảnh đại diện:", error);
                setPopup({ message: t.uploadErrorAlert, type: 'error' });
            } finally {
                 e.target.value = ''; // Reset input
            }
        }
    };
    
    const AvatarCropEditor = () => {
        const [rotation, setRotation] = useState(0);
        const [crop, setCrop] = useState({ x: 0, y: 0, width: 200, height: 200 });
        const [interaction, setInteraction] = useState<null | {
            type: 'drag' | 'resize-br';
            startX: number;
            startY: number;
            startCrop: typeof crop;
        }>(null);

        const imageRef = useRef<HTMLImageElement>(null);
        const editorRef = useRef<HTMLDivElement>(null);

        useEffect(() => {
            if (!avatarEditor.isOpen || !imageRef.current || !editorRef.current) return;

            const image = imageRef.current;
            const editor = editorRef.current;

            const onImageLoad = () => {
                const editorRect = editor.getBoundingClientRect();
                const { naturalWidth, naturalHeight } = image;
                const scale = Math.min(editorRect.width / naturalWidth, editorRect.height / naturalHeight) * 0.95;
                const imgDisplayWidth = naturalWidth * scale;
                const imgDisplayHeight = naturalHeight * scale;

                image.style.width = `${imgDisplayWidth}px`;
                image.style.height = `${imgDisplayHeight}px`;

                const size = Math.min(imgDisplayWidth, imgDisplayHeight) * 0.8;
                setCrop({
                    x: (editorRect.width - size) / 2,
                    y: (editorRect.height - size) / 2,
                    width: size,
                    height: size,
                });
            };

            if (image.complete) onImageLoad();
            else image.addEventListener('load', onImageLoad, { once: true });

            return () => image.removeEventListener('load', onImageLoad);
        }, [avatarEditor.isOpen]);

        const getRotatedImageBounds = useCallback(() => {
            if (!imageRef.current || !editorRef.current) return { x: 0, y: 0, width: 0, height: 0 };
            const image = imageRef.current;
            const editor = editorRef.current;
            const editorRect = editor.getBoundingClientRect();

            const w = image.offsetWidth;
            const h = image.offsetHeight;
            const rad = (rotation * Math.PI) / 180;
            const cos = Math.abs(Math.cos(rad));
            const sin = Math.abs(Math.sin(rad));

            const boundWidth = w * cos + h * sin;
            const boundHeight = w * sin + h * cos;

            return {
                x: (editorRect.width - boundWidth) / 2,
                y: (editorRect.height - boundHeight) / 2,
                width: boundWidth,
                height: boundHeight,
            };
        }, [rotation]);

        const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>, type: 'drag' | 'resize-br') => {
            e.preventDefault();
            e.stopPropagation();
            setInteraction({ type, startX: e.clientX, startY: e.clientY, startCrop: { ...crop } });
        };

        useEffect(() => {
            const handleMouseMove = (e: MouseEvent) => {
                if (!interaction) return;

                const dx = e.clientX - interaction.startX;
                const dy = e.clientY - interaction.startY;
                const bounds = getRotatedImageBounds();

                if (interaction.type === 'drag') {
                    const newX = interaction.startCrop.x + dx;
                    const newY = interaction.startCrop.y + dy;

                    const clampedX = Math.max(bounds.x, Math.min(newX, bounds.x + bounds.width - crop.width));
                    const clampedY = Math.max(bounds.y, Math.min(newY, bounds.y + bounds.height - crop.height));
                    setCrop(c => ({ ...c, x: clampedX, y: clampedY }));
                } else if (interaction.type === 'resize-br') {
                    const sizeChange = Math.max(dx, dy);
                    let newSize = interaction.startCrop.width + sizeChange;
                    newSize = Math.max(20, newSize); // Min size
                    
                    const maxW = bounds.x + bounds.width - interaction.startCrop.x;
                    const maxH = bounds.y + bounds.height - interaction.startCrop.y;
                    
                    newSize = Math.min(newSize, maxW, maxH);
                    
                    setCrop(c => ({ ...c, width: newSize, height: newSize }));
                }
            };

            const handleMouseUp = () => setInteraction(null);

            if (interaction) {
                window.addEventListener('mousemove', handleMouseMove);
                window.addEventListener('mouseup', handleMouseUp);
            }
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };
        }, [interaction, crop, rotation, getRotatedImageBounds]);

        const handleAvatarSave = () => {
            if (!avatarEditor.image || !imageRef.current || !editorRef.current) return;
            const image = new Image();
            image.src = avatarEditor.image;
            image.onload = () => {
                const { naturalWidth, naturalHeight } = image;
                const viewScale = imageRef.current!.offsetWidth / naturalWidth;
                const editorRect = editorRef.current!.getBoundingClientRect();

                const finalSize = crop.width / viewScale;
                const canvas = document.createElement('canvas');
                canvas.width = finalSize;
                canvas.height = finalSize;
                const ctx = canvas.getContext('2d');
                if (!ctx) return;

                const cropCenterX_view = crop.x + crop.width / 2;
                const cropCenterY_view = crop.y + crop.height / 2;
                const imageCenterX_view = editorRect.width / 2;
                const imageCenterY_view = editorRect.height / 2;
                
                const deltaX_view = cropCenterX_view - imageCenterX_view;
                const deltaY_view = cropCenterY_view - imageCenterY_view;
                
                const rad = (-rotation * Math.PI) / 180;
                const cos = Math.cos(rad);
                const sin = Math.sin(rad);
                
                const deRotatedDeltaX = deltaX_view * cos - deltaY_view * sin;
                const deRotatedDeltaY = deltaX_view * sin + deltaY_view * cos;

                const naturalDeltaX = deRotatedDeltaX / viewScale;
                const naturalDeltaY = deRotatedDeltaY / viewScale;

                const sourceCenterX = naturalWidth / 2 + naturalDeltaX;
                const sourceCenterY = naturalHeight / 2 + naturalDeltaY;
                const sourceX = sourceCenterX - finalSize / 2;
                const sourceY = sourceCenterY - finalSize / 2;

                ctx.translate(finalSize / 2, finalSize / 2);
                ctx.rotate((rotation * Math.PI) / 180);
                ctx.drawImage(
                    image,
                    sourceX, sourceY, finalSize, finalSize,
                    -finalSize / 2, -finalSize / 2, finalSize, finalSize
                );

                handlePersonalInfoChange({ target: { name: 'avatar', value: canvas.toDataURL('image/jpeg') } } as any);
                setAvatarEditor({ isOpen: false, image: null });
            };
        };

        if (!avatarEditor.isOpen) return null;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
                <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl">
                    <h3 className="text-lg font-bold mb-4">{t.avatarEditorTitle}</h3>
                    <div ref={editorRef} className="relative w-full h-96 bg-gray-800 overflow-hidden flex items-center justify-center">
                        <img
                            ref={imageRef}
                            src={avatarEditor.image!}
                            alt="Preview"
                            className="absolute max-w-none"
                            style={{ transform: `rotate(${rotation}deg)` }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                left: crop.x, top: crop.y,
                                width: crop.width, height: crop.height,
                                boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.6)',
                                cursor: 'move',
                            }}
                            onMouseDown={(e) => handleMouseDown(e, 'drag')}
                        >
                            <div className="absolute inset-0 border-2 border-dashed border-white pointer-events-none"></div>
                            <div
                                className="absolute -bottom-1.5 -right-1.5 w-4 h-4 bg-white rounded-full border-2 border-gray-300 cursor-se-resize"
                                onMouseDown={(e) => handleMouseDown(e, 'resize-br')}
                            ></div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 mt-4">
                        <label htmlFor="rotation" className="text-sm font-medium text-gray-700">{t.rotateLabel}</label>
                        <input
                            id="rotation"
                            type="range"
                            min="-180"
                            max="180"
                            step="1"
                            value={rotation}
                            onChange={(e) => setRotation(parseInt(e.target.value, 10))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className='text-sm w-12 text-center'>{rotation}°</span>
                    </div>
                    <div className="flex justify-end gap-4 mt-6">
                        <button onClick={() => setAvatarEditor({ isOpen: false, image: null })} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md">{t.cancelButton}</button>
                        <button onClick={handleAvatarSave} className="px-4 py-2 bg-secondary text-white rounded-md">{t.saveButton}</button>
                    </div>
                </div>
            </div>
        );
    }
    
    const Popup: React.FC<{
        message: string;
        type: 'loading' | 'success' | 'error';
        onClose: () => void;
    }> = ({ message, type, onClose }) => {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true">
                <div className="bg-white p-6 sm:p-8 rounded-lg shadow-xl w-full max-w-md text-center">
                    {type === 'loading' && <Spinner className="w-12 h-12 text-secondary mx-auto mb-6" />}
                    {type === 'success' && (
                        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                            <svg className="h-6 w-6 text-green-600" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                    )}
                    {type === 'error' && (
                        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                            <svg className="h-6 w-6 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                    )}
                    
                    <p className="text-gray-700 whitespace-pre-wrap">{message}</p>
                    
                    {type !== 'loading' && (
                        <button 
                            onClick={onClose} 
                            className="mt-6 w-full px-6 py-2 bg-secondary text-white rounded-md hover:bg-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
                        >
                            {t.popup.close}
                        </button>
                    )}
                </div>
            </div>
        );
    };

    const handleOptimizeCV = async () => {
        if (!uploadedCvFile && !jd.trim()) {
            setPopup({ message: t.optimizeAlert, type: 'error' });
            return;
        }

        setIsOptimizing(true);
        setPopup({ 
            message: t.popup.processing,
            type: 'loading' 
        });

        try {
            let optimizedData: Partial<CVData>;

            if (uploadedCvFile && jd.trim()) {
                optimizedData = await extractAndOptimizeCV(uploadedCvFile, jd);
            } else if (uploadedCvFile) {
                optimizedData = await extractInfoFromCV(uploadedCvFile);
            } else {
                optimizedData = await optimizeCVWithJD(cvData, jd);
            }
            
            const newCVData: CVData = {
                personalInfo: {
                    ...cvData.personalInfo,
                    ...(optimizedData.personalInfo || {}),
                },
                summary: optimizedData.summary || cvData.summary,
                experience: (optimizedData.experience && optimizedData.experience.length > 0) 
                    ? optimizedData.experience.map(exp => ({ ...exp, id: exp.id || crypto.randomUUID() })) 
                    : cvData.experience,
                education: (optimizedData.education && optimizedData.education.length > 0) 
                    ? optimizedData.education.map(edu => ({ ...edu, id: edu.id || crypto.randomUUID() })) 
                    : cvData.education,
                skills: (optimizedData.skills && optimizedData.skills.length > 0) 
                    ? optimizedData.skills.map(skill => ({ ...skill, id: skill.id || crypto.randomUUID() })) 
                    : cvData.skills,
                projects: (optimizedData.projects && optimizedData.projects.length > 0) 
                    ? optimizedData.projects.map(proj => ({ ...proj, id: proj.id || crypto.randomUUID() })) 
                    : cvData.projects,
                certificates: (optimizedData.certificates && optimizedData.certificates.length > 0) 
                    ? optimizedData.certificates.map(cert => ({ ...cert, id: cert.id || crypto.randomUUID() })) 
                    : cvData.certificates,
            };
            
            setCvData(newCVData);
            
            setPopup({ 
                message: t.popup.success,
                type: 'success' 
            });

        } catch (error) {
            setPopup({
                message: t.genericError((error as Error).message),
                type: 'error'
            });
        } finally {
            setIsOptimizing(false);
        }
    };


    const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCvData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }));
    };
    
    const handleGenericChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setCvData(prev => ({ ...prev, [name]: value }));
    }

    const handleArrayChange = <T extends { id: string }>(
        section: keyof CVData,
        id: string,
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setCvData(prev => ({
            ...prev,
            // FIX: Cast through `unknown` to handle the complex generic type.
            // `prev[section]` has a union type of all possible property types in CVData.
            // TypeScript cannot guarantee that it matches `T[]` for a given `section` string,
            // even though call sites ensure they match.
            [section]: (prev[section] as unknown as T[]).map(item =>
                item.id === id ? { ...item, [name]: value } : item
            ),
        }));
    };
    
    const handleAddItem = <T extends { id: string }>(section: keyof CVData, newItem: T) => {
        setCvData(prev => ({
            ...prev,
            // FIX: Cast through `unknown` to handle the complex generic type.
            // `prev[section]` has a union type of all possible property types in CVData.
            // TypeScript cannot guarantee that it matches `T[]` for a given `section` string,
            // even though call sites ensure they match.
            [section]: [...(prev[section] as unknown as T[]), newItem],
        }));
    };
    
    const handleRemoveItem = (section: keyof CVData, id: string) => {
        setCvData(prev => ({
            ...prev,
            [section]: (prev[section] as any[]).filter(item => item.id !== id),
        }));
    };

    const handleCertificateFileChange = async (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            try {
                const base64 = await fileToBase64(e.target.files[0]);
                setCvData(prev => ({
                    ...prev,
                    certificates: prev.certificates.map(cert =>
                        cert.id === id ? { ...cert, attachment: base64 } : cert
                    ),
                }));
            } catch (error) {
                setPopup({ message: t.uploadErrorAlert, type: 'error' });
            }
        }
    };
    
    const commonSkills = ['Tiếng Anh', 'Giao tiếp', 'Thuyết trình', 'Làm việc nhóm', 'Tư duy phản biện', 'Microsoft Office', 'Edit video'];

    const handleAddSkill = (skillName: string) => {
        if (!cvData.skills.some(s => s.name.toLowerCase() === skillName.toLowerCase())) {
            handleAddItem<Skill>('skills', { id: crypto.randomUUID(), name: skillName });
        }
    };


    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8">
            {popup.message && <Popup message={popup.message} type={popup.type} onClose={() => setPopup({ message: null, type: 'loading' })} />}
            <AvatarCropEditor />

            <h1 className="text-3xl font-bold text-center text-primary mb-2">{t.mainTitle}</h1>
            <p className="text-center text-gray-600 mb-4">{t.subTitle}</p>
            
             <div className="flex justify-center gap-4 mb-8">
                <button
                    onClick={() => setLanguage('vi')}
                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                        language === 'vi'
                            ? 'bg-primary text-white'
                            : 'bg-white text-primary border border-primary hover:bg-blue-50'
                    }`}
                >
                    {t.vietnamese}
                </button>
                <button
                    onClick={() => setLanguage('en')}
                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                        language === 'en'
                            ? 'bg-primary text-white'
                            : 'bg-white text-primary border border-primary hover:bg-blue-50'
                    }`}
                >
                    {t.english}
                </button>
            </div>

            <div className="mb-8">
                <div 
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className={`flex items-center justify-center w-full min-h-[12rem] p-4 border-2 border-dashed rounded-lg transition-colors ${isOptimizing ? 'border-secondary bg-blue-50' : 'border-gray-300 bg-gray-50'}`}
                >
                    {!cvFilePreview ? (
                         <label htmlFor="cv-upload" className="flex flex-col items-center justify-center w-full h-full cursor-pointer hover:bg-gray-100 rounded-lg p-4">
                            {isOptimizing ? (
                                <>
                                    <Spinner className="w-10 h-10 text-secondary" />
                                    <p className="mt-4 text-sm text-gray-500">{t.optimizingWait}</p>
                                </>
                            ) : (
                                <>
                                    <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
                                    <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">{t.uploadClick}</span> {t.uploadDrag}</p>
                                    <p className="text-xs text-gray-500">{t.uploadHint}</p>
                                </>
                            )}
                             <input id="cv-upload" type="file" className="hidden" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => handleFileDrop(e.target.files)} disabled={isOptimizing} />
                        </label>
                    ) : (
                        <div className="flex flex-col md:flex-row items-center gap-4 w-full">
                            <div className="flex-shrink-0 w-24 h-32 border bg-white shadow-sm rounded-md flex items-center justify-center">
                                {cvFilePreview.type === 'image' ? (
                                    <img src={cvFilePreview.content} alt="CV preview" className="w-full h-full object-contain p-1" />
                                ) : (
                                    <div className="text-center p-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto text-red-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V8.414a1 1 0 00-.293-.707l-4.414-4.414A1 1 0 0011.586 3H4zm3 6a1 1 0 011-1h6a1 1 0 110 2H8a1 1 0 01-1-1zm1 4a1 1 0 100 2h4a1 1 0 100-2H8z" clipRule="evenodd" /></svg>
                                        <p className="text-xs mt-2 font-semibold">PDF</p>
                                    </div>
                                )}
                            </div>
                            <div className="text-center md:text-left">
                                <p className="font-semibold">{cvFilePreview.name}</p>
                                <p className="text-sm text-green-600 mt-1">{t.uploadSuccess}</p>
                                <label htmlFor="cv-upload-replace" className="cursor-pointer text-sm text-secondary hover:underline mt-2 inline-block">
                                    {t.selectAnotherFile}
                                </label>
                                 <input id="cv-upload-replace" type="file" className="hidden" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => handleFileDrop(e.target.files)} disabled={isOptimizing} />
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            <div className="mb-6">
                <label htmlFor="jd" className="block text-sm font-medium text-gray-700 mb-1">{t.jdLabel}</label>
                <textarea id="jd" name="jd" value={jd} onChange={(e) => setJd(e.target.value)} placeholder={t.jdPlaceholder} rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"></textarea>
            </div>
            <div className="mb-8 flex justify-center">
                <button 
                    type="button" 
                    onClick={handleOptimizeCV}
                    disabled={isOptimizing}
                    className="flex items-center gap-2 px-6 py-2 bg-accent text-white rounded-md hover:bg-secondary disabled:bg-gray-400 transition-colors text-base font-semibold"
                >
                    {isOptimizing ? <Spinner className="w-5 h-5" /> : <AiIcon className="w-5 h-5" />}
                    <span>{t.optimizeWithAI}</span>
                </button>
            </div>

            <Section title={t.personalInfo}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 flex flex-col items-center">
                         <div className="w-32 h-32 rounded-full bg-gray-200 mb-4 flex items-center justify-center overflow-hidden">
                             {cvData.personalInfo.avatar ? (
                                 <img src={cvData.personalInfo.avatar} alt="Ảnh đại diện" className="w-full h-full object-cover" />
                             ) : (
                                <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
                             )}
                         </div>
                         <label htmlFor="avatar-upload" className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary">
                             {cvData.personalInfo.avatar ? t.avatarChange : t.avatarUpload}
                         </label>
                         <input id="avatar-upload" name="avatar" type="file" className="sr-only" onChange={handleAvatarUpload} accept="image/*"/>
                          {cvData.personalInfo.avatar && (
                            <button
                                type="button"
                                onClick={() => setAvatarEditor({ isOpen: true, image: cvData.personalInfo.avatar })}
                                className="mt-2 text-sm text-secondary hover:underline"
                            >
                                {t.avatarEdit}
                            </button>
                        )}
                    </div>
                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label={t.fullName} name="fullName" value={cvData.personalInfo.fullName} onChange={handlePersonalInfoChange} />
                        <InputField label={t.position} name="position" value={cvData.personalInfo.position} onChange={handlePersonalInfoChange} />
                        <InputField label={t.phone} name="phone" value={cvData.personalInfo.phone} onChange={handlePersonalInfoChange} />
                        <InputField label={t.email} name="email" value={cvData.personalInfo.email} onChange={handlePersonalInfoChange} type="email" />
                        <div className="md:col-span-2">
                            <InputField label={t.address} name="address" value={cvData.personalInfo.address} onChange={handlePersonalInfoChange} />
                        </div>
                        <div className="md:col-span-2">
                            <InputField label={t.linkedin} name="linkedin" value={cvData.personalInfo.linkedin} onChange={handlePersonalInfoChange} />
                        </div>
                    </div>
                </div>
            </Section>

            <Section title={t.summary}>
                 <AIEnhancedTextarea
                    label=""
                    name="summary"
                    value={cvData.summary}
                    onChange={handleGenericChange}
                    sectionName="Tóm tắt bản thân"
                    cvData={cvData}
                    jd={jd}
                    language={language}
                    placeholder={t.summaryPlaceholder}
                />
            </Section>

            <Section title={t.experience}>
                {cvData.experience.map((exp) => (
                    <div key={exp.id} className="p-4 border rounded-md mb-4 relative bg-gray-50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField label={t.jobTitle} name="jobTitle" value={exp.jobTitle} onChange={e => handleArrayChange<Experience>('experience', exp.id, e)} />
                            <InputField label={t.company} name="company" value={exp.company} onChange={e => handleArrayChange<Experience>('experience', exp.id, e)} />
                            <InputField label={t.location} name="location" value={exp.location} onChange={e => handleArrayChange<Experience>('experience', exp.id, e)} />
                            <div className="grid grid-cols-2 gap-4">
                                <InputField label={t.startDate} name="startDate" value={exp.startDate} onChange={e => handleArrayChange<Experience>('experience', exp.id, e)} placeholder={t.datePlaceholder} />
                                <InputField label={t.endDate} name="endDate" value={exp.endDate} onChange={e => handleArrayChange<Experience>('experience', exp.id, e)} placeholder={t.endDatePlaceholder} />
                            </div>
                        </div>
                         <div className="mt-4">
                           <AIEnhancedTextarea
                                label={t.description}
                                name="description"
                                value={exp.description}
                                onChange={e => handleArrayChange<Experience>('experience', exp.id, e)}
                                sectionName="Mô tả kinh nghiệm"
                                cvData={cvData}
                                jd={jd}
                                language={language}
                                rows={4}
                            />
                        </div>
                        <button type="button" onClick={() => handleRemoveItem('experience', exp.id)} className="absolute top-2 right-2 p-1 text-red-500 hover:text-red-700"><TrashIcon /></button>
                    </div>
                ))}
                <button type="button" onClick={() => handleAddItem<Experience>('experience', {id: crypto.randomUUID(), jobTitle: '', company: '', location: '', startDate: '', endDate: '', isCurrent: false, description: ''})} className="mt-2 flex items-center gap-1 text-sm font-medium text-secondary hover:text-primary">
                    <PlusIcon /> {t.addItemExp}
                </button>
            </Section>
            
            <Section title={t.education}>
                {cvData.education.map((edu) => (
                    <div key={edu.id} className="p-4 border rounded-md mb-4 relative bg-gray-50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField label={t.degree} name="degree" value={edu.degree} onChange={e => handleArrayChange<Education>('education', edu.id, e)} />
                            <InputField label={t.institution} name="institution" value={edu.institution} onChange={e => handleArrayChange<Education>('education', edu.id, e)} />
                             <div className="grid grid-cols-2 gap-4">
                                <InputField label={t.startDate} name="startDate" value={edu.startDate} onChange={e => handleArrayChange<Education>('education', edu.id, e)} placeholder={t.datePlaceholder} />
                                <InputField label={t.endDate} name="endDate" value={edu.endDate} onChange={e => handleArrayChange<Education>('education', edu.id, e)} placeholder={t.datePlaceholder} />
                            </div>
                            <InputField label={t.location} name="location" value={edu.location} onChange={e => handleArrayChange<Education>('education', edu.id, e)} />
                        </div>
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">{t.additionalInfo}</label>
                            <textarea name="description" value={edu.description} onChange={e => handleArrayChange<Education>('education', edu.id, e)} rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" placeholder={t.eduDescriptionPlaceholder}></textarea>
                        </div>
                        <button type="button" onClick={() => handleRemoveItem('education', edu.id)} className="absolute top-2 right-2 p-1 text-red-500 hover:text-red-700"><TrashIcon /></button>
                    </div>
                ))}
                <button type="button" onClick={() => handleAddItem<Education>('education', {id: crypto.randomUUID(), degree: '', institution: '', location: '', startDate: '', endDate: '', description: ''})} className="mt-2 flex items-center gap-1 text-sm font-medium text-secondary hover:text-primary">
                    <PlusIcon /> {t.addItemEdu}
                </button>
            </Section>
            
            <Section title={t.skills}>
                <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">{t.commonSkillsHint}</h4>
                    <div className="flex flex-wrap gap-2">
                        {commonSkills.map(skill => (
                            <button
                                type="button"
                                key={skill}
                                onClick={() => handleAddSkill(skill)}
                                className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-full hover:bg-gray-300 transition-colors"
                            >
                                + {skill}
                            </button>
                        ))}
                    </div>
                </div>
                 <div className="flex flex-wrap gap-2 border-t pt-4 mt-4">
                    {cvData.skills.map(skill => (
                        <div key={skill.id} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium pl-3 pr-2 py-1 rounded-full">
                            {skill.name}
                            <button onClick={() => handleRemoveItem('skills', skill.id)} className="ml-2 text-blue-500 hover:text-blue-700">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                    ))}
                 </div>
                 <form onSubmit={(e) => {
                     e.preventDefault();
                     const newSkill = (e.target as HTMLFormElement).skill.value;
                     if (newSkill.trim()) {
                         handleAddSkill(newSkill.trim());
                         (e.target as HTMLFormElement).reset();
                     }
                 }} className="mt-4 flex gap-2">
                    <input name="skill" type="text" placeholder={t.addSkillPlaceholder} className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" />
                    <button type="submit" className="px-4 py-2 bg-secondary text-white rounded-md hover:bg-primary">{t.addSkillButton}</button>
                 </form>
            </Section>
            
            <Section title={t.certificates}>
                {cvData.certificates.map(cert => (
                    <div key={cert.id} className="p-4 border rounded-md mb-4 relative bg-gray-50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField label={t.certName} name="name" value={cert.name} onChange={e => handleArrayChange<Certificate>('certificates', cert.id, e)} />
                            <InputField label={t.certIssuer} name="issuer" value={cert.issuer} onChange={e => handleArrayChange<Certificate>('certificates', cert.id, e)} />
                            <InputField label={t.certDate} name="date" value={cert.date} onChange={e => handleArrayChange<Certificate>('certificates', cert.id, e)} placeholder={t.datePlaceholder} />
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{t.certAttachment}</label>
                                <input type="file" accept="image/*" onChange={e => handleCertificateFileChange(cert.id, e)} className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                                {cert.attachment && <img src={cert.attachment} alt="Attachment preview" className="mt-2 h-16 w-auto rounded" />}
                            </div>
                        </div>
                        <button type="button" onClick={() => handleRemoveItem('certificates', cert.id)} className="absolute top-2 right-2 p-1 text-red-500 hover:text-red-700"><TrashIcon /></button>
                    </div>
                ))}
                 <button type="button" onClick={() => handleAddItem<Certificate>('certificates', {id: crypto.randomUUID(), name: '', issuer: '', date: ''})} className="mt-2 flex items-center gap-1 text-sm font-medium text-secondary hover:text-primary">
                    <PlusIcon /> {t.addItemCert}
                </button>
            </Section>
            
             <Section title={t.projects}>
                {cvData.projects.map(proj => (
                    <div key={proj.id} className="p-4 border rounded-md mb-4 relative bg-gray-50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField label={t.projectName} name="name" value={proj.name} onChange={e => handleArrayChange<Project>('projects', proj.id, e)} />
                            <InputField label={t.projectLink} name="link" value={proj.link} onChange={e => handleArrayChange<Project>('projects', proj.id, e)} placeholder={t.projectLinkPlaceholder} />
                        </div>
                        <div className="mt-4">
                            <AIEnhancedTextarea
                                label={t.projectDescription}
                                name="description"
                                value={proj.description}
                                onChange={e => handleArrayChange<Project>('projects', proj.id, e)}
                                sectionName="Mô tả dự án"
                                cvData={cvData}
                                jd={jd}
                                language={language}
                                rows={3}
                           />
                        </div>
                        <button type="button" onClick={() => handleRemoveItem('projects', proj.id)} className="absolute top-2 right-2 p-1 text-red-500 hover:text-red-700"><TrashIcon /></button>
                    </div>
                ))}
                 <button type="button" onClick={() => handleAddItem<Project>('projects', {id: crypto.randomUUID(), name: '', description: '', link: ''})} className="mt-2 flex items-center gap-1 text-sm font-medium text-secondary hover:text-primary">
                    <PlusIcon /> {t.addItemProj}
                </button>
            </Section>

        </div>
    );
};
