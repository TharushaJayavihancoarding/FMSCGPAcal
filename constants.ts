
import { Grade, Department } from './types';

export const GRADING_SCALE: Record<Grade, number> = {
  'A+': 4.00,
  'A': 4.00,
  'A-': 3.70,
  'B+': 3.30,
  'B': 3.00,
  'B-': 2.70,
  'C+': 2.30,
  'C': 2.00,
  'C-': 1.70,
  'D+': 1.30,
  'D': 1.00,
  'E': 0.00,
  'AB': 0.00
};

export const DEPARTMENTS: Department[] = [
  { id: 'acc', code: 'ACC', name: 'Accounting', requiredCredits: 126 },
  { id: 'bus', code: 'BUS', name: 'Business Administration', requiredCredits: 121 },
  { id: 'bec', code: 'BEC', name: 'Business Economics', requiredCredits: 120, hasSpecializations: true, specializations: ['BNK', 'DS', 'IEB'] },
  { id: 'com', code: 'COM', name: 'Commerce', requiredCredits: 124 },
  { id: 'dsc', code: 'DSC', name: 'Operations and Technology Management', requiredCredits: 124 },
  { id: 'ent', code: 'ENT', name: 'Entrepreneurship', requiredCredits: 129, hasSpecializations: true, specializations: ['BUS ENT', 'COR ENT'] },
  { id: 'emv', code: 'EMV', name: 'Real Estate Management and Valuation', requiredCredits: 120 },
  { id: 'fin', code: 'FIN', name: 'Finance', requiredCredits: 126 },
  { id: 'hrm', code: 'HRM', name: 'Human Resource Management', requiredCredits: 122 },
  { id: 'itc', code: 'ITC', name: 'Business Information Systems', requiredCredits: 127 },
  { id: 'mar', code: 'MAR', name: 'Marketing Management', requiredCredits: 123, hasSpecializations: true, specializations: ['Option 01', 'Option 02'] },
  { id: 'pub', code: 'PUB', name: 'Management (Public)', requiredCredits: 120 }
];
