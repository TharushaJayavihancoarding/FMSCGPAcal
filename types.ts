
export type Grade = 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'E' | 'AB';

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  grade?: Grade;
  year: number;
  semester: number;
  isElective?: boolean;
  electiveOptions?: { code: string; name: string; credits?: number }[];
  variant?: 'common' | 'pub' | 'com' | 'emv' | 'itc';
  specialization?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  requiredCredits: number;
  hasSpecializations?: boolean;
  specializations?: string[];
}
