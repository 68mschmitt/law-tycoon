Focusing each mechanic into its **own “training level”** is a strong design choice. It mirrors how complex professional systems are learned in real life, and it also keeps gameplay from overwhelming the player early.

Below is a **complete design for the Client Intake Level** as the first mechanic.

---

# Level 1: Client Intake

## Learning Goal

Teach the player how to:

* evaluate potential clients
* assess case value vs risk
* identify red flags
* decide whether to accept representation

In real law firms, intake determines **profitability, ethics compliance, and workload**, so it’s a great first mechanic.

---

# Level Structure

The level simulates **a single day working intake at a small law firm**.

You receive **a queue of potential clients**, and must decide what to do with each.

Possible decisions:

* Accept case
* Decline case
* Request more information
* Refer to another firm

Success is measured by **firm outcomes**.

---

# UI Layout for Intake Level

```id="cintakeui"
┌─────────────────────────────────────────────┐
│ CLIENT INTAKE DESK                          │
├─────────────────────────────────────────────┤
│ Client Queue                                │
│                                             │
│ 1. Apex Manufacturing                       │
│ 2. John Ramirez                             │
│ 3. Titan Insurance                          │
│ 4. GreenLeaf Startup                        │
│                                             │
├─────────────────────────────────────────────┤
│ CLIENT PROFILE                              │
│                                             │
│ Name: Apex Manufacturing                    │
│ Matter Type: Contract Dispute               │
│ Opposing Party: Delta Steel                 │
│ Jurisdiction: Federal Court                 │
│ Estimated Value: $2M                        │
│ Urgency: Medium                             │
│                                             │
│ Client Notes:                               │
│ "Supplier failed to deliver materials."     │
│                                             │
├─────────────────────────────────────────────┤
│ Actions                                     │
│                                             │
│ [Accept Case]                               │
│ [Decline Case]                              │
│ [Request More Info]                         │
│ [Refer Out]                                 │
└─────────────────────────────────────────────┘
```

---

# Intake Information Provided

Each client provides limited information.

Example fields:

| Field              | Meaning                      |
| ------------------ | ---------------------------- |
| Client type        | Individual / corporation     |
| Practice area      | Litigation / employment / IP |
| Estimated value    | Potential revenue            |
| Urgency            | Deadline pressure            |
| Opposing party     | Needed for conflicts         |
| Budget sensitivity | Will they resist billing     |
| Risk rating        | Case difficulty              |

Players must **interpret incomplete information**.

---

# Intake Decision Factors

The player must balance multiple real-world concerns.

### Case Value

Large cases bring:

* higher revenue
* prestige

But require more firm resources.

---

### Client Risk

Some clients may be problematic.

Examples:

* history of non-payment
* unrealistic expectations
* legal merit is weak

---

### Strategic Fit

A firm may specialize.

Example:

If your firm focuses on corporate litigation:

* business disputes = good
* family law = bad fit

Accepting off-focus cases hurts efficiency.

---

# Hidden Case Variables

Each case has hidden attributes:

| Attribute          | Effect                        |
| ------------------ | ----------------------------- |
| Case strength      | impacts likelihood of success |
| Client reliability | likelihood of paying          |
| Complexity         | resource cost                 |
| Reputation impact  | prestige gain/loss            |

Players must **infer these from clues**.

---

# Example Client Scenarios

### Scenario 1: High Value Corporate Dispute

Client: Apex Manufacturing
Claim: Supplier breach

Signals:

* High value
* Legitimate claim
* Corporate client

Correct choice: **Accept**

---

### Scenario 2: Problem Client

Client: Mark Feldman
Matter: Employment termination

Signals:

* Angry tone
* Wants immediate lawsuit
* Limited documentation

Likely outcome:

* weak case
* billing disputes

Correct choice: **Decline**

---

### Scenario 3: Ethical Conflict

Client: Delta Steel

Opposing party: Apex Manufacturing
But Apex is already a firm client.

Correct choice: **Decline due to conflict**

---

# Gameplay Feedback

After each decision the player receives feedback.

Example:

```id="intakefeedback"
Case Accepted

Apex Manufacturing retained the firm.

Projected Revenue: $350,000
Case Complexity: Medium

Reputation +2
Workload +3
```

Or

```id="intakefeedback2"
Case Declined

Mark Feldman retained another firm.

Later Outcome:
Case dismissed in court.

You avoided a difficult client.
```

---

# Scoring System

At the end of the level:

```id="intakeresults"
DAY SUMMARY

Cases Reviewed: 8
Cases Accepted: 3
Cases Declined: 5

Revenue Potential: $620,000
Bad Clients Avoided: 2
Missed Opportunities: 1

Intake Accuracy Score: 84%
```

This teaches **decision quality**.

---

# Difficulty Escalation

Later intake levels add complexity.

### Level 1

Basic information only.

---

### Level 2

Introduce:

* vague client descriptions
* time pressure

---

### Level 3

Add:

* conflicts checks
* industry expertise
* strategic firm goals

---

# Realism Mechanics

To mirror real-world intake:

### Limited Information

Clients rarely know all details initially.

Players must interpret:

* tone
* credibility
* evidence

---

### Reputation Effects

Accepting bad cases can:

* hurt reputation
* waste firm resources

---

### Referral Network

Declining cases politely may:

* strengthen relationships
* generate referrals later

---

# Win Condition

The player succeeds if they:

* accept profitable cases
* avoid bad clients
* maintain firm reputation

Failure occurs if:

* too many bad cases accepted
* valuable cases declined
* workload overload

---

# How This Connects to Later Levels

Accepted cases become **matters** in later mechanics.

Future levels will simulate:

* conflicts checking
* staffing
* timekeeping
* billing
* litigation pipeline

So the player will later **experience the consequences of their intake decisions**.
