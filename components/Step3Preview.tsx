import React, { useRef, useState, useEffect, useCallback } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import type { CVData, CustomizationOptions } from '../types';
import { CVPreview } from './CVPreview';
import { DownloadIcon, Spinner, BoldIcon, ItalicIcon, TextColorIcon, UnderlineIcon, StrikethroughIcon, ListBulletIcon, ListOrderedIcon, AlignLeftIcon, AlignCenterIcon, AlignRightIcon, UndoIcon, RedoIcon } from './icons';

interface Step3PreviewProps {
  cvData: CVData;
  customization: CustomizationOptions;
  setCvData: React.Dispatch<React.SetStateAction<CVData>>;
  language: 'vi' | 'en';
}

const translations = {
    vi: {
        mainTitle: "Bước 3: Xem trước & Tải xuống",
        downloadPDF: "Tải xuống PDF",
        processing: "Đang xử lý...",
        editHint: "Bạn có thể chỉnh sửa trực tiếp trên CV. Khi hoàn tất, hãy tải xuống.",
        exportError: "Đã xảy ra lỗi khi tạo file PDF. Vui lòng thử lại.",
        toolbar: {
            undo: "Hoàn tác",
            redo: "Làm lại",
            bold: "In đậm",
            italic: "In nghiêng",
            underline: "Gạch chân",
            strikeThrough: "Gạch ngang",
            textColor: "Màu chữ",
            bulletList: "Danh sách gạch đầu dòng",
            orderedList: "Danh sách có thứ tự",
            alignLeft: "Căn trái",
            alignCenter: "Căn giữa",
            alignRight: "Căn phải",
        }
    },
    en: {
        mainTitle: "Step 3: Preview & Download",
        downloadPDF: "Download PDF",
        processing: "Processing...",
        editHint: "You can edit directly on the CV. When finished, download it.",
        exportError: "An error occurred while creating the PDF file. Please try again.",
        toolbar: {
            undo: "Undo",
            redo: "Redo",
            bold: "Bold",
            italic: "Italic",
            underline: "Underline",
            strikeThrough: "Strikethrough",
            textColor: "Text Color",
            bulletList: "Bulleted List",
            orderedList: "Numbered List",
            alignLeft: "Align Left",
            alignCenter: "Align Center",
            alignRight: "Align Right",
        }
    }
};

export const Step3Preview: React.FC<Step3PreviewProps> = ({ cvData, customization, setCvData, language }) => {
    const previewRef = useRef<HTMLDivElement>(null);
    const toolbarRef = useRef<HTMLDivElement>(null);
    const savedSelectionRef = useRef<Range | null>(null);
    const [isExporting, setIsExporting] = useState(false);
    const t = translations[language];

    const handleMouseUp = useCallback(() => {
        // Sử dụng timeout nhỏ để cho phép việc chọn văn bản được hoàn tất
        setTimeout(() => {
            const selection = window.getSelection();
            const toolbarEl = toolbarRef.current;
            if (!toolbarEl) return;

            if (selection && !selection.isCollapsed && previewRef.current?.contains(selection.anchorNode)) {
                const range = selection.getRangeAt(0);
                const rect = range.getBoundingClientRect();
                const previewParentRect = (previewRef.current.parentElement as HTMLElement).getBoundingClientRect();

                toolbarEl.style.visibility = 'visible';
                toolbarEl.style.opacity = '1';
                toolbarEl.style.top = `${rect.top - previewParentRect.top - 45}px`;
                toolbarEl.style.left = `${rect.left - previewParentRect.left + rect.width / 2}px`;
            } else {
                // Để trình xử lý mousedown ẩn thanh công cụ đi
            }
        }, 10);
    }, []);

    const hideToolbar = useCallback(() => {
      const toolbarEl = toolbarRef.current;
      if (toolbarEl && toolbarEl.style.visibility === 'visible') {
        toolbarEl.style.visibility = 'hidden';
        toolbarEl.style.opacity = '0';
      }
    }, []);


    useEffect(() => {
        const previewEl = previewRef.current;
        if (!previewEl) return;

        previewEl.addEventListener('mouseup', handleMouseUp);
        
        const handleClickAway = (event: MouseEvent) => {
             // Nếu click ra ngoài thanh công cụ, ẩn nó đi
             if (!((event.target as HTMLElement).closest('.editing-toolbar'))) {
                hideToolbar();
             }
        }
        document.addEventListener('mousedown', handleClickAway);
        previewEl.addEventListener('blur', hideToolbar, true); // Ẩn khi trình soạn thảo mất focus

        return () => {
            previewEl.removeEventListener('mouseup', handleMouseUp);
            document.removeEventListener('mousedown', handleClickAway);
            previewEl.removeEventListener('blur', hideToolbar, true);
        };
    }, [handleMouseUp, hideToolbar]);

    const applyStyle = (command: string, value: string | null = null) => {
        document.execCommand(command, false, value);
    };
    
    const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (savedSelectionRef.current) {
            const selection = window.getSelection();
            selection?.removeAllRanges();
            selection?.addRange(savedSelectionRef.current);
        }
        applyStyle('foreColor', e.target.value);
    };

    const EditingToolbar = () => (
      <div
        ref={toolbarRef}
        className="editing-toolbar absolute z-20 bg-gray-800 text-white p-1 rounded-md shadow-lg flex items-center gap-0.5 transition-opacity duration-150"
        style={{ 
          visibility: 'hidden',
          opacity: 0,
          transform: 'translateX(-50%)',
        }}
        // Ngăn việc click vào thanh công cụ làm mất focus khỏi trình soạn thảo
        onMouseDown={e => e.preventDefault()}
      >
        <button onClick={() => applyStyle('undo')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.undo}><UndoIcon /></button>
        <button onClick={() => applyStyle('redo')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.redo}><RedoIcon /></button>
        <div className="w-px h-5 bg-gray-600 mx-1"></div>
        <button onClick={() => applyStyle('bold')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.bold}><BoldIcon /></button>
        <button onClick={() => applyStyle('italic')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.italic}><ItalicIcon /></button>
        <button onClick={() => applyStyle('underline')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.underline}><UnderlineIcon /></button>
        <button onClick={() => applyStyle('strikeThrough')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.strikeThrough}><StrikethroughIcon /></button>
        <div className="w-px h-5 bg-gray-600 mx-1"></div>
        <label 
            className="p-1.5 hover:bg-gray-700 rounded cursor-pointer relative" 
            title={t.toolbar.textColor}
            onMouseDown={e => {
                e.preventDefault();
                const selection = window.getSelection();
                if (selection && selection.rangeCount > 0) {
                    savedSelectionRef.current = selection.getRangeAt(0).cloneRange();
                }
            }}
        >
            <TextColorIcon />
            <input type="color" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleColorChange} />
        </label>
        <div className="w-px h-5 bg-gray-600 mx-1"></div>
        <button onClick={() => applyStyle('insertUnorderedList')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.bulletList}><ListBulletIcon /></button>
        <button onClick={() => applyStyle('insertOrderedList')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.orderedList}><ListOrderedIcon /></button>
        <div className="w-px h-5 bg-gray-600 mx-1"></div>
        <button onClick={() => applyStyle('justifyLeft')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.alignLeft}><AlignLeftIcon /></button>
        <button onClick={() => applyStyle('justifyCenter')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.alignCenter}><AlignCenterIcon /></button>
        <button onClick={() => applyStyle('justifyRight')} className="p-1.5 hover:bg-gray-700 rounded" title={t.toolbar.alignRight}><AlignRightIcon /></button>
      </div>
    );

    const handleFieldUpdate = useCallback((section: keyof CVData, id: string | null, fieldName: string, value: string) => {
      setCvData(prev => {
        if (section === 'personalInfo') {
          return { ...prev, personalInfo: { ...prev.personalInfo, [fieldName]: value } };
        }
        if (section === 'summary') {
          return { ...prev, summary: value };
        }

        const currentSection = prev[section];
        if (Array.isArray(currentSection)) {
          const newSection = (currentSection as any[]).map(item => 
            item.id === id ? { ...item, [fieldName]: value } : item
          );
          return { ...prev, [section]: newSection };
        }
        return prev;
      });
    }, [setCvData]);

    const handleExportPDF = async () => {
        if (!previewRef.current) return;
        setIsExporting(true);
        hideToolbar();
        await new Promise(resolve => setTimeout(resolve, 100));

        try {
            const canvas = await html2canvas(previewRef.current, {
                scale: 2, useCORS: true, logging: false,
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
            pdf.addImage(imgData, 'PNG', 0, 0, pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight());
            pdf.save(`${cvData.personalInfo.fullName}_CV.pdf`);
        } catch (error) {
            console.error("Lỗi khi xuất PDF:", error);
            alert(t.exportError);
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-4 md:p-8">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-primary">{t.mainTitle}</h2>
                <div className="flex gap-4">
                     <button
                        onClick={handleExportPDF}
                        disabled={isExporting}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-white rounded-md hover:bg-primary transition-colors disabled:bg-gray-400"
                    >
                        {isExporting ? (<><Spinner className="w-5 h-5" /><span>{t.processing}</span></>) : (<><DownloadIcon className="w-5 h-5" /><span>{t.downloadPDF}</span></>)}
                    </button>
                </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
                {t.editHint}
            </p>

            <div className="overflow-auto max-h-[calc(100vh-250px)] border rounded-lg bg-gray-200 p-4">
                <div className="relative">
                    <EditingToolbar />
                    <CVPreview cvData={cvData} customization={customization} previewRef={previewRef} isEditable={true} onFieldUpdate={handleFieldUpdate} />
                </div>
            </div>
        </div>
    );
};