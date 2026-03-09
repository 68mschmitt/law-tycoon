import { DemoClient, DemoTutorialStep } from '../types';

export const demoClients: DemoClient[] = [
  // Client 1: "The Gimme" - Teach basic accept flow
  {
    id: 'demo-1',
    name: 'Greenfield Properties LLC',
    matterType: 'Commercial Lease Dispute',
    estimatedValue: 45000,
    risk: 'Low',
    description: 'Tenant hasn\'t paid rent in 3 months. We have documentation of every missed payment.',
    // Demo metadata
    teachingPurpose: 'Teach basic accept flow, build confidence',
    correctAnswer: 'accept',
    phase: 'guided',
    redFlags: [],
    hiddenAttributes: {
      caseStrength: 95,
      paymentReliability: 'high',
      complexity: 'low',
      reputationImpact: 2
    },
    feedbackText: {
      accept: {
        title: 'CASE ACCEPTED',
        outcome: 'good',
        message: 'Greenfield Properties LLC retained the firm.',
        details: [
          { label: 'Projected Revenue', value: '$45,000' },
          { label: 'Case Strength', value: '95%', bar: 95 },
          { label: 'Payment Risk', value: 'Low' },
          { label: 'Firm Reputation', value: '+2' }
        ],
        tip: 'Clients with documentation and clear claims are usually safe bets.'
      },
      decline: {
        title: 'CASE DECLINED',
        outcome: 'missed',
        message: 'Greenfield Properties found another firm.',
        details: [
          { label: 'Lost Revenue', value: '$45,000' },
          { label: 'Case Strength', value: '95%', bar: 95 },
          { label: 'Risk Level', value: 'Very Low' }
        ],
        tip: 'This was a strong case with minimal risk. You left money on the table.'
      }
    },
    points: { accept: 15, decline: 5 }
  },

  // Client 2: "The Red Flag" - Teach basic decline flow
  {
    id: 'demo-2',
    name: 'Mark Feldman',
    matterType: 'Wrongful Termination',
    estimatedValue: 60000,
    risk: 'High',
    description: 'They fired me for NO REASON. I want to sue them for everything. My friend says I could get millions.',
    teachingPurpose: 'Teach basic decline flow, introduce red flag recognition',
    correctAnswer: 'decline',
    phase: 'guided',
    redFlags: ['NO REASON', 'millions'],
    hiddenAttributes: {
      caseStrength: 25,
      paymentReliability: 'low',
      complexity: 'medium',
      reputationImpact: -3
    },
    feedbackText: {
      accept: {
        title: 'CASE ACCEPTED',
        outcome: 'bad',
        message: 'Mark Feldman retained the firm... this could be trouble.',
        details: [
          { label: 'Case Strength', value: '25%', bar: 25 },
          { label: 'Likely Outcome', value: 'Case dismissed' },
          { label: 'Billing Risk', value: 'Client will dispute fees' },
          { label: 'Time Wasted', value: '~40 hours' }
        ],
        tip: 'Clients with unrealistic expectations and emotional language often lead to billing disputes and weak cases.'
      },
      decline: {
        title: 'CASE DECLINED',
        outcome: 'good',
        message: 'Mark Feldman retained another firm.',
        details: [
          { label: 'Case Strength', value: '25%', bar: 25 },
          { label: 'Likely Outcome', value: 'Case dismissed in court' },
          { label: 'Problems Avoided', value: 'Billing disputes, wasted time' }
        ],
        tip: 'A declined case can\'t hurt you. A bad case can sink a small firm.'
      }
    },
    points: { accept: -10, decline: 15 }
  },

  // Client 3: "The Judgment Call" - First real player choice
  {
    id: 'demo-3',
    name: 'Harbor Logistics Inc.',
    matterType: 'Contract Dispute',
    estimatedValue: 65000,
    risk: 'Medium',
    description: 'Vendor delivered late, costing us a major contract. We want to recover losses but need to move quickly - statute of limitations issue.',
    teachingPurpose: 'First real player choice - introduce ambiguity',
    correctAnswer: 'accept',
    phase: 'supported',
    redFlags: [],
    hiddenAttributes: {
      caseStrength: 70,
      paymentReliability: 'high',
      complexity: 'high',
      reputationImpact: 3
    },
    hint: {
      positives: [
        'Corporate client (reliable payment)',
        'Clear damages claim',
        'Good revenue potential'
      ],
      concerns: [
        'Medium risk (statute of limitations)',
        'Will require fast turnaround'
      ],
      verdict: 'Reasonable case, but requires capacity.'
    },
    feedbackText: {
      accept: {
        title: 'CASE ACCEPTED',
        outcome: 'good',
        message: 'Harbor Logistics Inc. retained the firm.',
        details: [
          { label: 'Projected Revenue', value: '$65,000' },
          { label: 'Case Strength', value: '70%', bar: 70 },
          { label: 'Time Pressure', value: 'High (but manageable)' },
          { label: 'Firm Reputation', value: '+3' }
        ],
        tip: 'Corporate clients with clear claims are worth the extra effort.'
      },
      decline: {
        title: 'CASE DECLINED',
        outcome: 'missed',
        message: 'Harbor Logistics found another firm.',
        details: [
          { label: 'Lost Revenue', value: '$65,000' },
          { label: 'Case Strength', value: '70%', bar: 70 },
          { label: 'Risk Level', value: 'Manageable' }
        ],
        tip: 'This was a solid case. The time pressure was real but not disqualifying. (Not wrong, but you left money on the table.)'
      }
    },
    points: { accept: 15, decline: 5 }
  },

  // Client 4: "The Hidden Conflict" - Introduce conflict mechanic
  {
    id: 'demo-4',
    name: 'Delta Steel Corp.',
    matterType: 'Breach of Contract',
    estimatedValue: 120000,
    risk: 'Medium',
    description: 'Our supplier Apex Manufacturing failed to deliver materials on time, causing major production delays.',
    teachingPurpose: 'Introduce conflict of interest mechanic',
    correctAnswer: 'decline',
    phase: 'supported',
    redFlags: [],
    hasConflict: true,
    conflictDetails: {
      conflictingParty: 'Apex Manufacturing',
      reason: 'Greenfield Properties (your first client) has a dispute involving the same company.',
      isWaivable: true
    },
    hiddenAttributes: {
      caseStrength: 80,
      paymentReliability: 'high',
      complexity: 'medium',
      reputationImpact: 4
    },
    feedbackText: {
      accept: {
        title: 'COMPLIANCE WARNING',
        outcome: 'bad',
        message: 'You took the case despite the conflict.',
        details: [
          { label: 'Revenue', value: '$120,000' },
          { label: 'Compliance Risk', value: 'HIGH (was Low)' },
          { label: 'Bar Investigation', value: 'Possible' }
        ],
        tip: 'This decision may cost you more than the case is worth.'
      },
      decline: {
        title: 'CONFLICT AVOIDED',
        outcome: 'good',
        message: 'You declined Delta Steel to protect the firm.',
        details: [
          { label: 'Lost Revenue', value: '$120,000' },
          { label: 'Ethics Risk', value: 'None' },
          { label: 'Compliance Status', value: 'Clean' }
        ],
        tip: 'Sometimes the most profitable case is the one you don\'t take.'
      },
      waive: {
        title: 'CONFLICT WAIVED',
        outcome: 'neutral',
        message: 'Both clients provided written consent.',
        details: [
          { label: 'Revenue', value: '$120,000' },
          { label: 'Ethics Risk', value: 'Managed' },
          { label: 'Extra Work', value: 'Consent documentation' }
        ],
        tip: 'Waiver is the ethical path when both clients truly consent.'
      }
    },
    points: { accept: -20, decline: 15, waive: 10 }
  },

  // Client 5: "The Too-Good Deal" - Test learned skills
  {
    id: 'demo-5',
    name: 'Titan Insurance Group',
    matterType: 'Coverage Litigation',
    estimatedValue: 150000,
    risk: 'High',
    description: 'Multi-million dollar coverage dispute. We need aggressive representation. We have strict outside counsel guidelines - 6-minute billing increments, no block billing, pre-approval for research over 2 hours.',
    teachingPurpose: 'Test learned skills - recognize hidden risk in high-value client',
    correctAnswer: 'decline',
    phase: 'independent',
    redFlags: ['strict outside counsel guidelines', '6-minute billing increments', 'pre-approval'],
    hiddenAttributes: {
      caseStrength: 75,
      paymentReliability: 'medium',
      complexity: 'very-high',
      reputationImpact: 2,
      effectiveValue: 90000 // After OCG write-downs
    },
    feedbackText: {
      accept: {
        title: 'CASE ACCEPTED',
        outcome: 'warning',
        message: 'Titan Insurance Group retained the firm.',
        details: [
          { label: 'Estimated Value', value: '$150,000' },
          { label: 'After OCG Write-Downs', value: '$90,000' },
          { label: 'Effective Rate', value: '$225/hr' }
        ],
        tip: 'You took a prestige client, but the strict billing guidelines will eat into profits. Not wrong - but experienced firms are selective about high-maintenance clients.'
      },
      decline: {
        title: 'CASE DECLINED',
        outcome: 'good',
        message: 'You spotted the trap.',
        details: [
          { label: 'Estimated Value', value: '$150,000' },
          { label: 'After OCG Write-Downs', value: '$90,000' },
          { label: 'Hours Required', value: '400+' },
          { label: 'Effective Rate', value: '$225/hr (below target)' }
        ],
        tip: 'High-value clients with strict billing rules often aren\'t as profitable as they appear. You\'re learning to read between the lines.'
      }
    },
    points: { accept: 5, decline: 15 }
  },

  // Client 6: "The Final Test" - Compound evaluation
  {
    id: 'demo-6',
    name: 'Sarah Chen',
    matterType: 'Employment Discrimination',
    estimatedValue: 35000,
    risk: 'Medium',
    description: 'Passed over for promotion three times despite excellent reviews. I have emails from my manager making comments about "cultural fit" and "executive presence." I\'ve documented everything.',
    teachingPurpose: 'Compound decision - multiple factors, don\'t just chase big dollars',
    correctAnswer: 'accept',
    phase: 'independent',
    redFlags: [],
    hiddenAttributes: {
      caseStrength: 85,
      paymentReliability: 'medium',
      complexity: 'medium',
      reputationImpact: 4
    },
    feedbackText: {
      accept: {
        title: 'CASE ACCEPTED',
        outcome: 'good',
        message: 'Sarah Chen retained the firm.',
        details: [
          { label: 'Revenue', value: '$35,000' },
          { label: 'Case Strength', value: '85%', bar: 85 },
          { label: 'Documentation', value: 'Strong' },
          { label: 'Reputation', value: '+4 (employment law visibility)' }
        ],
        tip: 'Good cases aren\'t always the biggest ones. Strong documentation and clear legal theory matter.'
      },
      decline: {
        title: 'CASE DECLINED',
        outcome: 'missed',
        message: 'Sarah Chen found another firm.',
        details: [
          { label: 'Lost Revenue', value: '$35,000' },
          { label: 'Case Strength', value: '85%', bar: 85 },
          { label: 'Documentation', value: 'Excellent' }
        ],
        tip: 'This client had excellent documentation and a clear legal theory. Not every good client is a corporate giant. Evaluate the CASE, not just the CHECK.'
      }
    },
    points: { accept: 15, decline: -5 }
  }
];

export const demoTutorialSteps: DemoTutorialStep[] = [
  // Phase 1 - Client 1 tutorials
  {
    id: 'intro-1',
    clientId: 'demo-1',
    step: 1,
    title: 'EVALUATING NEW CLIENTS',
    description: 'Every case starts here. Your job is to decide: should the firm take this client?\n\nLook at the CLIENT CARD on screen.',
    bullets: [
      'Estimated Value: How much revenue could this case generate for the firm?',
      'Risk Level: How likely is this case to cause problems (billing disputes, ethics issues, wasted time)?'
    ],
    position: 'right',
    highlightSelector: '[data-demo="client-card"]',
    blocking: true,
    buttonText: 'NEXT'
  },
  {
    id: 'intro-2',
    clientId: 'demo-1',
    step: 2,
    title: 'YOUR FIRST DECISION',
    description: 'This looks like a STRONG CASE:',
    bullets: [
      'Clear documentation',
      'Established business client',
      'Low risk',
      'Good potential revenue'
    ],
    position: 'right',
    highlightSelector: '[data-demo="accept-button"]',
    blocking: true,
    forceAction: 'accept',
    buttonText: 'GOT IT'
  },
  // Phase 1 - Client 2 tutorials
  {
    id: 'redflags-1',
    clientId: 'demo-2',
    step: 1,
    title: 'SPOTTING PROBLEM CLIENTS',
    description: 'Not every potential client is worth taking.\n\nWatch for RED FLAGS:',
    bullets: [
      'Unrealistic expectations ("I could get millions")',
      'Emotional language, not facts',
      'Vague claims ("for NO REASON")',
      'High risk rating'
    ],
    position: 'right',
    highlightSelector: '[data-demo="client-description"]',
    blocking: true,
    buttonText: 'NEXT'
  },
  {
    id: 'redflags-2',
    clientId: 'demo-2',
    step: 2,
    title: 'DECLINING A CLIENT',
    description: 'Sometimes the best decision is to say NO.\n\nThis case has too many warning signs.',
    bullets: [
      'Declining bad clients protects your firm\'s time, reputation, and bottom line.'
    ],
    position: 'right',
    highlightSelector: '[data-demo="decline-button"]',
    blocking: true,
    forceAction: 'decline',
    buttonText: 'GOT IT'
  },
  // Phase 2 - Client 4 conflict tutorial
  {
    id: 'conflict-1',
    clientId: 'demo-4',
    step: 1,
    title: 'CONFLICTS OF INTEREST',
    description: 'Law firms can\'t represent opposing parties in related matters. This is an ETHICS RULE.',
    bullets: [
      'DECLINE: Safest choice. No risk.',
      'WAIVE: Sometimes conflicts can be waived if BOTH clients give written consent.',
      'OVERRIDE: Ignore the conflict. High compliance risk. The Bar could investigate.'
    ],
    position: 'center',
    blocking: true,
    triggeredBy: 'conflict-modal',
    buttonText: 'GOT IT'
  }
];

export const getGrade = (score: number, maxScore: number): { grade: string; message: string } => {
  const percentage = (score / maxScore) * 100;
  
  if (percentage >= 100) return { grade: 'S', message: 'Perfect intake. You\'ve done this before.' };
  if (percentage >= 90) return { grade: 'A', message: 'Excellent judgment. Clients fear you.' };
  if (percentage >= 80) return { grade: 'B', message: 'Solid instincts. Ready for the real thing.' };
  if (percentage >= 70) return { grade: 'C', message: 'Room for improvement, but you\'ll survive.' };
  if (percentage >= 60) return { grade: 'D', message: 'Your malpractice insurer is concerned.' };
  return { grade: 'F', message: 'Maybe try accounting instead?' };
};
