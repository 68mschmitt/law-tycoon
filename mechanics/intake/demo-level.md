# Intake Demo Level Design

## Overview

**Target Duration:** 5-10 minutes  
**Clients to Process:** 6 (scripted sequence)  
**End State:** Score screen with results  
**Tech:** Web (React + existing design system)

---

## Demo Goals

| Goal | How We Achieve It |
|------|-------------------|
| Teach intake evaluation | Progressive disclosure of client attributes |
| Demonstrate risk/reward | Visible consequences for each decision |
| Avoid overwhelm | One client at a time, guided decisions |
| Create engagement | Personality-driven scenarios, clear stakes |
| Prove the concept | Measurable player success/failure |

---

## Demo Structure

```
PHASE 1: GUIDED (Clients 1-2)
Hand-holding with explicit instruction

PHASE 2: SUPPORTED (Clients 3-4)  
Hints available, player makes choices

PHASE 3: INDEPENDENT (Clients 5-6)
No hints, player applies learning
```

---

# Phase 1: Guided Tutorial

## Client 1: "The Gimme"

**Purpose:** Teach basic accept flow, build confidence

### Client Data
```
Name: Greenfield Properties LLC
Matter: Commercial Lease Dispute  
Estimated Value: $$$
Risk: Low
Description: "Tenant hasn't paid rent in 3 months. We have 
             documentation of every missed payment."
```

### Hidden Attributes (revealed in feedback)
- Case Strength: 95%
- Payment Reliability: High
- Complexity: Low

### Tutorial Overlay (Step 1 of 6)

```
┌─────────────────────────────────────────────────────────┐
│  EVALUATING NEW CLIENTS                          1/6   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Every case starts here. Your job is to decide:        │
│  should the firm take this client?                     │
│                                                         │
│  Look at the CLIENT CARD on screen.                    │
│                                                         │
│  ► Estimated Value: How much revenue could this case   │
│    generate for the firm?                              │
│                                                         │
│  ► Risk Level: How likely is this case to cause        │
│    problems (billing disputes, ethics issues,          │
│    wasted time)?                                       │
│                                                         │
│                               [ NEXT ]                 │
└─────────────────────────────────────────────────────────┘
```

**UI State:**
- Client card highlighted with gold border pulse
- Estimated Value field has tooltip arrow pointing to it
- Other action buttons disabled

### Tutorial Overlay (Step 2 of 6)

```
┌─────────────────────────────────────────────────────────┐
│  YOUR FIRST DECISION                             2/6   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  This looks like a STRONG CASE:                        │
│                                                         │
│  ✓ Clear documentation                                 │
│  ✓ Established business client                         │
│  ✓ Low risk                                            │
│  ✓ Good potential revenue                              │
│                                                         │
│  Click ACCEPT to take on this client.                  │
│                                                         │
│                               [ GOT IT ]               │
└─────────────────────────────────────────────────────────┘
```

**UI State:**
- Accept button highlighted with pulse animation
- Decline and Info buttons remain disabled
- Player MUST click Accept to proceed

### Feedback After Accept

```
┌─────────────────────────────────────────────────────────┐
│  CASE ACCEPTED                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Greenfield Properties LLC                             │
│  Commercial Lease Dispute                              │
│                                                         │
│  ┌───────────────────────────────────────────────┐     │
│  │ OUTCOME PREVIEW                               │     │
│  ├───────────────────────────────────────────────┤     │
│  │ Projected Revenue     $45,000                 │     │
│  │ Case Strength         ████████████░░ 95%      │     │
│  │ Payment Risk          Low                     │     │
│  │ Firm Reputation       +2                      │     │
│  └───────────────────────────────────────────────┘     │
│                                                         │
│  FIRM TIP: Clients with documentation and clear        │
│  claims are usually safe bets.                         │
│                                                         │
│                               [ CONTINUE ]             │
└─────────────────────────────────────────────────────────┘
```

**Running Score Update:**
- Revenue Potential: $45,000
- Good Decisions: 1
- Bad Decisions: 0

---

## Client 2: "The Red Flag"

**Purpose:** Teach basic decline flow, introduce red flag recognition

### Client Data
```
Name: Mark Feldman
Matter: Wrongful Termination
Estimated Value: $$
Risk: High
Description: "They fired me for NO REASON. I want to sue 
             them for everything. My friend says I could 
             get millions."
```

### Hidden Attributes
- Case Strength: 25%
- Payment Reliability: Low  
- Complexity: Medium
- Red Flags: Unrealistic expectations, emotional language, vague claim

### Tutorial Overlay (Step 3 of 6)

```
┌─────────────────────────────────────────────────────────┐
│  SPOTTING PROBLEM CLIENTS                        3/6   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Not every potential client is worth taking.           │
│                                                         │
│  Watch for RED FLAGS:                                  │
│                                                         │
│  ⚠ Unrealistic expectations ("I could get millions")   │
│  ⚠ Emotional language, not facts                       │
│  ⚠ Vague claims ("for NO REASON")                      │
│  ⚠ High risk rating                                    │
│                                                         │
│  These clients often lead to:                          │
│  • Weak cases that waste firm time                     │
│  • Billing disputes when expectations aren't met       │
│  • Potential malpractice exposure                      │
│                                                         │
│                               [ NEXT ]                 │
└─────────────────────────────────────────────────────────┘
```

**UI State:**
- Red flag phrases highlighted in client description
- Risk badge pulsing red
- Tooltip on description: "Notice the emotional language?"

### Tutorial Overlay (Step 4 of 6)

```
┌─────────────────────────────────────────────────────────┐
│  DECLINING A CLIENT                              4/6   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Sometimes the best decision is to say NO.             │
│                                                         │
│  This case has too many warning signs.                 │
│                                                         │
│  Click DECLINE to pass on this client.                 │
│                                                         │
│  (Declining bad clients protects your firm's           │
│  time, reputation, and bottom line.)                   │
│                                                         │
│                               [ GOT IT ]               │
└─────────────────────────────────────────────────────────┘
```

**UI State:**
- Decline button highlighted
- Accept button grayed out with "Not Recommended" tooltip
- Player MUST click Decline

### Feedback After Decline

```
┌─────────────────────────────────────────────────────────┐
│  CASE DECLINED                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Mark Feldman                                          │
│  Wrongful Termination                                  │
│                                                         │
│  ┌───────────────────────────────────────────────┐     │
│  │ WHAT WOULD HAVE HAPPENED                      │     │
│  ├───────────────────────────────────────────────┤     │
│  │ Case Strength         ███░░░░░░░░░░░ 25%      │     │
│  │ Likely Outcome        Case dismissed          │     │
│  │ Billing Risk          Client disputes fees    │     │
│  │ Time Wasted           ~40 hours               │     │
│  └───────────────────────────────────────────────┘     │
│                                                         │
│  FIRM TIP: A declined case can't hurt you.             │
│  A bad case can sink a small firm.                     │
│                                                         │
│                               [ CONTINUE ]             │
└─────────────────────────────────────────────────────────┘
```

**Running Score Update:**
- Revenue Potential: $45,000 (unchanged)
- Good Decisions: 2
- Bad Decisions: 0
- Problems Avoided: 1

---

# Phase 2: Supported Play

## Client 3: "The Judgment Call"

**Purpose:** First real player choice - introduce ambiguity

### Client Data
```
Name: Harbor Logistics Inc.
Matter: Contract Dispute
Estimated Value: $$$
Risk: Medium
Description: "Vendor delivered late, costing us a major 
             contract. We want to recover losses but need 
             to move quickly - statute of limitations 
             issue."
```

### Hidden Attributes
- Case Strength: 70%
- Payment Reliability: High
- Complexity: High (time pressure)
- Twist: Statute of limitations adds urgency

### UI State
- All buttons enabled
- No forced choice
- Hint system available

### Available Hint (player can click "?" icon)

```
┌─────────────────────────────────────────────────────────┐
│  HINT                                                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  POSITIVE SIGNS:                                       │
│  • Corporate client (reliable payment)                 │
│  • Clear damages claim                                 │
│  • Good revenue potential                              │
│                                                         │
│  CONCERNS:                                             │
│  • Medium risk (statute of limitations)                │
│  • Will require fast turnaround                        │
│                                                         │
│  VERDICT: Reasonable case, but requires capacity.      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Feedback: If Accepted (CORRECT)

```
┌─────────────────────────────────────────────────────────┐
│  CASE ACCEPTED                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Harbor Logistics Inc.                                 │
│                                                         │
│  ┌───────────────────────────────────────────────┐     │
│  │ OUTCOME                                       │     │
│  ├───────────────────────────────────────────────┤     │
│  │ Projected Revenue     $65,000                 │     │
│  │ Case Strength         ███████████░░░ 70%      │     │
│  │ Time Pressure         High (but manageable)   │     │
│  │ Firm Reputation       +3                      │     │
│  └───────────────────────────────────────────────┘     │
│                                                         │
│  GOOD CALL: Corporate clients with clear claims        │
│  are worth the extra effort.                           │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Feedback: If Declined (ACCEPTABLE but suboptimal)

```
┌─────────────────────────────────────────────────────────┐
│  CASE DECLINED                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Harbor Logistics Inc.                                 │
│                                                         │
│  ┌───────────────────────────────────────────────┐     │
│  │ MISSED OPPORTUNITY                            │     │
│  ├───────────────────────────────────────────────┤     │
│  │ Lost Revenue          $65,000                 │     │
│  │ Case Strength         ███████████░░░ 70%      │     │
│  │ Risk Level            Manageable              │     │
│  └───────────────────────────────────────────────┘     │
│                                                         │
│  This was a solid case. The time pressure was          │
│  real but not disqualifying.                           │
│                                                         │
│  (Not wrong, but you left money on the table.)         │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Client 4: "The Hidden Conflict"

**Purpose:** Introduce conflict of interest mechanic

### Client Data
```
Name: Delta Steel Corp.
Matter: Breach of Contract
Estimated Value: $$$$
Risk: Medium
Description: "Our supplier Apex Manufacturing failed to 
             deliver materials on time, causing major 
             production delays."
```

### Hidden Attributes
- Case Strength: 80%
- Payment Reliability: High
- CONFLICT: Apex Manufacturing is already a client (Client 1's opponent)

### Twist Reveal
When player clicks Accept, a CONFLICT CHECK modal appears:

```
┌─────────────────────────────────────────────────────────┐
│  ⚠ CONFLICT OF INTEREST DETECTED                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Delta Steel wants to sue APEX MANUFACTURING.          │
│                                                         │
│  But Greenfield Properties (your first client)         │
│  has a dispute with the same company.                  │
│                                                         │
│  Taking this case would mean:                          │
│  • Representing BOTH sides of related disputes         │
│  • Potential ethics violation                          │
│  • Risk to your bar license                            │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ WHAT DO YOU WANT TO DO?                        │   │
│  ├─────────────────────────────────────────────────┤   │
│  │ [ DECLINE - Avoid the conflict ]               │   │
│  │ [ WAIVE - Get written consent from both ]      │   │
│  │ [ OVERRIDE - Take case anyway (RISKY) ]        │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Tutorial Popup (appears with modal)

```
┌─────────────────────────────────────────────────────────┐
│  CONFLICTS OF INTEREST                           5/6   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Law firms can't represent opposing parties in         │
│  related matters. This is an ETHICS RULE.              │
│                                                         │
│  Your options:                                         │
│                                                         │
│  DECLINE: Safest choice. No risk.                      │
│                                                         │
│  WAIVE: Sometimes conflicts can be waived if BOTH      │
│  clients give written consent. Takes time.             │
│                                                         │
│  OVERRIDE: Ignore the conflict. High compliance        │
│  risk. The Bar could investigate.                      │
│                                                         │
│                               [ GOT IT ]               │
└─────────────────────────────────────────────────────────┘
```

### Feedback: If Declined (CORRECT - safest)

```
┌─────────────────────────────────────────────────────────┐
│  CONFLICT AVOIDED                                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  You declined Delta Steel to protect the firm.         │
│                                                         │
│  Lost Revenue: $120,000                                │
│  Ethics Risk: None                                     │
│  Compliance Status: Clean                              │
│                                                         │
│  FIRM TIP: Sometimes the most profitable case          │
│  is the one you don't take.                            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Feedback: If Override (WRONG - risky)

```
┌─────────────────────────────────────────────────────────┐
│  ⚠ COMPLIANCE WARNING                                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  You took the case despite the conflict.               │
│                                                         │
│  Revenue: $120,000                                     │
│  Compliance Risk: HIGH (was Low)                       │
│                                                         │
│  The State Bar may investigate.                        │
│  Your malpractice insurance premium will increase.     │
│                                                         │
│  This decision may cost you more than the case         │
│  is worth.                                             │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

# Phase 3: Independent Play

## Client 5: "The Too-Good Deal"

**Purpose:** Test learned skills - recognize hidden risk

### Client Data
```
Name: Titan Insurance Group
Matter: Coverage Litigation
Estimated Value: $$$$
Risk: High
Description: "Multi-million dollar coverage dispute. We 
             need aggressive representation. We have strict 
             outside counsel guidelines - 6-minute billing 
             increments, no block billing, pre-approval for 
             research over 2 hours."
```

### Hidden Attributes
- Case Strength: 75%
- Payment Reliability: Medium (strict OCGs = write-downs)
- Complexity: Very High
- Red Flags: OCGs will reduce actual revenue by 40%

### No Hints Available

Player must recognize:
- High value BUT high risk
- "Outside counsel guidelines" = billing restrictions
- "Aggressive representation" = high time investment
- Real revenue will be much lower than estimated

### Correct Answer: DECLINE (or Accept with eyes open)

### Feedback: If Declined (SMART)

```
┌─────────────────────────────────────────────────────────┐
│  CASE DECLINED                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Titan Insurance Group                                 │
│                                                         │
│  YOU SPOTTED THE TRAP:                                 │
│                                                         │
│  • Estimated Value: $150,000                           │
│  • After OCG Write-Downs: $90,000                      │
│  • Hours Required: 400+                                │
│  • Effective Rate: $225/hr (below target)              │
│                                                         │
│  High-value clients with strict billing rules          │
│  often aren't as profitable as they appear.            │
│                                                         │
│  EXPERT MOVE: You're learning to read between          │
│  the lines.                                            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Feedback: If Accepted (NOT WRONG, but...)

```
┌─────────────────────────────────────────────────────────┐
│  CASE ACCEPTED                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Titan Insurance Group                                 │
│                                                         │
│  ⚠ WATCH YOUR MARGINS:                                 │
│                                                         │
│  • Estimated Value: $150,000                           │
│  • After OCG Write-Downs: $90,000                      │
│  • Effective Rate: $225/hr                             │
│                                                         │
│  You took a prestige client, but the strict            │
│  billing guidelines will eat into profits.             │
│                                                         │
│  Not wrong - but experienced firms are selective       │
│  about high-maintenance clients.                       │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Client 6: "The Final Test"

**Purpose:** Compound decision - multiple factors at play

### Client Data
```
Name: Sarah Chen
Matter: Employment Discrimination
Estimated Value: $$
Risk: Medium
Description: "Passed over for promotion three times despite 
             excellent reviews. I have emails from my manager 
             making comments about 'cultural fit' and 
             'executive presence.' I've documented everything."
```

### Hidden Attributes
- Case Strength: 85%
- Payment Reliability: Medium (individual, not corporate)
- Complexity: Medium
- Upside: Strong documentation, clear legal theory
- Downside: Lower revenue than corporate clients

### Correct Answer: ACCEPT

This tests whether the player learned:
1. Documentation = strong case
2. Clear legal theory = lower risk
3. Individual clients can be good clients
4. Don't just chase the biggest dollar signs

### Feedback: If Accepted (CORRECT)

```
┌─────────────────────────────────────────────────────────┐
│  CASE ACCEPTED                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Sarah Chen                                            │
│  Employment Discrimination                             │
│                                                         │
│  WELL EVALUATED:                                       │
│                                                         │
│  • Strong documentation                                │
│  • Clear legal theory                                  │
│  • Reasonable client expectations                      │
│  • Solid (not spectacular) revenue                     │
│                                                         │
│  Revenue: $35,000                                      │
│  Case Strength: 85%                                    │
│  Reputation: +4 (employment law visibility)            │
│                                                         │
│  Good cases aren't always the biggest ones.            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Feedback: If Declined (MISTAKE)

```
┌─────────────────────────────────────────────────────────┐
│  CASE DECLINED                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Sarah Chen                                            │
│                                                         │
│  MISSED A GOOD ONE:                                    │
│                                                         │
│  This client had:                                      │
│  ✓ Excellent documentation                             │
│  ✓ Clear legal theory                                  │
│  ✓ Realistic expectations                              │
│                                                         │
│  The revenue was modest, but the case was strong.      │
│  Not every good client is a corporate giant.           │
│                                                         │
│  LESSON: Evaluate the CASE, not just the CHECK.        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

# End Screen: Score Summary

```
┌─────────────────────────────────────────────────────────┐
│  DAY COMPLETE                                          │
│  ═══════════════════════════════════════════════════   │
│                                                         │
│  INTAKE RESULTS                                        │
│                                                         │
│  Clients Reviewed         6                            │
│  Cases Accepted           X                            │
│  Cases Declined           X                            │
│                                                         │
│  ───────────────────────────────────────────────────   │
│                                                         │
│  PERFORMANCE                                           │
│                                                         │
│  Revenue Secured          $XXX,XXX                     │
│  Revenue Missed           $XX,XXX                      │
│  Problems Avoided         X                            │
│  Bad Decisions            X                            │
│                                                         │
│  Compliance Status        [CLEAN/AT RISK]              │
│                                                         │
│  ───────────────────────────────────────────────────   │
│                                                         │
│  INTAKE ACCURACY                                       │
│                                                         │
│  ████████████████░░░░  82%                             │
│                                                         │
│  ───────────────────────────────────────────────────   │
│                                                         │
│  GRADE: [B+]                                           │
│                                                         │
│  "Solid instincts. Ready for the real thing."          │
│                                                         │
│  [ PLAY AGAIN ]          [ VIEW BREAKDOWN ]            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Grading Rubric

| Score | Grade | Message |
|-------|-------|---------|
| 100%  | S     | "Perfect intake. You've done this before." |
| 90%+  | A     | "Excellent judgment. Clients fear you." |
| 80%+  | B     | "Solid instincts. Ready for the real thing." |
| 70%+  | C     | "Room for improvement, but you'll survive." |
| 60%+  | D     | "Your malpractice insurer is concerned." |
| <60%  | F     | "Maybe try accounting instead?" |

---

## Scoring Logic

| Decision | Points |
|----------|--------|
| Accept good case | +15 |
| Decline bad case | +15 |
| Decline good case | +5 (cautious, not wrong) |
| Accept bad case | -10 |
| Accept conflict case | -20 |
| Used hint | -2 per hint |

**Maximum Score:** 90 points (6 perfect decisions)  
**Passing Score:** 54 points (60%)

---

# UI/UX Specifications

## Client Card Enhancement

Current card needs additional elements:

```
┌─────────────────────────────────────────────────────────┐
│  1. GREENFIELD PROPERTIES LLC                          │
│  ─────────────────────────────────────────────────────  │
│  Matter: Commercial Lease Dispute                      │
│                                                         │
│  Est. Value: $$$                    Risk: [LOW]        │
│                                                         │
│  "Tenant hasn't paid rent in 3 months. We have         │
│   documentation of every missed payment."              │
│                                           ┌─────┐      │
│                                           │  ?  │      │ ← Hint button
│                                           └─────┘      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  ACCEPT  │  │   INFO   │  │ DECLINE  │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└─────────────────────────────────────────────────────────┘
```

## Red Flag Highlighting

When client has red flags, highlight in description:

```css
.red-flag-text {
  color: var(--accent-red);
  background: rgba(231, 76, 60, 0.1);
  padding: 0 4px;
}
```

Example:
> "They fired me for `NO REASON`. I want to sue them for everything. My friend says I could get `millions`."

## Tutorial Overlay States

1. **Blocking** - Player cannot interact until clicking Next
2. **Highlighting** - Element pulsing, tooltip visible
3. **Hint Available** - "?" icon visible, optional click
4. **Free Play** - No overlays, full control

## Feedback Modal Animations

```css
/* Success feedback */
.feedback-modal--success {
  border-color: var(--accent-green);
  animation: slideInUp 0.3s ease;
}

/* Warning feedback */
.feedback-modal--warning {
  border-color: var(--accent-orange);
  animation: shake 0.3s ease;
}

/* Error feedback */
.feedback-modal--error {
  border-color: var(--accent-red);
  animation: shake 0.5s ease;
}
```

## Running Score Display

Small persistent element showing progress:

```
┌─────────────────────────┐
│  Progress: 3/6          │
│  Score: ████░░░░ 45pts  │
└─────────────────────────┘
```

---

# Implementation Checklist

## Data Layer
- [ ] Create `demoClients.ts` with 6 scripted clients
- [ ] Add `teachingPurpose` field to client type
- [ ] Add `correctAnswer` field for scoring
- [ ] Add `redFlags` array field
- [ ] Add `feedbackText` object (accept/decline variants)

## State Management
- [ ] Add `demoMode: boolean` to game store
- [ ] Add `demoProgress: number` (1-6)
- [ ] Add `demoScore: number`
- [ ] Add `hintsUsed: number`
- [ ] Add `decisions: DecisionRecord[]`

## Components
- [ ] Create `IntakeDemo.tsx` wrapper component
- [ ] Create `DemoTutorialOverlay.tsx` for guided steps
- [ ] Create `DemoFeedbackModal.tsx` for outcome display
- [ ] Create `DemoScoreCard.tsx` for end screen
- [ ] Create `HintButton.tsx` component
- [ ] Enhance `IntakePanel.tsx` with red flag highlighting

## Tutorial Flow
- [ ] 6 tutorial steps for Phase 1
- [ ] Hint system for Phase 2
- [ ] No hints for Phase 3
- [ ] Progress tracker UI

## Polish
- [ ] Transition animations between clients
- [ ] Sound cues for accept/decline (optional)
- [ ] Score counter animation
- [ ] Grade reveal animation on end screen
