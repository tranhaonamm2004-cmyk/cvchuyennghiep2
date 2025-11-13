
import React from 'react';

export const UploadIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
  </svg>
);

export const AiIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
  </svg>
);

export const DownloadIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
);

export const TrashIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.033-2.134H8.033c-1.12 0-2.033.954-2.033 2.134v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
);

export const PlusIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

export const Spinner = ({ className = 'w-5 h-5' }: { className?: string }) => (
    <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const BoldIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M8.625 5.25a.375.375 0 0 0-.375.375v3.375c0 .207.168.375.375.375h.5c1.036 0 1.875.84 1.875 1.875s-.84 1.875-1.875 1.875h-.5a.375.375 0 0 0-.375.375v3.375c0 .207.168.375.375.375h2.625a3.75 3.75 0 0 0 3.75-3.75V9a3.75 3.75 0 0 0-3.75-3.75H8.625Z" />
        <path fillRule="evenodd" d="M5.625 3a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 5.625 21h12.75A2.25 2.25 0 0 0 20.625 18.75V5.25A2.25 2.25 0 0 0 18.375 3H5.625ZM4.5 5.25A.75.75 0 0 1 5.25 4.5h3.375A2.25 2.25 0 0 1 11.25 6.75v1.5a2.25 2.25 0 0 1-2.25 2.25H8.25v.75h.75a2.25 2.25 0 0 1 2.25 2.25v1.5A2.25 2.25 0 0 1 9 17.25H5.25a.75.75 0 0 1-.75-.75V5.25Z" clipRule="evenodd" />
    </svg>
);

export const ItalicIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M5.625 3a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 5.625 21h12.75A2.25 2.25 0 0 0 20.625 18.75V5.25A2.25 2.25 0 0 0 18.375 3H5.625ZM9.22 6.53a.75.75 0 0 1 .75-.06l.07.06L12 8.5h3a.75.75 0 0 1 0 1.5h-2.53l-1.97 7.47a.75.75 0 0 1-1.42-.38l-.06-.07L11.02 10H9a.75.75 0 0 1 0-1.5h2.53L9.56 6.53a.75.75 0 0 1-.34-.94Z" clipRule="evenodd" />
    </svg>
);

export const TextColorIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12.75 15.625a.625.625 0 0 1 0-1.25h8.5a.625.625 0 0 1 0 1.25h-8.5Z" />
        <path fillRule="evenodd" d="M12 3a.75.75 0 0 1 .75.75v9.19l4.72-4.72a.75.75 0 1 1 1.06 1.06l-6 6a.75.75 0 0 1-1.06 0l-6-6a.75.75 0 0 1 1.06-1.06l4.72 4.72V3.75A.75.75 0 0 1 12 3Z" clipRule="evenodd" />
        <path d="M3.375 19.125a.625.625 0 0 1 0-1.25h17.25a.625.625 0 0 1 0 1.25H3.375Z" />
    </svg>
);

export const UnderlineIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 15.5c3.03 0 5.5-2.47 5.5-5.5V3h-2.5v7c0 1.65-1.35 3-3 3s-3-1.35-3-3V3H6.5v7c0 3.03 2.47 5.5 5.5 5.5zM5 19v2h14v-2H5z" />
    </svg>
);

export const StrikethroughIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M10 19h4v-3h-4v3zM5 4v3h5v3h4V7h5V4H5zM3 14h18v-2H3v2z" />
    </svg>
);

export const ListBulletIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM4 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM4 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4 1h12a1 1 0 1 0 0-2H8a1 1 0 1 0 0 2zm0-6h12a1 1 0 1 0 0-2H8a1 1 0 1 0 0 2zm0-6h12a1 1 0 1 0 0-2H8a1 1 0 1 0 0 2z" />
    </svg>
);

export const ListOrderedIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M8 17h12a1 1 0 1 0 0-2H8a1 1 0 1 0 0 2zm0-6h12a1 1 0 1 0 0-2H8a1 1 0 1 0 0 2zm0-6h12a1 1 0 1 0 0-2H8a1 1 0 1 0 0 2zM4.5 4H3v1h1V4.5zm-1 0V4h1.5v1.5H3V5zm0 7H3v1h1v-1H3.5zm.5 1h-1v1H4v-1zm-1.5 1.5V12H3v1.5h1.5v-1H4v1zm-1 4.5H3V18h1.5v1.5h-1V19h1v1H3v-1.5z" />
    </svg>
);

export const AlignLeftIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M3 3h18v2H3V3zm0 4h12v2H3V7zm0 4h18v2H3v-2zm0 4h12v2H3v-2zm0 4h18v2H3v-2z" />
    </svg>
);

export const AlignCenterIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M3 3h18v2H3V3zm4 4h10v2H7V7zm-4 4h18v2H3v-2zm4 4h10v2H7v-2zm-4 4h18v2H3v-2z" />
    </svg>
);

export const AlignRightIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M3 3h18v2H3V3zm6 4h12v2H9V7zm-6 4h18v2H3v-2zm6 4h12v2H9v-2zm-6 4h18v2H3v-2z" />
    </svg>
);

export const UndoIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.38 11.23 17.27 8 12.5 8z" />
    </svg>
);

export const RedoIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.77 0-8.88 3.23-9.81 7.5l-2.37.78C.62 11.23 4.73 8 9.5 8c1.97 0 3.74.73 5.12 1.88L18 6v9h-9l3.62-3.62z" />
    </svg>
);
