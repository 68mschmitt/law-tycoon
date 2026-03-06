import { TutorialStep } from '../types';

export const tutorialSteps: TutorialStep[] = [
  {
    id: 'welcome',
    title: 'WELCOME TO LAW FIRM TYCOON',
    description: 'Build and manage your own law firm! Handle cases, hire staff, and grow your reputation.',
    position: 'center'
  },
  {
    id: 'topbar',
    title: 'FIRM DASHBOARD',
    description: 'Track your firm\'s health here: Cash, Work-in-Progress (WIP), Accounts Receivable (A/R), Reputation, and Compliance Risk.',
    highlightSelector: '[data-tutorial="topbar"]',
    position: 'bottom'
  },
  {
    id: 'time-control',
    title: 'TIME CONTROL',
    description: 'Control the flow of time! Pause to plan, or speed up to see results faster. Use 1x, 2x, or 3x speed.',
    highlightSelector: '[data-tutorial="time-control"]',
    position: 'bottom'
  },
  {
    id: 'navigation',
    title: 'NAVIGATION PANEL',
    description: 'Switch between different views: Client Intake, Active Matters, Calendar, Recruiting, and Compliance.',
    highlightSelector: '[data-tutorial="navigation"]',
    position: 'right'
  },
  {
    id: 'intake',
    title: 'CLIENT INTAKE',
    description: 'New clients appear here. Review their cases, check for conflicts, and decide whether to take them on.',
    highlightSelector: '[data-tutorial="main-view"]',
    position: 'left'
  },
  {
    id: 'matters',
    title: 'MANAGING MATTERS',
    description: 'Each case progresses through phases: Intake > Conflicts > Engaged > Discovery > Motions > Trial > Resolved.',
    position: 'center'
  },
  {
    id: 'final',
    title: 'READY TO BEGIN!',
    description: 'Accept clients, manage your team, track time, bill clients, and grow your firm. Good luck, Counsel!',
    position: 'center'
  }
];
