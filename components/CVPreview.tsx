
import React, { useRef, useEffect } from 'react';
import type { CVData, CustomizationOptions, FontID, TemplateID } from '../types';

interface CVPreviewProps {
  cvData: CVData;
  customization: CustomizationOptions;
  previewRef: React.RefObject<HTMLDivElement>;
  isEditable?: boolean;
  onFieldUpdate?: (section: keyof CVData, id: string | null, fieldName: string, value: string) => void;
}

interface EditableFieldProps {
  isEditable?: boolean;
  html: string;
  onUpdate: (newHtml: string) => void;
  // FIX: Changed from `keyof JSX.IntrinsicElements` to `React.ElementType` to resolve "Cannot find namespace 'JSX'" error.
  as?: React.ElementType;
  [x:string]: any;
}

const EditableField: React.FC<EditableFieldProps> = ({ isEditable, html, onUpdate, as: Component = 'p', ...props }) => {
  const elementRef = useRef<HTMLElement>(null);

  const handleBlur = () => {
    if (elementRef.current) {
      const newHtml = elementRef.current.innerHTML;
      if (newHtml !== html) {
        onUpdate(newHtml);
      }
    }
  };
  
  if (!isEditable) {
    return <Component {...props} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return (
    <Component
      ref={elementRef}
      {...props}
      contentEditable
      suppressContentEditableWarning
      onBlur={handleBlur}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

const PhoneIcon = ({ className = 'w-4 h-4' }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>;
const EmailIcon = ({ className = 'w-4 h-4' }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>;
const AddressIcon = ({ className = 'w-4 h-4' }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>;
const LinkedInIcon = ({ className = 'w-4 h-4' }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className={className}><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/></svg>;
const GlobeIcon = ({ className = 'w-4 h-4' }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" /><path strokeLinecap="round" strokeLinejoin="round" d="M3.73 9h16.54M3.73 15h16.54M12 3v18" /><path strokeLinecap="round" strokeLinejoin="round" d="M4 12c0 4.418 2.686 8 6 8s6-3.582 6-8-2.686-8-6-8-6 3.582-6 8z" /></svg>;

interface TemplateProps {
    cvData: CVData;
    customization: CustomizationOptions;
    isEditable?: boolean;
    onFieldUpdate: (section: keyof CVData, id: string | null, fieldName: string, value: string) => void;
}

const fontClasses: Record<FontID, string> = {
    roboto: 'font-roboto', calibri: 'font-calibri', arial: 'font-arial',
    times: 'font-times', helvetica: 'font-helvetica', garamond: 'font-garamond',
};

const SectionTitle: React.FC<{ title: string; color: string; className?: string }> = ({ title, color, className = '' }) => (
    <h2 className={`text-lg font-bold uppercase tracking-wider border-b-2 pb-1 mb-3 ${className}`} style={{ color: color, borderColor: color }}>{title}</h2>
);
const SectionTitleMinimalist: React.FC<{ title: string; color: string; className?: string }> = ({ title, color, className = '' }) => (
    <h2 className={`text-sm font-bold uppercase tracking-widest mb-3 ${className}`} style={{ color }}>{title}</h2>
);

// FIX: Corrected the signature of the default `doUpdate` function to match `onFieldUpdate` prop type.
// This resolves numerous "Expected 0 arguments, but got 4" errors throughout the template components.
const doUpdate = (section: keyof CVData, id: string | null, fieldName: string, value: string) => {};

// TEMPLATES START
const TemplateProfessional: React.FC<TemplateProps> = ({ cvData, customization, isEditable, onFieldUpdate = doUpdate }) => {
    const { personalInfo, summary, experience, education, skills, certificates, projects } = cvData;
    const { color } = customization;

    return (
        <div className="p-8 bg-white text-gray-800">
            <header className="flex items-center justify-between mb-6 border-b pb-6" style={{ borderColor: 'lightgray' }}>
                <div>
                    <EditableField as="h1" className="text-4xl font-bold" style={{ color }} html={personalInfo.fullName} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'fullName', html)} />
                    <EditableField as="p" className="text-xl font-light text-gray-600 mt-1" html={personalInfo.position} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'position', html)} />
                    <div className="flex gap-x-4 gap-y-1 text-sm mt-4 text-gray-500 flex-wrap">
                        {personalInfo.phone && <EditableField as="span" html={personalInfo.phone} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'phone', html)} />}
                        {personalInfo.email && <span>•</span>}
                        {personalInfo.email && <EditableField as="span" html={personalInfo.email} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'email', html)} />}
                        {personalInfo.address && <span>•</span>}
                        {personalInfo.address && <EditableField as="span" html={personalInfo.address} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'address', html)} />}
                        {personalInfo.linkedin && <span>•</span>}
                        {personalInfo.linkedin && <EditableField as="span" html={personalInfo.linkedin} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'linkedin', html)} />}
                    </div>
                </div>
                {personalInfo.avatar && (<img src={personalInfo.avatar} alt="Avatar" className="w-32 h-32 rounded-full object-cover shadow-md flex-shrink-0" />)}
            </header>
            {summary && <section className="mb-6"><SectionTitle title="Tóm tắt" color={color} /><EditableField className="text-sm text-justify" html={summary} isEditable={isEditable} onUpdate={html => onFieldUpdate('summary', null, 'summary', html)}/></section>}
            {experience.length > 0 && <section className="mb-6"><SectionTitle title="Kinh nghiệm làm việc" color={color} />{experience.map(exp => (<div key={exp.id} className="mb-4"><div className="flex justify-between items-baseline"><EditableField as="h3" className="font-bold text-md" html={exp.jobTitle} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'jobTitle', html)} /><p className="text-sm font-light text-gray-600">{exp.startDate} - {exp.endDate}</p></div><div className="flex justify-between items-baseline mb-1"><EditableField as="p" className="text-md italic" html={exp.company} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'company', html)} /><EditableField as="p" className="text-sm font-light text-gray-600" html={exp.location} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'location', html)} /></div><EditableField as="div" className="text-sm mt-1 list-disc list-inside text-gray-700" html={exp.description} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'description', html)} /></div>))}</section>}
            {education.length > 0 && <section className="mb-6"><SectionTitle title="Học vấn" color={color} />{education.map(edu => (<div key={edu.id} className="mb-3"><div className="flex justify-between items-baseline"><EditableField as="h3" className="font-bold text-md" html={edu.degree} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'degree', html)} /><p className="text-sm font-light text-gray-600">{edu.startDate} - {edu.endDate}</p></div><EditableField as="p" className="text-md italic" html={edu.institution} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'institution', html)} />{edu.description && <EditableField as="div" className="text-sm mt-1 text-gray-600" html={edu.description} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'description', html)} />}</div>))}</section>}
            {skills.length > 0 && <section className="mb-6"><SectionTitle title="Kỹ năng" color={color} /><div className="flex flex-wrap gap-x-4 gap-y-2">{skills.map(skill => (<EditableField as="span" key={skill.id} className="text-sm" html={skill.name} isEditable={isEditable} onUpdate={html => onFieldUpdate('skills', skill.id, 'name', html)} />))}</div></section>}
            {projects.length > 0 && <section className="mb-6"><SectionTitle title="Dự án" color={color} />{projects.map(proj => (<div key={proj.id} className="mb-3"><EditableField as="h3" className="font-bold text-md" html={proj.name} isEditable={isEditable} onUpdate={html => onFieldUpdate('projects', proj.id, 'name', html)} /><EditableField as="div" className="text-sm mt-1" html={proj.description} isEditable={isEditable} onUpdate={html => onFieldUpdate('projects', proj.id, 'description', html)} />{proj.link && <EditableField as="a" href={proj.link} className="text-sm text-blue-600 hover:underline" html={proj.link} isEditable={isEditable} onUpdate={html => onFieldUpdate('projects', proj.id, 'link', html)} />}</div>))}</section>}
            {certificates.length > 0 && <section><SectionTitle title="Chứng chỉ" color={color} />{certificates.map(cert => (<div key={cert.id} className="mb-2"><EditableField as="p" className="text-sm" html={`${cert.name} - ${cert.issuer} (${cert.date})`} isEditable={isEditable} onUpdate={html => onFieldUpdate('certificates', cert.id, 'name', html)} /></div>))}</section>}
        </div>
    );
};
const TemplateModern: React.FC<TemplateProps> = ({ cvData, customization, isEditable, onFieldUpdate = doUpdate }) => {
    const { personalInfo, summary, experience, education, skills, certificates, projects } = cvData;
    const { color } = customization;

    return (
        <div className="bg-white">
            <style>{`.modern-sidebar { background-color: ${color}; }`}</style>
            <div className="flex min-h-[297mm]">
                <div className="w-1/3 modern-sidebar text-white p-6">
                    {personalInfo.avatar && <img src={personalInfo.avatar} alt="Avatar" className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border-4 border-white" />}
                    <EditableField as="h1" className="text-3xl font-bold text-center" html={personalInfo.fullName} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'fullName', html)} />
                    <EditableField as="p" className="text-lg font-light text-center mb-8" html={personalInfo.position} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'position', html)} />
                    
                    <h2 className="text-md font-semibold uppercase tracking-wider border-b border-white pb-1 mb-3">Liên hệ</h2>
                    <div className="space-y-2 text-sm">
                        {personalInfo.phone && <div className="flex items-center gap-2"><PhoneIcon /><EditableField as="span" html={personalInfo.phone} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'phone', html)} /></div>}
                        {personalInfo.email && <div className="flex items-center gap-2"><EmailIcon /><EditableField as="span" html={personalInfo.email} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'email', html)} /></div>}
                        {personalInfo.address && <div className="flex items-center gap-2"><AddressIcon /><EditableField as="span" html={personalInfo.address} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'address', html)} /></div>}
                        {personalInfo.linkedin && <div className="flex items-center gap-2"><LinkedInIcon /><EditableField as="span" html={personalInfo.linkedin} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'linkedin', html)} /></div>}
                    </div>

                    {skills.length > 0 && <div className="mt-8">
                        <h2 className="text-md font-semibold uppercase tracking-wider border-b border-white pb-1 mb-3">Kỹ năng</h2>
                        <ul className="list-disc list-inside space-y-1 text-sm">{skills.map(skill => <EditableField as="li" key={skill.id} html={skill.name} isEditable={isEditable} onUpdate={html => onFieldUpdate('skills', skill.id, 'name', html)} />)}</ul>
                    </div>}
                    
                    {education.length > 0 && <div className="mt-8">
                         <h2 className="text-md font-semibold uppercase tracking-wider border-b border-white pb-1 mb-3">Học vấn</h2>
                         <div className="space-y-3 text-sm">
                            {education.map(edu => (
                                <div key={edu.id}>
                                    <EditableField as="h3" className="font-bold" html={edu.degree} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'degree', html)} />
                                    <EditableField as="p" html={edu.institution} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'institution', html)} />
                                    <p>{edu.startDate} - {edu.endDate}</p>
                                </div>
                            ))}
                         </div>
                    </div>}
                </div>
                <div className="w-2/3 p-8">
                    {summary && <section className="mb-6"><SectionTitle title="Tóm tắt" color={color} /><EditableField className="text-sm" html={summary} isEditable={isEditable} onUpdate={html => onFieldUpdate('summary', null, 'summary', html)}/></section>}
                    {experience.length > 0 && <section className="mb-6"><SectionTitle title="Kinh nghiệm" color={color} />
                        <div className="space-y-4">
                            {experience.map(exp => (<div key={exp.id}><div className="flex justify-between items-baseline"><EditableField as="h3" className="font-bold text-md" html={exp.jobTitle} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'jobTitle', html)} /><p className="text-sm font-light text-gray-600">{exp.startDate} - {exp.endDate}</p></div><div className="flex justify-between items-baseline mb-1"><EditableField as="p" className="text-md italic" html={exp.company} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'company', html)} /><EditableField as="p" className="text-sm font-light text-gray-600" html={exp.location} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'location', html)} /></div><EditableField as="div" className="text-sm mt-1" html={exp.description} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'description', html)} /></div>))}
                        </div>
                    </section>}
                    {projects.length > 0 && <section className="mb-6"><SectionTitle title="Dự án" color={color} />
                        <div className="space-y-3">
                            {projects.map(proj => (<div key={proj.id}><EditableField as="h3" className="font-bold text-md" html={proj.name} isEditable={isEditable} onUpdate={html => onFieldUpdate('projects', proj.id, 'name', html)} /><EditableField as="div" className="text-sm mt-1" html={proj.description} isEditable={isEditable} onUpdate={html => onFieldUpdate('projects', proj.id, 'description', html)} />{proj.link && <EditableField as="a" href={proj.link} className="text-sm text-blue-600 hover:underline" html={proj.link} isEditable={isEditable} onUpdate={html => onFieldUpdate('projects', proj.id, 'link', html)} />}</div>))}
                        </div>
                    </section>}
                    {certificates.length > 0 && <section><SectionTitle title="Chứng chỉ" color={color} />
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            {certificates.map(cert => (<EditableField as="li" key={cert.id} html={`${cert.name} - ${cert.issuer} (${cert.date})`} isEditable={isEditable} onUpdate={html => onFieldUpdate('certificates', cert.id, 'name', html)} />))}
                        </ul>
                    </section>}
                </div>
            </div>
        </div>
    );
};
const TemplateElegant: React.FC<TemplateProps> = ({ cvData, customization, isEditable, onFieldUpdate = doUpdate }) => {
    const { personalInfo, summary, experience, education, skills, certificates } = cvData;
    const { color } = customization;

    return (
        <div className="p-8 bg-white text-gray-700">
            <header className="text-center mb-8">
                <EditableField as="h1" className="text-4xl font-serif tracking-wider" html={personalInfo.fullName} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'fullName', html)} />
                <div className="w-24 h-px bg-gray-300 mx-auto my-3"></div>
                <EditableField as="p" className="text-lg" html={personalInfo.position} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'position', html)} />
            </header>
            <div className="grid grid-cols-12 gap-x-8">
                <div className="col-span-4 border-r pr-8">
                    {personalInfo.avatar && <img src={personalInfo.avatar} alt="Avatar" className="w-full rounded mb-6" />}
                    <SectionTitleMinimalist title="Liên hệ" color={color} className="font-serif" />
                    <div className="space-y-2 text-sm">
                        {personalInfo.phone && <EditableField as="p" html={`<b>P:</b> ${personalInfo.phone}`} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'phone', html)} />}
                        {personalInfo.email && <EditableField as="p" html={`<b>E:</b> ${personalInfo.email}`} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'email', html)} />}
                        {personalInfo.address && <EditableField as="p" html={`<b>A:</b> ${personalInfo.address}`} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'address', html)} />}
                    </div>
                    {education.length > 0 && <div className="mt-6">
                        <SectionTitleMinimalist title="Học vấn" color={color} className="font-serif" />
                        <div className="space-y-3 text-sm">{education.map(edu => <div key={edu.id}><EditableField as="h3" className="font-bold" html={edu.degree} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'degree', html)} /><EditableField as="p" html={edu.institution} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'institution', html)} /></div>)}</div>
                    </div>}
                    {skills.length > 0 && <div className="mt-6">
                        <SectionTitleMinimalist title="Kỹ năng" color={color} className="font-serif" />
                        <ul className="list-none space-y-1 text-sm">{skills.map(s => <EditableField as="li" key={s.id} html={s.name} isEditable={isEditable} onUpdate={html => onFieldUpdate('skills', s.id, 'name', html)} />)}</ul>
                    </div>}
                </div>
                <div className="col-span-8">
                    {summary && <section className="mb-6"><SectionTitleMinimalist title="Tóm tắt" color={color} className="font-serif" /><EditableField className="text-sm" html={summary} isEditable={isEditable} onUpdate={html => onFieldUpdate('summary', null, 'summary', html)}/></section>}
                    {experience.length > 0 && <section className="mb-6"><SectionTitleMinimalist title="Kinh nghiệm" color={color} className="font-serif" />
                        <div className="space-y-4">
                            {experience.map(exp => (<div key={exp.id}><EditableField as="h3" className="font-bold text-md" html={exp.jobTitle} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'jobTitle', html)} /><div className="text-sm italic mb-1"><EditableField as="span" html={exp.company} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'company', html)} /> | <span>{exp.startDate} - {exp.endDate}</span></div><EditableField as="div" className="text-sm" html={exp.description} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'description', html)} /></div>))}
                        </div>
                    </section>}
                     {certificates.length > 0 && <section><SectionTitleMinimalist title="Chứng chỉ" color={color} className="font-serif" />
                        <ul className="list-disc list-inside space-y-1 text-sm">{certificates.map(c => <EditableField as="li" key={c.id} html={`${c.name} - ${c.issuer}`} isEditable={isEditable} onUpdate={html => onFieldUpdate('certificates', c.id, 'name', html)} />)}</ul>
                    </section>}
                </div>
            </div>
        </div>
    );
};
const TemplateCorporate: React.FC<TemplateProps> = ({ cvData, customization, isEditable, onFieldUpdate = doUpdate }) => {
    const { personalInfo, summary, experience, education, skills } = cvData;
    const { color } = customization;

    return (
        <div className="bg-white">
            <header className="p-8 text-white" style={{ backgroundColor: color }}>
                <div className="flex justify-between items-center">
                    <div>
                        <EditableField as="h1" className="text-4xl font-bold" html={personalInfo.fullName} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'fullName', html)} />
                        <EditableField as="p" className="text-xl font-light" html={personalInfo.position} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'position', html)} />
                    </div>
                     {personalInfo.avatar && <img src={personalInfo.avatar} alt="Avatar" className="w-24 h-24 rounded-full object-cover border-4 border-white" />}
                </div>
            </header>
            <div className="p-8 grid grid-cols-12 gap-8">
                <div className="col-span-4">
                    <h3 className="font-bold text-gray-600 tracking-wider uppercase mb-3">Thông tin</h3>
                    <div className="space-y-2 text-sm text-gray-800">
                        {personalInfo.phone && <EditableField as="p" html={personalInfo.phone} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'phone', html)} />}
                        {personalInfo.email && <EditableField as="p" html={personalInfo.email} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'email', html)} />}
                        {personalInfo.address && <EditableField as="p" html={personalInfo.address} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'address', html)} />}
                        {personalInfo.linkedin && <EditableField as="p" html={personalInfo.linkedin} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'linkedin', html)} />}
                    </div>
                    {skills.length > 0 && <div className="mt-6">
                        <h3 className="font-bold text-gray-600 tracking-wider uppercase mb-3">Kỹ năng</h3>
                        <ul className="list-disc list-inside text-sm space-y-1">{skills.map(s => <EditableField as="li" key={s.id} html={s.name} isEditable={isEditable} onUpdate={html => onFieldUpdate('skills', s.id, 'name', html)} />)}</ul>
                    </div>}
                </div>
                <div className="col-span-8">
                    {summary && <section className="mb-6"><h3 className="font-bold text-gray-600 tracking-wider uppercase mb-2">Tóm tắt</h3><EditableField className="text-sm" html={summary} isEditable={isEditable} onUpdate={html => onFieldUpdate('summary', null, 'summary', html)}/></section>}
                    {experience.length > 0 && <section className="mb-6"><h3 className="font-bold text-gray-600 tracking-wider uppercase mb-2">Kinh nghiệm</h3>
                        <div className="space-y-4">
                            {experience.map(exp => (<div key={exp.id} className="border-l-2 pl-4" style={{borderColor: color}}><EditableField as="h4" className="font-bold" html={exp.jobTitle} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'jobTitle', html)} /><div className="text-sm text-gray-600 mb-1"><EditableField as="span" html={exp.company} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'company', html)} /> | <span>{exp.startDate} - {exp.endDate}</span></div><EditableField as="div" className="text-sm" html={exp.description} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'description', html)} /></div>))}
                        </div>
                    </section>}
                     {education.length > 0 && <section><h3 className="font-bold text-gray-600 tracking-wider uppercase mb-2">Học vấn</h3>
                        <div className="space-y-3">
                            {education.map(edu => (<div key={edu.id} className="border-l-2 pl-4" style={{borderColor: color}}><EditableField as="h4" className="font-bold" html={edu.degree} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'degree', html)} /><EditableField as="p" className="text-sm text-gray-600" html={edu.institution} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'institution', html)} /></div>))}
                        </div>
                    </section>}
                </div>
            </div>
        </div>
    );
};
const TemplateCorporateBlue: React.FC<TemplateProps> = ({ cvData, customization, isEditable, onFieldUpdate = doUpdate }) => {
    const { personalInfo, summary, experience, education, skills, projects } = cvData;
    const color = customization.color;

    return (
        <div className="bg-white">
            <div className="flex min-h-[297mm]">
                <div className="w-1/3 bg-gray-100 p-6">
                    {personalInfo.avatar && <img src={personalInfo.avatar} alt="Avatar" className="w-32 h-32 rounded-full object-cover mx-auto mb-6" />}
                    <SectionTitle title="Liên hệ" color={color} />
                    <div className="space-y-2 text-sm">
                        {personalInfo.phone && <div className="flex items-center gap-2"><PhoneIcon /><EditableField as="span" html={personalInfo.phone} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'phone', html)} /></div>}
                        {personalInfo.email && <div className="flex items-center gap-2"><EmailIcon /><EditableField as="span" html={personalInfo.email} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'email', html)} /></div>}
                        {personalInfo.address && <div className="flex items-center gap-2"><AddressIcon /><EditableField as="span" html={personalInfo.address} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'address', html)} /></div>}
                    </div>
                     {education.length > 0 && <div className="mt-6"><SectionTitle title="Học vấn" color={color} />
                        <div className="space-y-3 text-sm">{education.map(edu => <div key={edu.id}><EditableField as="h3" className="font-bold" html={edu.degree} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'degree', html)} /><EditableField as="p" html={edu.institution} isEditable={isEditable} onUpdate={html => onFieldUpdate('education', edu.id, 'institution', html)} /></div>)}</div>
                    </div>}
                     {skills.length > 0 && <div className="mt-6"><SectionTitle title="Kỹ năng" color={color} />
                        <ul className="text-sm space-y-1">{skills.map(s => <EditableField as="li" key={s.id} html={s.name} isEditable={isEditable} onUpdate={html => onFieldUpdate('skills', s.id, 'name', html)} />)}</ul>
                    </div>}
                </div>
                <div className="w-2/3 p-8">
                    <header className="mb-6">
                        <EditableField as="h1" className="text-4xl font-bold" style={{ color }} html={personalInfo.fullName} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'fullName', html)} />
                        <EditableField as="p" className="text-xl text-gray-600" html={personalInfo.position} isEditable={isEditable} onUpdate={html => onFieldUpdate('personalInfo', null, 'position', html)} />
                    </header>
                    {summary && <section className="mb-6"><EditableField className="text-sm" html={summary} isEditable={isEditable} onUpdate={html => onFieldUpdate('summary', null, 'summary', html)}/></section>}
                    {experience.length > 0 && <section className="mb-6"><SectionTitle title="Kinh nghiệm" color={color} />
                        <div className="space-y-4">
                            {experience.map(exp => (<div key={exp.id}><EditableField as="h3" className="font-bold text-md" html={exp.jobTitle} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'jobTitle', html)} /><div className="text-sm text-gray-500 mb-1"><EditableField as="span" html={exp.company} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'company', html)} /> | <span>{exp.startDate} - {exp.endDate}</span></div><EditableField as="div" className="text-sm" html={exp.description} isEditable={isEditable} onUpdate={html => onFieldUpdate('experience', exp.id, 'description', html)} /></div>))}
                        </div>
                    </section>}
                </div>
            </div>
        </div>
    );
};
// TEMPLATES END


const templates: Record<TemplateID, React.FC<TemplateProps>> = {
    professional: TemplateProfessional,
    modern: TemplateModern,
    elegant: TemplateElegant,
    corporate: TemplateCorporate,
    'corporate-blue': TemplateCorporateBlue,
};

export const CVPreview: React.FC<CVPreviewProps> = ({ cvData, customization, previewRef, isEditable, onFieldUpdate }) => {
    const SelectedTemplate = templates[customization.template] || TemplateProfessional;

    return (
        <div
            ref={previewRef}
            className={`w-[210mm] min-h-[297mm] mx-auto bg-white shadow-lg overflow-hidden ${fontClasses[customization.font]}`}
            id="cv-preview"
        >
            <SelectedTemplate
                cvData={cvData}
                customization={customization}
                isEditable={isEditable}
                onFieldUpdate={onFieldUpdate || doUpdate}
            />
        </div>
    );
};
