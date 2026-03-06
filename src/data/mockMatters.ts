import { Matter, TimeEntry, CalendarEvent } from '../types';

export const mockMatters: Matter[] = [
  {
    id: 'matter-1',
    clientName: 'Apex Manufacturing',
    opponentName: 'Delta Steel',
    practiceArea: 'Commercial Litigation',
    phase: 'discovery',
    budget: 500000,
    wip: 210000,
    writeOffs: 30000,
    billingRates: {
      partner: 650,
      associate: 400,
      paralegal: 150
    },
    team: ['staff-1', 'staff-2', 'staff-3'],
    taskAllocation: {
      research: 25,
      depositions: 45,
      drafting: 20,
      strategy: 10
    },
    createdAt: new Date('2024-01-15')
  }
];

export const mockTimeEntries: TimeEntry[] = [
  {
    id: 'time-1',
    staffId: 'staff-2',
    staffName: 'Rivera',
    staffRole: 'Associate',
    matterId: 'matter-1',
    hours: 2.4,
    description: 'Legal research - discovery issues',
    warnings: []
  },
  {
    id: 'time-2',
    staffId: 'staff-2',
    staffName: 'Rivera',
    staffRole: 'Associate',
    matterId: 'matter-1',
    hours: 1.8,
    description: 'Draft deposition outline',
    warnings: []
  },
  {
    id: 'time-3',
    staffId: 'staff-2',
    staffName: 'Rivera',
    staffRole: 'Associate',
    matterId: 'matter-1',
    hours: 0.6,
    description: 'Client email correspondence',
    warnings: ['Block billing']
  },
  {
    id: 'time-4',
    staffId: 'staff-3',
    staffName: 'Morgan',
    staffRole: 'Paralegal',
    matterId: 'matter-1',
    hours: 3.2,
    description: 'Document review - production set 4',
    warnings: []
  },
  {
    id: 'time-5',
    staffId: 'staff-3',
    staffName: 'Morgan',
    staffRole: 'Paralegal',
    matterId: 'matter-1',
    hours: 1.1,
    description: 'Exhibit preparation',
    warnings: []
  },
  {
    id: 'time-6',
    staffId: 'staff-1',
    staffName: 'Chen',
    staffRole: 'Partner',
    matterId: 'matter-1',
    hours: 1.5,
    description: 'Strategy meeting with team',
    warnings: ['Two attorneys at meeting']
  }
];

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: 'event-1',
    matterId: 'matter-1',
    title: 'Motion to Compel Due',
    date: new Date('2024-05-12'),
    type: 'deadline',
    urgent: true
  },
  {
    id: 'event-2',
    matterId: 'matter-1',
    title: 'Deposition - CEO',
    date: new Date('2024-05-18'),
    type: 'deposition',
    urgent: false
  },
  {
    id: 'event-3',
    matterId: 'matter-1',
    title: 'Discovery Deadline',
    date: new Date('2024-05-24'),
    type: 'deadline',
    urgent: true
  },
  {
    id: 'event-4',
    matterId: 'matter-1',
    title: 'Summary Judgment',
    date: new Date('2024-06-10'),
    type: 'hearing',
    urgent: false
  },
  {
    id: 'event-5',
    matterId: 'matter-1',
    title: 'Expert Report Due',
    date: new Date('2024-05-30'),
    type: 'deadline',
    urgent: false
  }
];
