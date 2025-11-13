
export interface PersonalInfo {
  fullName: string;
  position: string;
  phone: string;
  email: string;
  address: string;
  linkedin: string;
  avatar: string; // base64 string
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate:string;
  isCurrent: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  attachment?: string; // base64 string for the image
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link: string;
}

export interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  certificates: Certificate[];
  projects: Project[];
}

export type TemplateID =
  | 'professional'
  | 'modern'
  | 'elegant'
  | 'corporate'
  | 'corporate-blue';

export type FontID = 'roboto' | 'calibri' | 'arial' | 'times' | 'helvetica' | 'garamond';


export interface CustomizationOptions {
  template: TemplateID;
  color: string;
  font: FontID;
}
