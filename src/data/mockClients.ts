import { Client, Candidate } from '../types';

export const mockClients: Client[] = [
  {
    id: 'client-1',
    name: 'Apex Manufacturing',
    matterType: 'Contract Dispute',
    estimatedValue: 150000,
    risk: 'Medium',
    description: 'Breach of supply agreement with Delta Steel'
  },
  {
    id: 'client-2',
    name: 'Jane Carter',
    matterType: 'Employment Claim',
    estimatedValue: 45000,
    risk: 'Low',
    description: 'Wrongful termination claim against former employer'
  },
  {
    id: 'client-3',
    name: 'Titan Insurance',
    matterType: 'Coverage Litigation',
    estimatedValue: 320000,
    risk: 'High',
    description: 'Dispute over policy coverage limits - strict OCGs'
  },
  {
    id: 'client-4',
    name: 'Marcus Reynolds',
    matterType: 'Personal Injury',
    estimatedValue: 85000,
    risk: 'Medium',
    description: 'Slip and fall at commercial property'
  },
  {
    id: 'client-5',
    name: 'Greenfield Properties',
    matterType: 'Real Estate Dispute',
    estimatedValue: 200000,
    risk: 'Low',
    description: 'Commercial lease breach by tenant'
  },
  {
    id: 'client-6',
    name: 'TechStart Inc',
    matterType: 'IP Infringement',
    estimatedValue: 450000,
    risk: 'High',
    description: 'Patent infringement claim - complex technical issues'
  },
  {
    id: 'client-7',
    name: 'Harbor Logistics',
    matterType: 'Contract Negotiation',
    estimatedValue: 35000,
    risk: 'Low',
    description: 'New vendor agreement review and negotiation'
  },
  {
    id: 'client-8',
    name: 'Sarah Mitchell',
    matterType: 'Discrimination Claim',
    estimatedValue: 95000,
    risk: 'Medium',
    description: 'Age discrimination in hiring practices'
  }
];

export const mockCandidates: Candidate[] = [
  {
    id: 'cand-1',
    name: 'Sarah Patel',
    school: 'Harvard Law',
    role: 'Associate',
    skill: 90,
    efficiency: 75,
    salary: 195000,
    specialization: 'Litigation'
  },
  {
    id: 'cand-2',
    name: 'Kevin Moore',
    school: 'State University',
    role: 'Associate',
    skill: 65,
    efficiency: 90,
    salary: 125000,
    specialization: 'Corporate'
  },
  {
    id: 'cand-3',
    name: 'Laura Kim',
    school: 'Paralegal Certificate',
    role: 'Paralegal',
    skill: 80,
    efficiency: 95,
    salary: 65000,
    specialization: 'Document Review'
  },
  {
    id: 'cand-4',
    name: 'James Chen',
    school: 'Yale Law',
    role: 'Partner',
    skill: 95,
    efficiency: 70,
    salary: 350000,
    specialization: 'IP Litigation'
  },
  {
    id: 'cand-5',
    name: 'Maria Santos',
    school: 'Georgetown',
    role: 'Associate',
    skill: 78,
    efficiency: 82,
    salary: 155000,
    specialization: 'Employment Law'
  }
];

export function getValueDisplay(value: number): string {
  if (value >= 300000) return '$$$$';
  if (value >= 150000) return '$$$';
  if (value >= 50000) return '$$';
  return '$';
}
