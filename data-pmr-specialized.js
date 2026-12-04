/* Independently authored fictional MedTech PMR cases. Methodology references do not substantiate the fictional data. */
window.HUB_PMR_STUDIES = {
  "version": 1,
  "classification": "Synthetic research scenarios — no fieldwork or real customer responses",
  "created": "2026-12-04",
  "definitions": [
    {
      "id": "csat",
      "title": "Customer Satisfaction (CSAT)",
      "group": "Customer experience",
      "icon": "smile",
      "kicker": "Experience quality",
      "overview": "Transactional satisfaction at a specific product or service touchpoint, with reasons and service-recovery actions.",
      "question": "Which touchpoints require service improvement, and what would resolve dissatisfaction?",
      "method": "5-point satisfaction scale; top-two-box calculation; fictional rating pairs plus qualitative reasons.",
      "source": [
        "Qualtrics — CSAT calculation",
        "https://www.qualtrics.com/articles/customer-experience/service-metrics/"
      ],
      "visual": "Satisfaction distribution and touchpoint diagnosis",
      "output": "Service improvement and recovery plan",
      "roles": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "nps",
      "title": "Net Promoter Score (NPS)",
      "group": "Customer experience",
      "icon": "heart",
      "kicker": "Relationship advocacy",
      "overview": "Relationship-level willingness to recommend, drivers of advocacy and reasons for reservations.",
      "question": "What separates enthusiastic advocates from conditional or unhappy customers?",
      "method": "0–10 recommendation scale; promoters 9–10, passives 7–8, detractors 0–6; NPS = promoter % minus detractor %.",
      "source": [
        "Bain — Net Promoter Score methodology",
        "https://www.netpromotersystem.com/about/measuring-your-net-promoter-score/"
      ],
      "visual": "Promoter/passive/detractor profile",
      "output": "Advocacy and retention hypotheses",
      "roles": [
        0,
        2,
        3
      ]
    },
    {
      "id": "brand-switching",
      "title": "Brand Perception & Switching",
      "group": "Commercial intelligence",
      "icon": "switch",
      "kicker": "Competitive preference",
      "overview": "Perceived positioning, brand associations, incumbent advantages and conditions for switching.",
      "question": "What would change customer preference, and what prevents a viable competitor from winning?",
      "method": "Qualitative brand-association and switching interviews; use anonymous supplier archetypes, not asserted real-brand ratings.",
      "source": [
        "ISPOR — stated-preference research design",
        "https://www.ispor.org/publications/journals/value-in-health/abstract/Volume-14--Issue-4/Conjoint-Analysis-Applications-in-Health-a-Checklist--A-Report-of-the-ISPOR-Good-Research-Practices-for-Conjoint-Analysis-Task-Force"
      ],
      "visual": "Switching trigger versus lock-in matrix",
      "output": "Differentiated positioning hypotheses",
      "roles": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "buying-procurement",
      "title": "Buying & Procurement Dynamics",
      "group": "Commercial intelligence",
      "icon": "cart",
      "kicker": "Decision authority",
      "overview": "Purchasing committee roles, approval gates, contracting and evidence needed for procurement.",
      "question": "Who can initiate, influence, veto and approve a purchase?",
      "method": "Decision-journey interviews; compare role, evidence gate and decision ownership; local procedures require validation.",
      "source": [
        "WHO — procurement principles and processes",
        "https://www.who.int/about/accountability/procurement/principles-and-processes"
      ],
      "visual": "Buying-committee swimlane",
      "output": "Account engagement and tender evidence plan",
      "roles": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "adoption-barriers",
      "title": "Adoption & Access Barriers",
      "group": "Market development",
      "icon": "growth",
      "kicker": "Implementation readiness",
      "overview": "Understand non-use, trial, implementation and persistence barriers across stakeholders.",
      "question": "What prevents a clinically suitable solution from progressing from evaluation to routine use?",
      "method": "Barrier and facilitator interviews across distinct readiness states; scenario map, not an observed conversion funnel.",
      "source": [
        "AHRQ — workflow assessment toolkit",
        "https://digital.ahrq.gov/health-it-tools-and-resources/evaluation-resources/workflow-assessment-health-it-toolkit"
      ],
      "visual": "Readiness journey and barrier map",
      "output": "Adoption-enablement hypotheses",
      "roles": [
        0,
        1,
        2,
        3,
        4
      ]
    },
    {
      "id": "concept-testing",
      "title": "Concept & Feature Testing",
      "group": "Product innovation",
      "icon": "bulb",
      "kicker": "Concept fit",
      "overview": "Test proposed value propositions, feature bundles and reasons for preference or rejection.",
      "question": "Which hypothetical solution is most relevant to which customer need, and what trade-offs matter?",
      "method": "Qualitative concept screening before any structured stated-preference experiment. No estimated utilities or demand shares.",
      "source": [
        "ISPOR — stated-preference research design",
        "https://www.ispor.org/publications/journals/value-in-health/abstract/Volume-14--Issue-4/Conjoint-Analysis-Applications-in-Health-a-Checklist--A-Report-of-the-ISPOR-Good-Research-Practices-for-Conjoint-Analysis-Task-Force"
      ],
      "visual": "Concept trade-off cards",
      "output": "Product roadmap and validation criteria",
      "roles": [
        0,
        1,
        2,
        3,
        4
      ]
    },
    {
      "id": "pricing-value",
      "title": "Pricing, Value & Willingness to Pay",
      "group": "Commercial intelligence",
      "icon": "wallet",
      "kicker": "Value and affordability",
      "overview": "Explore perceived economic value, payment authority, commercial models and conditional willingness to pay.",
      "question": "Which benefits would justify a different price or commercial model, and who can fund it?",
      "method": "Qualitative price/value interviews and hypothetical bundles; no actual willingness-to-pay estimate or pricing recommendation.",
      "source": [
        "ISPOR — stated-preference research design",
        "https://www.ispor.org/publications/journals/value-in-health/abstract/Volume-14--Issue-4/Conjoint-Analysis-Applications-in-Health-a-Checklist--A-Report-of-the-ISPOR-Good-Research-Practices-for-Conjoint-Analysis-Task-Force"
      ],
      "visual": "Commercial model comparison",
      "output": "Value evidence and pricing research hypotheses",
      "roles": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "usability-workflow",
      "title": "Usability & Workflow Research",
      "group": "Product innovation",
      "icon": "flow",
      "kicker": "Task and use friction",
      "overview": "Explore task performance, interface comprehension, workflow integration and support needs.",
      "question": "Which tasks create friction or possible use-error risk, and what must be tested?",
      "method": "Exploratory task walkthrough; not regulatory human-factors validation, clinical evidence or a safety determination.",
      "source": [
        "FDA — human factors and medical devices",
        "https://www.fda.gov/medical-devices/device-advice-comprehensive-regulatory-assistance/human-factors-and-medical-devices"
      ],
      "visual": "Task friction and validation matrix",
      "output": "Formative usability study plan",
      "roles": [
        0,
        1,
        2,
        4
      ]
    }
  ],
  "domainData": {
    "Immunodiagnostics": {
      "csat": [
        {
          "id": "csat-1",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Interpretive report",
          "state": [
            5,
            4
          ],
          "perspective": "Component results and concise interpretation help distinguish sensitization patterns, but the clinician still needs clinical correlation.",
          "action": "Test a report with referral and interpretation prompts; measure comprehension without implying diagnosis.",
          "synthetic": true
        },
        {
          "id": "csat-2",
          "persona": "Laboratory supervisor",
          "setting": "Hospital laboratory",
          "theme": "Run reliability",
          "state": [
            4,
            3
          ],
          "perspective": "Controls are predictable in routine batches; repeats during peak workload create uncertainty about promised turnaround.",
          "action": "Investigate QC exceptions, lot transitions and time to report.",
          "synthetic": true
        },
        {
          "id": "csat-3",
          "persona": "Rheumatologist",
          "setting": "Outpatient clinic",
          "theme": "Reflex communication",
          "state": [
            2,
            3
          ],
          "perspective": "A reflex autoantibody result arrives without a clear explanation of when it was added or whom to contact.",
          "action": "Prototype a reflex-status explanation and clinician consultation route.",
          "synthetic": true
        }
      ],
      "nps": [
        {
          "id": "nps-1",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Clinical relevance",
          "state": [
            9,
            10
          ],
          "perspective": "Would recommend the pathway when component information is actionable and report language is easy to explain.",
          "action": "Capture the reason for advocacy and test transferability across clinicians.",
          "synthetic": true
        },
        {
          "id": "nps-2",
          "persona": "Lab manager",
          "setting": "Reference laboratory",
          "theme": "Platform dependence",
          "state": [
            7,
            8
          ],
          "perspective": "Would recommend conditionally because assay menu is useful but retraining and service continuity remain concerns.",
          "action": "Assess service recovery and transition support before assuming loyalty.",
          "synthetic": true
        },
        {
          "id": "nps-3",
          "persona": "General physician",
          "setting": "Primary care",
          "theme": "Unclear interpretation",
          "state": [
            5,
            6
          ],
          "perspective": "Hesitates to endorse the service when ambiguous positives generate unnecessary specialist referrals.",
          "action": "Explore decision support and referral guidance with actual clinicians.",
          "synthetic": true
        }
      ],
      "brand-switching": [
        {
          "id": "brand-switching-1",
          "persona": "Lab director",
          "setting": "Reference laboratory",
          "theme": "Specialty assay incumbent",
          "state": "Retain",
          "perspective": "A specialist supplier is associated with menu depth; validated methods and quality records make replacement difficult.",
          "action": "Test proof of assay equivalence and a staged validation plan.",
          "synthetic": true
        },
        {
          "id": "brand-switching-2",
          "persona": "Procurement lead",
          "setting": "Hospital laboratory",
          "theme": "Broad platform challenger",
          "state": "Conditional switch",
          "perspective": "A consolidated platform is attractive if reagent supply and total cost per reportable result improve.",
          "action": "Compare service terms, wastage, middleware and validation effort.",
          "synthetic": true
        },
        {
          "id": "brand-switching-3",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Interpretation-led challenger",
          "state": "Explore",
          "perspective": "A clearer report might shift preference even if the analyzer brand is invisible to the prescriber.",
          "action": "Evaluate report comprehension with blinded alternatives.",
          "synthetic": true
        }
      ],
      "buying-procurement": [
        {
          "id": "buying-procurement-1",
          "persona": "Medical director",
          "setting": "Hospital laboratory",
          "theme": "Clinical specification",
          "state": "Initiate",
          "perspective": "Defines assay menu, validation expectations and report requirements before purchasing compares suppliers.",
          "action": "Prepare a disease-specific clinical evidence dossier.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-2",
          "persona": "Laboratory operations",
          "setting": "Reference laboratory",
          "theme": "Technical evaluation",
          "state": "Influence / veto",
          "perspective": "Checks throughput, calibration, repeats, LIS connectivity and transition burden.",
          "action": "Plan a workflow demonstration and site verification.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-3",
          "persona": "Procurement committee",
          "setting": "Health system",
          "theme": "Contract award",
          "state": "Approve",
          "perspective": "Reviews reagent commitments, service coverage, continuity and lifecycle costs after technical clearance.",
          "action": "Provide total-cost assumptions, contract terms and continuity commitments.",
          "synthetic": true
        }
      ],
      "adoption-barriers": [
        {
          "id": "adoption-barriers-1",
          "persona": "General physician",
          "setting": "Primary care",
          "theme": "Recognize appropriate testing",
          "state": "Considering",
          "perspective": "Unsure which symptoms warrant specialist tests; concern about overordering limits use.",
          "action": "Test clear referral and ordering criteria.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-2",
          "persona": "Lab scientist",
          "setting": "Hospital laboratory",
          "theme": "Assay onboarding",
          "state": "Trial",
          "perspective": "New markers need local validation, QC and middleware mapping before routine release.",
          "action": "Define phased verification and training capacity.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-3",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Routine interpretation",
          "state": "Routine / expansion",
          "perspective": "Adoption could expand when reports distinguish uncertainty and support the next clinical step.",
          "action": "Study decision impact and report comprehension.",
          "synthetic": true
        }
      ],
      "concept-testing": [
        {
          "id": "concept-testing-1",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Concept A · contextual report",
          "state": "Explore",
          "perspective": "A result explanation plus relevant history prompts may be more valuable than adding a large panel.",
          "action": "Compare reports on actionable decisions and inappropriate inference.",
          "synthetic": true
        },
        {
          "id": "concept-testing-2",
          "persona": "Lab manager",
          "setting": "Hospital laboratory",
          "theme": "Concept B · automated reflex",
          "state": "Conditional",
          "perspective": "Reflex automation could reduce manual steps if rules are transparent and exceptions easy to override.",
          "action": "Validate local rules, QC and override workflow.",
          "synthetic": true
        },
        {
          "id": "concept-testing-3",
          "persona": "Rheumatologist",
          "setting": "Specialist clinic",
          "theme": "Concept C · focused assay bundle",
          "state": "Hold",
          "perspective": "A larger bundled menu is unattractive without clear indication-specific incremental information.",
          "action": "Test focused versus broad menus using appropriate case vignettes.",
          "synthetic": true
        }
      ],
      "pricing-value": [
        {
          "id": "pricing-value-1",
          "persona": "Lab director",
          "setting": "Reference laboratory",
          "theme": "Per reportable result",
          "state": "Conditional value",
          "perspective": "Would consider a per-result model if repeats, controls and service are accounted for consistently.",
          "action": "Collect volume, repeat and consumable economics.",
          "synthetic": true
        },
        {
          "id": "pricing-value-2",
          "persona": "Procurement lead",
          "setting": "Hospital laboratory",
          "theme": "Instrument + reagent commitment",
          "state": "Budget gate",
          "perspective": "Lower capital burden is useful only if minimum reagent volumes do not create wastage.",
          "action": "Model utilization ranges and contract exit terms.",
          "synthetic": true
        },
        {
          "id": "pricing-value-3",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Interpretive support",
          "state": "Evidence required",
          "perspective": "Additional support is valuable when it changes decision confidence, but the clinician may not control payment.",
          "action": "Identify the payer and test decision impact.",
          "synthetic": true
        }
      ],
      "usability-workflow": [
        {
          "id": "usability-workflow-1",
          "persona": "Lab scientist",
          "setting": "Hospital laboratory",
          "theme": "Sample accession",
          "state": "Potential friction",
          "perspective": "Manual specimen identifiers and panel codes may cause duplicate entry or reconciliation work.",
          "action": "Observe barcode mapping and exception recovery; assess errors in a formative study.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-2",
          "persona": "Technologist",
          "setting": "Reference laboratory",
          "theme": "QC and result release",
          "state": "Needs validation",
          "perspective": "Alerts require switching between screens; escalation ownership may be unclear.",
          "action": "Test alert comprehension, acknowledgement and recovery tasks.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-3",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Interpret report",
          "state": "Potential friction",
          "perspective": "The clinician must distinguish analytical positivity from clinical relevance when multiple markers are returned.",
          "action": "Evaluate report comprehension with cases; do not treat this as regulatory validation.",
          "synthetic": true
        }
      ]
    },
    "Diabetes Monitoring & Blood Glucose Monitoring": {
      "csat": [
        {
          "id": "csat-1",
          "persona": "CGM user",
          "setting": "Home",
          "theme": "Sensor onboarding",
          "state": [
            5,
            5
          ],
          "perspective": "Insertion and pairing are manageable with clear setup guidance, but first-day uncertainty remains.",
          "action": "Test onboarding education and first-day support.",
          "synthetic": true
        },
        {
          "id": "csat-2",
          "persona": "Diabetes educator",
          "setting": "Outpatient clinic",
          "theme": "Data interpretation",
          "state": [
            4,
            4
          ],
          "perspective": "Trend displays are useful, though patient reports and clinic downloads are not always easy to reconcile.",
          "action": "Evaluate shared report workflows and staff time.",
          "synthetic": true
        },
        {
          "id": "csat-3",
          "persona": "Patient using insulin",
          "setting": "Home",
          "theme": "Replacement and alerts",
          "state": [
            2,
            3
          ],
          "perspective": "Repeated alarms and waiting for a replacement can disrupt confidence in continued wear.",
          "action": "Investigate alert burden, replacement response and escalation.",
          "synthetic": true
        }
      ],
      "nps": [
        {
          "id": "nps-1",
          "persona": "CGM user",
          "setting": "Home",
          "theme": "Confidence during daily activities",
          "state": [
            9,
            10
          ],
          "perspective": "Would recommend a sensor when trends and simple alerts support a predictable daily routine.",
          "action": "Learn which education and support sustain use.",
          "synthetic": true
        },
        {
          "id": "nps-2",
          "persona": "Diabetes educator",
          "setting": "Outpatient clinic",
          "theme": "Conditional workflow fit",
          "state": [
            8,
            9
          ],
          "perspective": "Recommendation depends on compatible reports, patient capability and access.",
          "action": "Test onboarding and clinic integration barriers.",
          "synthetic": true
        },
        {
          "id": "nps-3",
          "persona": "Former CGM user",
          "setting": "Home",
          "theme": "Affordability and alarm fatigue",
          "state": [
            4,
            6
          ],
          "perspective": "Would hesitate to recommend when recurring costs and notifications outweigh perceived benefit.",
          "action": "Interview discontinuers and examine access interruptions.",
          "synthetic": true
        }
      ],
      "brand-switching": [
        {
          "id": "brand-switching-1",
          "persona": "Insulin user",
          "setting": "Home",
          "theme": "Integrated ecosystem",
          "state": "Retain",
          "perspective": "Existing pump and sensor compatibility makes a switch more complex than selecting a sensor.",
          "action": "Validate approved pairings and transition support.",
          "synthetic": true
        },
        {
          "id": "brand-switching-2",
          "persona": "Non-insulin user",
          "setting": "Community",
          "theme": "Consumer-oriented challenger",
          "state": "Explore",
          "perspective": "Simple setup, transparent cost and understandable data could matter more than an extensive clinical feature set.",
          "action": "Test comprehension and sustained use after novelty fades.",
          "synthetic": true
        },
        {
          "id": "brand-switching-3",
          "persona": "Prescriber",
          "setting": "Outpatient clinic",
          "theme": "Alternative CGM platform",
          "state": "Conditional switch",
          "perspective": "A competing platform could win if coverage, replacement and clinician reporting are easier.",
          "action": "Compare actual coverage and clinic workflow by jurisdiction.",
          "synthetic": true
        }
      ],
      "buying-procurement": [
        {
          "id": "buying-procurement-1",
          "persona": "Endocrinologist",
          "setting": "Outpatient clinic",
          "theme": "Prescription suitability",
          "state": "Initiate",
          "perspective": "Identifies appropriate patients and checks intended use before discussing products.",
          "action": "Prepare eligibility and education materials within labeling.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-2",
          "persona": "Payer / benefits reviewer",
          "setting": "Health plan",
          "theme": "Coverage and documentation",
          "state": "Influence / veto",
          "perspective": "Coverage criteria, documentation and supply channel determine access.",
          "action": "Map current policy, paperwork and fulfillment steps.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-3",
          "persona": "Patient",
          "setting": "Home",
          "theme": "Start and continue",
          "state": "Approve / use",
          "perspective": "Patient accepts the ongoing out-of-pocket cost, training burden and device experience.",
          "action": "Assess affordability and practical onboarding, not only prescription intent.",
          "synthetic": true
        }
      ],
      "adoption-barriers": [
        {
          "id": "adoption-barriers-1",
          "persona": "Newly referred patient",
          "setting": "Outpatient clinic",
          "theme": "Awareness and access",
          "state": "Considering",
          "perspective": "Unclear coverage and fear of insertion delay the first conversation.",
          "action": "Test decision aid and coverage-navigation support.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-2",
          "persona": "New CGM user",
          "setting": "Home",
          "theme": "First sensor and pairing",
          "state": "Trial",
          "perspective": "Phone compatibility, alerts and setup effort create early drop-off risk.",
          "action": "Observe setup and identify support moments.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-3",
          "persona": "Established CGM user",
          "setting": "Home",
          "theme": "Persistence and refill",
          "state": "Routine / expansion",
          "perspective": "Sustained use depends on refill continuity and understanding when to act on trends.",
          "action": "Study persistence and access disruptions with genuine longitudinal data.",
          "synthetic": true
        }
      ],
      "concept-testing": [
        {
          "id": "concept-testing-1",
          "persona": "Non-insulin user",
          "setting": "Home",
          "theme": "Concept A · simplified insights",
          "state": "Explore",
          "perspective": "Prefers a small number of understandable trend explanations to a dashboard of metrics.",
          "action": "Compare comprehension and actionable interpretation.",
          "synthetic": true
        },
        {
          "id": "concept-testing-2",
          "persona": "Insulin user",
          "setting": "Home",
          "theme": "Concept B · adaptive alert settings",
          "state": "Conditional",
          "perspective": "Wants fewer nuisance alerts without losing clinically important notifications.",
          "action": "Assess alert configuration and potential use-related risks.",
          "synthetic": true
        },
        {
          "id": "concept-testing-3",
          "persona": "Diabetes educator",
          "setting": "Outpatient clinic",
          "theme": "Concept C · shared clinic dashboard",
          "state": "Conditional",
          "perspective": "A common report could reduce review time if it fits existing clinical systems.",
          "action": "Prototype the workflow and validate access permissions and interoperability.",
          "synthetic": true
        }
      ],
      "pricing-value": [
        {
          "id": "pricing-value-1",
          "persona": "Insulin user",
          "setting": "Home",
          "theme": "Covered recurring supply",
          "state": "Budget gate",
          "perspective": "Copay predictability and dependable refill matter more than a low introductory price.",
          "action": "Assess plan-specific coverage and ongoing affordability.",
          "synthetic": true
        },
        {
          "id": "pricing-value-2",
          "persona": "Non-insulin user",
          "setting": "Home",
          "theme": "Self-pay subscription",
          "state": "Conditional value",
          "perspective": "Would consider a subscription only if learning remains useful after initial monitoring.",
          "action": "Investigate retention and perceived benefit over time.",
          "synthetic": true
        },
        {
          "id": "pricing-value-3",
          "persona": "Clinic administrator",
          "setting": "Outpatient clinic",
          "theme": "Professional monitoring service",
          "state": "Evidence required",
          "perspective": "A service fee needs clear staffing and clinical-review economics; funding authority may sit elsewhere.",
          "action": "Map reimbursement eligibility and staff time without presuming payment.",
          "synthetic": true
        }
      ],
      "usability-workflow": [
        {
          "id": "usability-workflow-1",
          "persona": "Older adult user",
          "setting": "Home",
          "theme": "Pair sensor",
          "state": "Needs validation",
          "perspective": "Small interface text and unfamiliar phone permissions could complicate setup.",
          "action": "Test accessibility, pairing and recovery with representative users.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-2",
          "persona": "CGM user",
          "setting": "Home",
          "theme": "Interpret alert",
          "state": "Potential friction",
          "perspective": "Frequent notifications may be ignored if their meaning and action are unclear.",
          "action": "Evaluate comprehension and distinguish intended actions from alerts.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-3",
          "persona": "Diabetes educator",
          "setting": "Outpatient clinic",
          "theme": "Review data",
          "state": "Potential friction",
          "perspective": "Multiple portals and missing context make it difficult to reconcile reports.",
          "action": "Observe retrieval and review tasks; assess integration requirements.",
          "synthetic": true
        }
      ]
    },
    "Eye Health": {
      "csat": [
        {
          "id": "csat-1",
          "persona": "Cataract surgeon",
          "setting": "Ambulatory surgery center",
          "theme": "Implant delivery",
          "state": [
            5,
            4
          ],
          "perspective": "Predictable handling and a familiar injector support confidence, although stock variation can disrupt schedules.",
          "action": "Check availability and handling experience by lens class.",
          "synthetic": true
        },
        {
          "id": "csat-2",
          "persona": "Surgical coordinator",
          "setting": "Hospital",
          "theme": "Scheduling and supplies",
          "state": [
            3,
            4
          ],
          "perspective": "Lens confirmation and equipment readiness require coordination across staff.",
          "action": "Investigate order visibility and missed-case prevention.",
          "synthetic": true
        },
        {
          "id": "csat-3",
          "persona": "Cataract patient",
          "setting": "Outpatient clinic",
          "theme": "Expectation setting",
          "state": [
            2,
            2
          ],
          "perspective": "Counseling did not fully explain the possible trade-offs in visual experience and follow-up.",
          "action": "Test clearer patient information and shared decision aids.",
          "synthetic": true
        }
      ],
      "nps": [
        {
          "id": "nps-1",
          "persona": "Cataract surgeon",
          "setting": "Ambulatory surgery center",
          "theme": "Workflow confidence",
          "state": [
            9,
            9
          ],
          "perspective": "Would recommend a system with consistent lens delivery and responsive technical support.",
          "action": "Identify which experience factors influence advocacy.",
          "synthetic": true
        },
        {
          "id": "nps-2",
          "persona": "Optometrist",
          "setting": "Outpatient clinic",
          "theme": "Care continuity",
          "state": [
            7,
            8
          ],
          "perspective": "Recommendation depends on referral communication and predictable post-operative information.",
          "action": "Evaluate handoffs between optometry and surgical practices.",
          "synthetic": true
        },
        {
          "id": "nps-3",
          "persona": "Cataract patient",
          "setting": "Home",
          "theme": "Expectation mismatch",
          "state": [
            5,
            6
          ],
          "perspective": "Would hesitate to recommend when the pre-operative explanation did not prepare them for the recovery experience.",
          "action": "Explore counseling and follow-up needs without attributing symptoms to a device.",
          "synthetic": true
        }
      ],
      "brand-switching": [
        {
          "id": "brand-switching-1",
          "persona": "High-volume surgeon",
          "setting": "Ambulatory surgery center",
          "theme": "Familiar surgical ecosystem",
          "state": "Retain",
          "perspective": "Established phaco, injector and lens workflows reduce uncertainty and switching effort.",
          "action": "Compare transition training and compatibility, not just optical features.",
          "synthetic": true
        },
        {
          "id": "brand-switching-2",
          "persona": "ASC manager",
          "setting": "Ambulatory surgery center",
          "theme": "Service-led challenger",
          "state": "Conditional switch",
          "perspective": "Alternative equipment could be considered if downtime and inventory economics improve.",
          "action": "Gather service SLA and utilization evidence.",
          "synthetic": true
        },
        {
          "id": "brand-switching-3",
          "persona": "Patient counselor",
          "setting": "Outpatient clinic",
          "theme": "Differentiated lens proposition",
          "state": "Explore",
          "perspective": "Preference depends on patient needs and how clearly trade-offs can be explained.",
          "action": "Test neutral, indication-specific counseling material.",
          "synthetic": true
        }
      ],
      "buying-procurement": [
        {
          "id": "buying-procurement-1",
          "persona": "Cataract surgeon",
          "setting": "Ambulatory surgery center",
          "theme": "Clinical selection",
          "state": "Initiate",
          "perspective": "Defines lens classes, equipment needs and evidence relevant to the practice.",
          "action": "Prepare comparable clinical and workflow evidence.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-2",
          "persona": "OR manager",
          "setting": "Hospital",
          "theme": "Operational fit",
          "state": "Influence / veto",
          "perspective": "Checks lens inventory, injector compatibility, turnover and training requirements.",
          "action": "Evaluate set readiness and case logistics.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-3",
          "persona": "ASC administrator",
          "setting": "Ambulatory surgery center",
          "theme": "Commercial decision",
          "state": "Approve",
          "perspective": "Balances equipment placement, consumable costs, reimbursement and patient-pay options.",
          "action": "Develop scenario economics with actual local terms.",
          "synthetic": true
        }
      ],
      "adoption-barriers": [
        {
          "id": "adoption-barriers-1",
          "persona": "Referring optometrist",
          "setting": "Outpatient clinic",
          "theme": "Identify eligible patients",
          "state": "Considering",
          "perspective": "Uncertainty around candidacy and access delays referral or counseling.",
          "action": "Clarify evidence and referral criteria.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-2",
          "persona": "Surgeon",
          "setting": "Ambulatory surgery center",
          "theme": "Trial new technology",
          "state": "Trial",
          "perspective": "Learning curve and consistent case support influence willingness to trial a new lens or platform.",
          "action": "Plan supervised evaluation within labeled use.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-3",
          "persona": "ASC administrator",
          "setting": "Ambulatory surgery center",
          "theme": "Routine program use",
          "state": "Routine / expansion",
          "perspective": "Expansion depends on capacity, stock, informed patient choice and operational reliability.",
          "action": "Track procedure workflow and supply performance.",
          "synthetic": true
        }
      ],
      "concept-testing": [
        {
          "id": "concept-testing-1",
          "persona": "Surgeon",
          "setting": "Ambulatory surgery center",
          "theme": "Concept A · lens planning integration",
          "state": "Explore",
          "perspective": "Combining biometry and planning could reduce duplicate entry if measurements remain traceable.",
          "action": "Compare workflow and data integrity.",
          "synthetic": true
        },
        {
          "id": "concept-testing-2",
          "persona": "Counselor",
          "setting": "Outpatient clinic",
          "theme": "Concept B · expectation tool",
          "state": "Explore",
          "perspective": "Visual trade-off counseling could support informed patient choices if uncertainty is conveyed accurately.",
          "action": "Test patient understanding and neutrality.",
          "synthetic": true
        },
        {
          "id": "concept-testing-3",
          "persona": "OR manager",
          "setting": "Hospital",
          "theme": "Concept C · inventory bundle",
          "state": "Conditional",
          "perspective": "Ready-to-use case packs are attractive only when lens selection and supply flexibility are retained.",
          "action": "Evaluate case preparation and stocking scenarios.",
          "synthetic": true
        }
      ],
      "pricing-value": [
        {
          "id": "pricing-value-1",
          "persona": "Patient",
          "setting": "Outpatient clinic",
          "theme": "Elective upgrade",
          "state": "Budget gate",
          "perspective": "A patient-pay option needs understandable trade-offs, realistic expectations and transparent total cost.",
          "action": "Study affordability and informed preference, not clinical superiority.",
          "synthetic": true
        },
        {
          "id": "pricing-value-2",
          "persona": "ASC administrator",
          "setting": "Ambulatory surgery center",
          "theme": "Equipment placement + consumables",
          "state": "Conditional value",
          "perspective": "Placement may lower initial spend but could create volume commitments and channel dependence.",
          "action": "Compare utilization, maintenance and contract flexibility.",
          "synthetic": true
        },
        {
          "id": "pricing-value-3",
          "persona": "Surgeon",
          "setting": "Hospital",
          "theme": "Premium workflow support",
          "state": "Evidence required",
          "perspective": "Additional training or service may be valuable if it avoids disruptions and supports appropriate use.",
          "action": "Document operational benefit and procurement authority.",
          "synthetic": true
        }
      ],
      "usability-workflow": [
        {
          "id": "usability-workflow-1",
          "persona": "Technician",
          "setting": "Outpatient clinic",
          "theme": "Biometry and data transfer",
          "state": "Potential friction",
          "perspective": "Manual transcription between planning tools may lead to reconciliation steps.",
          "action": "Observe data handoff and independent verification.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-2",
          "persona": "OR nurse",
          "setting": "Ambulatory surgery center",
          "theme": "Lens identification and setup",
          "state": "Needs validation",
          "perspective": "Multiple packages and variants require reliable confirmation under time pressure.",
          "action": "Test identification and setup with representative staff.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-3",
          "persona": "Patient",
          "setting": "Home",
          "theme": "Understand follow-up instructions",
          "state": "Potential friction",
          "perspective": "Patients may struggle to recall what is expected during recovery and when to contact the practice.",
          "action": "Assess accessibility and comprehension of instructions.",
          "synthetic": true
        }
      ]
    },
    "Orthopedics & Sports medicine": {
      "csat": [
        {
          "id": "csat-1",
          "persona": "Orthopedic surgeon",
          "setting": "Hospital OR",
          "theme": "Instrument readiness",
          "state": [
            5,
            5
          ],
          "perspective": "Reliable sets and field expertise support surgical confidence; uncommon configurations need advance planning.",
          "action": "Test set completeness and case readiness processes.",
          "synthetic": true
        },
        {
          "id": "csat-2",
          "persona": "Sterile processing lead",
          "setting": "Hospital",
          "theme": "Turnover and return",
          "state": [
            3,
            4
          ],
          "perspective": "Loaner inventory may arrive late or require additional checks before processing.",
          "action": "Map receipt, cleaning and release constraints.",
          "synthetic": true
        },
        {
          "id": "csat-3",
          "persona": "ASC manager",
          "setting": "Ambulatory surgery center",
          "theme": "Service responsiveness",
          "state": [
            2,
            3
          ],
          "perspective": "Short-notice case changes expose gaps in delivery and backup support.",
          "action": "Assess escalation time and contingency agreements.",
          "synthetic": true
        }
      ],
      "nps": [
        {
          "id": "nps-1",
          "persona": "Orthopedic surgeon",
          "setting": "Hospital OR",
          "theme": "Familiar system and support",
          "state": [
            9,
            10
          ],
          "perspective": "Would recommend a platform when instrumentation and technical support are consistently available.",
          "action": "Explore specific drivers of trust and training.",
          "synthetic": true
        },
        {
          "id": "nps-2",
          "persona": "ASC manager",
          "setting": "Ambulatory surgery center",
          "theme": "Economic fit",
          "state": [
            8,
            7
          ],
          "perspective": "Recommends conditionally if implant and capital commitments align with case mix.",
          "action": "Validate costs per case and utilization.",
          "synthetic": true
        },
        {
          "id": "nps-3",
          "persona": "Sterile processing lead",
          "setting": "Hospital",
          "theme": "Loaner logistics",
          "state": [
            6,
            7
          ],
          "perspective": "Would hesitate to endorse a supplier whose late sets increase workload.",
          "action": "Investigate delivery windows and set completeness.",
          "synthetic": true
        }
      ],
      "brand-switching": [
        {
          "id": "brand-switching-1",
          "persona": "Reconstruction surgeon",
          "setting": "Hospital OR",
          "theme": "Established implant system",
          "state": "Retain",
          "perspective": "Familiarity, longitudinal experience and instruments create meaningful transition barriers.",
          "action": "Evaluate equivalent evidence and training requirements.",
          "synthetic": true
        },
        {
          "id": "brand-switching-2",
          "persona": "ASC director",
          "setting": "Ambulatory surgery center",
          "theme": "Workflow-oriented challenger",
          "state": "Conditional switch",
          "perspective": "A competing system may be viable if case efficiency and supply reliability improve.",
          "action": "Compare operational evidence and contract terms.",
          "synthetic": true
        },
        {
          "id": "brand-switching-3",
          "persona": "Sports medicine surgeon",
          "setting": "Hospital OR",
          "theme": "Repair-focused challenger",
          "state": "Explore",
          "perspective": "Differentiation may come from specific repair technique support and instrument simplicity.",
          "action": "Test procedure-specific evidence rather than broad portfolio claims.",
          "synthetic": true
        }
      ],
      "buying-procurement": [
        {
          "id": "buying-procurement-1",
          "persona": "Surgeon",
          "setting": "Hospital OR",
          "theme": "Clinical preference",
          "state": "Initiate",
          "perspective": "Defines appropriate implant or repair system and clinical evidence requirements.",
          "action": "Develop indication-specific evidence dossier.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-2",
          "persona": "OR / sterile processing lead",
          "setting": "Hospital",
          "theme": "Operational clearance",
          "state": "Influence / veto",
          "perspective": "Checks set turnaround, sterilization workflow, inventory and training.",
          "action": "Run representative case-readiness assessment.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-3",
          "persona": "Value analysis committee",
          "setting": "Health system",
          "theme": "Contract and capital approval",
          "state": "Approve",
          "perspective": "Evaluates lifecycle costs, supplier coverage, capital utilization and standardization.",
          "action": "Model case mix and commercial commitments with verified costs.",
          "synthetic": true
        }
      ],
      "adoption-barriers": [
        {
          "id": "adoption-barriers-1",
          "persona": "Surgeon",
          "setting": "Ambulatory surgery center",
          "theme": "Consider technique",
          "state": "Considering",
          "perspective": "Clinical evidence and learning curve influence whether a new system enters evaluation.",
          "action": "Provide evidence review and appropriate training.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-2",
          "persona": "OR manager",
          "setting": "Hospital OR",
          "theme": "Trial procedure",
          "state": "Trial",
          "perspective": "Instrument sets, staff readiness and technical coverage must align before a trial.",
          "action": "Map staff competencies and case scheduling.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-3",
          "persona": "ASC administrator",
          "setting": "Ambulatory surgery center",
          "theme": "Expand use",
          "state": "Routine / expansion",
          "perspective": "Expansion requires reliable sets and economics across the actual procedure mix.",
          "action": "Validate utilization and supply outcomes over time.",
          "synthetic": true
        }
      ],
      "concept-testing": [
        {
          "id": "concept-testing-1",
          "persona": "Surgeon",
          "setting": "Hospital OR",
          "theme": "Concept A · integrated planning",
          "state": "Explore",
          "perspective": "Planning and execution support may reduce setup complexity if the workflow remains flexible.",
          "action": "Evaluate usability and clinical evidence separately.",
          "synthetic": true
        },
        {
          "id": "concept-testing-2",
          "persona": "Sterile processing lead",
          "setting": "Hospital",
          "theme": "Concept B · streamlined instrument sets",
          "state": "Explore",
          "perspective": "Fewer trays could ease processing if all required configurations remain available.",
          "action": "Assess set completeness and turnaround.",
          "synthetic": true
        },
        {
          "id": "concept-testing-3",
          "persona": "ASC administrator",
          "setting": "Ambulatory surgery center",
          "theme": "Concept C · flexible enabling technology",
          "state": "Conditional",
          "perspective": "A shared or usage-linked system could reduce capital burden if availability is assured.",
          "action": "Test utilization, scheduling and contract risk.",
          "synthetic": true
        }
      ],
      "pricing-value": [
        {
          "id": "pricing-value-1",
          "persona": "Procurement lead",
          "setting": "Health system",
          "theme": "Implant basket agreement",
          "state": "Budget gate",
          "perspective": "Basket discount is attractive only when implant options, service and minimums fit the clinical mix.",
          "action": "Evaluate comparable basket scope and volume commitments.",
          "synthetic": true
        },
        {
          "id": "pricing-value-2",
          "persona": "ASC administrator",
          "setting": "Ambulatory surgery center",
          "theme": "Per-case enabling technology",
          "state": "Conditional value",
          "perspective": "Usage-linked payment may match variable demand but requires transparent inclusions.",
          "action": "Model actual case utilization and service terms.",
          "synthetic": true
        },
        {
          "id": "pricing-value-3",
          "persona": "OR manager",
          "setting": "Hospital OR",
          "theme": "Guaranteed instrument logistics",
          "state": "Evidence required",
          "perspective": "An enhanced service proposition needs evidence of avoided disruptions and staff time.",
          "action": "Collect baseline delayed cases and set turnaround.",
          "synthetic": true
        }
      ],
      "usability-workflow": [
        {
          "id": "usability-workflow-1",
          "persona": "OR nurse",
          "setting": "Hospital OR",
          "theme": "Prepare instruments",
          "state": "Potential friction",
          "perspective": "Similar trays and components can increase selection and verification work.",
          "action": "Test set identification and setup in a representative workflow.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-2",
          "persona": "Surgeon",
          "setting": "Ambulatory surgery center",
          "theme": "Planning interface",
          "state": "Needs validation",
          "perspective": "Workflow changes and screen prompts may interrupt established technique.",
          "action": "Conduct formative interface evaluation, not a performance claim.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-3",
          "persona": "Sterile processing lead",
          "setting": "Hospital",
          "theme": "Reprocess and return",
          "state": "Potential friction",
          "perspective": "Documentation and tracking across loaner sets can add handoffs.",
          "action": "Observe traceability, instructions and reconciliation tasks.",
          "synthetic": true
        }
      ]
    },
    "Advanced wound management": {
      "csat": [
        {
          "id": "csat-1",
          "persona": "Tissue viability nurse",
          "setting": "Acute hospital",
          "theme": "Clinical training",
          "state": [
            5,
            4
          ],
          "perspective": "Practical dressing and pump training supports confidence, but rotating staff need access to refresher material.",
          "action": "Test access to role-specific training and escalation.",
          "synthetic": true
        },
        {
          "id": "csat-2",
          "persona": "Discharge coordinator",
          "setting": "Acute hospital",
          "theme": "Pump delivery and handoff",
          "state": [
            2,
            2
          ],
          "perspective": "Discharge plans can be disrupted when equipment and community ownership are not aligned.",
          "action": "Map delivery confirmation and handoff accountability.",
          "synthetic": true
        },
        {
          "id": "csat-3",
          "persona": "Community nurse",
          "setting": "Home care",
          "theme": "Consumables and escalation",
          "state": [
            3,
            3
          ],
          "perspective": "Care continuity depends on timely supplies and a clear technical support route.",
          "action": "Validate refill and out-of-hours response expectations.",
          "synthetic": true
        }
      ],
      "nps": [
        {
          "id": "nps-1",
          "persona": "Wound specialist",
          "setting": "Acute hospital",
          "theme": "Training and therapy continuity",
          "state": [
            9,
            9
          ],
          "perspective": "Would recommend a supplier that supports appropriate therapy use and rapid problem resolution.",
          "action": "Test which support behaviors create genuine advocacy.",
          "synthetic": true
        },
        {
          "id": "nps-2",
          "persona": "Procurement lead",
          "setting": "Health system",
          "theme": "Contract and service fit",
          "state": [
            7,
            8
          ],
          "perspective": "Recommendation is conditional on supply assurance and transparent episode economics.",
          "action": "Evaluate tender and service requirements independently.",
          "synthetic": true
        },
        {
          "id": "nps-3",
          "persona": "Community nurse",
          "setting": "Home care",
          "theme": "Unresolved handoffs",
          "state": [
            4,
            5
          ],
          "perspective": "Would hesitate when pump ownership, consumable availability and escalation responsibilities are unclear.",
          "action": "Explore cross-setting handoff failures and recovery.",
          "synthetic": true
        }
      ],
      "brand-switching": [
        {
          "id": "brand-switching-1",
          "persona": "Tissue viability nurse",
          "setting": "Acute hospital",
          "theme": "Familiar therapy system",
          "state": "Retain",
          "perspective": "Clinical familiarity and training reduce disruption when staff routinely use a pump system.",
          "action": "Assess competency and transition plan for an alternative.",
          "synthetic": true
        },
        {
          "id": "brand-switching-2",
          "persona": "Procurement lead",
          "setting": "Health system",
          "theme": "Service-led challenger",
          "state": "Conditional switch",
          "perspective": "An alternative supplier could be considered if equivalent therapy evidence and measurable service reliability are available.",
          "action": "Compare actual service SLAs and episode costs without asserting brand superiority.",
          "synthetic": true
        },
        {
          "id": "brand-switching-3",
          "persona": "Community nurse",
          "setting": "Home care",
          "theme": "Portable therapy alternative",
          "state": "Explore",
          "perspective": "Portability is attractive if appropriate wound selection, supply and escalation can be supported.",
          "action": "Validate suitability and home-care workflow.",
          "synthetic": true
        }
      ],
      "buying-procurement": [
        {
          "id": "buying-procurement-1",
          "persona": "Wound care lead",
          "setting": "Acute hospital",
          "theme": "Clinical shortlist",
          "state": "Initiate",
          "perspective": "Defines therapy indications, training requirements and expected clinical support.",
          "action": "Prepare relevant clinical evidence and service plan.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-2",
          "persona": "Device library / discharge lead",
          "setting": "Acute hospital",
          "theme": "Operational approval",
          "state": "Influence / veto",
          "perspective": "Checks pump availability, delivery, cleaning, return and cross-setting responsibility.",
          "action": "Map hospital-to-home device and service handoffs.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-3",
          "persona": "Procurement lead",
          "setting": "Health system",
          "theme": "Award and governance",
          "state": "Approve",
          "perspective": "Compares total episode economics, contracts, supply assurance and response commitments.",
          "action": "Build transparent cost and service metrics by setting.",
          "synthetic": true
        }
      ],
      "adoption-barriers": [
        {
          "id": "adoption-barriers-1",
          "persona": "Community nurse",
          "setting": "Home care",
          "theme": "Identify appropriate therapy",
          "state": "Considering",
          "perspective": "Access to specialist advice and confidence with patient selection influence initiation.",
          "action": "Study referral and training needs.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-2",
          "persona": "Discharge coordinator",
          "setting": "Acute hospital",
          "theme": "Transfer to home",
          "state": "Trial",
          "perspective": "The therapy may be delayed if equipment, supplies and nursing arrangements are not confirmed together.",
          "action": "Validate discharge checkpoints and responsible party.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-3",
          "persona": "Device library lead",
          "setting": "Health system",
          "theme": "Routine and return",
          "state": "Routine / expansion",
          "perspective": "Scaling requires reliable retrieval, cleaning, availability and clear exception handling.",
          "action": "Measure actual turnaround and interruptions before estimating capacity.",
          "synthetic": true
        }
      ],
      "concept-testing": [
        {
          "id": "concept-testing-1",
          "persona": "Community nurse",
          "setting": "Home care",
          "theme": "Concept A · integrated home support",
          "state": "Explore",
          "perspective": "A single contact for troubleshooting, replacement and supply could reduce coordination burden.",
          "action": "Test service ownership and availability across settings.",
          "synthetic": true
        },
        {
          "id": "concept-testing-2",
          "persona": "Discharge coordinator",
          "setting": "Acute hospital",
          "theme": "Concept B · confirmed transfer pathway",
          "state": "Explore",
          "perspective": "Delivery confirmation and named community handoff could prevent discharge-day uncertainty.",
          "action": "Prototype workflow and measure handoff reliability.",
          "synthetic": true
        },
        {
          "id": "concept-testing-3",
          "persona": "Procurement lead",
          "setting": "Health system",
          "theme": "Concept C · outcome-linked service bundle",
          "state": "Conditional",
          "perspective": "A bundle is interesting if service measures are auditable and payment responsibilities are clear.",
          "action": "Test contract options and realistic measurement boundaries.",
          "synthetic": true
        }
      ],
      "pricing-value": [
        {
          "id": "pricing-value-1",
          "persona": "Procurement lead",
          "setting": "Acute hospital",
          "theme": "Pump + consumables bundle",
          "state": "Budget gate",
          "perspective": "Bundled pricing is attractive when included maintenance and replacement are explicit.",
          "action": "Compare episode economics and service inclusions.",
          "synthetic": true
        },
        {
          "id": "pricing-value-2",
          "persona": "Community care manager",
          "setting": "Home care",
          "theme": "Per-episode support",
          "state": "Conditional value",
          "perspective": "Payment per episode could align service cost with therapy use if responsibility and duration are clear.",
          "action": "Map funding, collection and exception terms.",
          "synthetic": true
        },
        {
          "id": "pricing-value-3",
          "persona": "Wound specialist",
          "setting": "Acute hospital",
          "theme": "Enhanced education and advice",
          "state": "Evidence required",
          "perspective": "Extra service spend requires demonstrable improvement in workflow or appropriate therapy use.",
          "action": "Define service utilization and measurable value; test payer authority.",
          "synthetic": true
        }
      ],
      "usability-workflow": [
        {
          "id": "usability-workflow-1",
          "persona": "Ward nurse",
          "setting": "Acute hospital",
          "theme": "Set up pump and dressing",
          "state": "Needs validation",
          "perspective": "Rotating staff may need clear setup and alarm-response guidance.",
          "action": "Assess task comprehension with representative intended users.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-2",
          "persona": "Community nurse",
          "setting": "Home care",
          "theme": "Troubleshoot interruptions",
          "state": "Potential friction",
          "perspective": "Different escalation routes and limited supplies could delay resolution.",
          "action": "Observe support handoffs and evaluate instruction clarity.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-3",
          "persona": "Patient",
          "setting": "Home",
          "theme": "Understand device status",
          "state": "Potential friction",
          "perspective": "Mobility and alarm messages may be difficult to interpret without clear support information.",
          "action": "Test accessible patient education and escalation comprehension.",
          "synthetic": true
        }
      ]
    },
    "Clinical laboratory services": {
      "csat": [
        {
          "id": "csat-1",
          "persona": "Lab operations director",
          "setting": "Health system",
          "theme": "Turnaround visibility",
          "state": [
            5,
            5
          ],
          "perspective": "Reliable routine TAT is valued, but status visibility for delayed specimens matters when exceptions occur.",
          "action": "Investigate exception alerts and TAT percentile reporting.",
          "synthetic": true
        },
        {
          "id": "csat-2",
          "persona": "Physician practice manager",
          "setting": "Outpatient clinic",
          "theme": "Specimen pickup and results",
          "state": [
            4,
            4
          ],
          "perspective": "Routine pickup is predictable; missing information requires repeated calls and manual tracking.",
          "action": "Map accession and result-status communication.",
          "synthetic": true
        },
        {
          "id": "csat-3",
          "persona": "Medical director",
          "setting": "Reference laboratory",
          "theme": "Specialty consultation",
          "state": [
            3,
            3
          ],
          "perspective": "Complex results require timely interpretive support and a clear contact path.",
          "action": "Test consultation routing and response commitments.",
          "synthetic": true
        }
      ],
      "nps": [
        {
          "id": "nps-1",
          "persona": "Lab operations director",
          "setting": "Health system",
          "theme": "Reliable service",
          "state": [
            9,
            10
          ],
          "perspective": "Would recommend a lab partner with dependable logistics and transparent exception handling.",
          "action": "Identify reliable service attributes with operational evidence.",
          "synthetic": true
        },
        {
          "id": "nps-2",
          "persona": "Practice manager",
          "setting": "Outpatient clinic",
          "theme": "Conditional convenience",
          "state": [
            7,
            9
          ],
          "perspective": "Recommendation depends on payer access, ordering ease and response to unresolved issues.",
          "action": "Study ordering and billing friction separately.",
          "synthetic": true
        },
        {
          "id": "nps-3",
          "persona": "Physician",
          "setting": "Outpatient clinic",
          "theme": "Delayed complex answers",
          "state": [
            5,
            7
          ],
          "perspective": "Would hesitate to endorse a service if interpretation and status are difficult to obtain.",
          "action": "Assess consultation availability and report clarity.",
          "synthetic": true
        }
      ],
      "brand-switching": [
        {
          "id": "brand-switching-1",
          "persona": "Health-system executive",
          "setting": "Health system",
          "theme": "Established reference partner",
          "state": "Retain",
          "perspective": "Interfaces, payer contracts and specimen routes create practical switching costs.",
          "action": "Map migration and network implications.",
          "synthetic": true
        },
        {
          "id": "brand-switching-2",
          "persona": "Lab director",
          "setting": "Hospital laboratory",
          "theme": "Specialty service challenger",
          "state": "Conditional switch",
          "perspective": "A competing lab may win complex tests if menu, TAT and consultative expertise are demonstrated.",
          "action": "Compare like-for-like tests and evidence.",
          "synthetic": true
        },
        {
          "id": "brand-switching-3",
          "persona": "Practice manager",
          "setting": "Outpatient clinic",
          "theme": "Convenience-led challenger",
          "state": "Explore",
          "perspective": "Easier ordering, pickup and status access could influence referral preference.",
          "action": "Validate payer network and actual workflow improvements.",
          "synthetic": true
        }
      ],
      "buying-procurement": [
        {
          "id": "buying-procurement-1",
          "persona": "Medical director",
          "setting": "Hospital laboratory",
          "theme": "Clinical scope",
          "state": "Initiate",
          "perspective": "Defines menu, quality requirements and interpretive support needed for send-outs.",
          "action": "Provide clinical validation and test stewardship evidence.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-2",
          "persona": "Lab operations / IT",
          "setting": "Health system",
          "theme": "Integration clearance",
          "state": "Influence / veto",
          "perspective": "Checks interfaces, pickup, specimen handling, TAT and downtime contingency.",
          "action": "Demonstrate end-to-end workflow and interface testing.",
          "synthetic": true
        },
        {
          "id": "buying-procurement-3",
          "persona": "Finance / procurement",
          "setting": "Health system",
          "theme": "Contract approval",
          "state": "Approve",
          "perspective": "Evaluates price, payer mix, service commitments and integration costs.",
          "action": "Develop comparable total-cost and service assumptions.",
          "synthetic": true
        }
      ],
      "adoption-barriers": [
        {
          "id": "adoption-barriers-1",
          "persona": "Physician",
          "setting": "Outpatient clinic",
          "theme": "Order appropriate test",
          "state": "Considering",
          "perspective": "Uncertainty about menu and coverage can deter new ordering.",
          "action": "Test ordering guidance and coverage information.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-2",
          "persona": "IT lead",
          "setting": "Health system",
          "theme": "Interface rollout",
          "state": "Trial",
          "perspective": "Mapping and exception testing are required before routine exchange of orders and results.",
          "action": "Plan acceptance criteria and data reconciliation.",
          "synthetic": true
        },
        {
          "id": "adoption-barriers-3",
          "persona": "Lab operations director",
          "setting": "Health system",
          "theme": "Scale service",
          "state": "Routine / expansion",
          "perspective": "Growth depends on specimen logistics, TAT, interface reliability and escalation ownership.",
          "action": "Track operational baseline and actual service performance.",
          "synthetic": true
        }
      ],
      "concept-testing": [
        {
          "id": "concept-testing-1",
          "persona": "Lab operations director",
          "setting": "Health system",
          "theme": "Concept A · pending-work dashboard",
          "state": "Explore",
          "perspective": "Unified pending and exception visibility could support escalation without manual reconciliation.",
          "action": "Test integration with existing systems and timeliness.",
          "synthetic": true
        },
        {
          "id": "concept-testing-2",
          "persona": "Medical director",
          "setting": "Hospital laboratory",
          "theme": "Concept B · stewardship advisory",
          "state": "Conditional",
          "perspective": "Clinical recommendations may be useful if evidence is transparent and governance is clear.",
          "action": "Evaluate decision utility and false-alert burden.",
          "synthetic": true
        },
        {
          "id": "concept-testing-3",
          "persona": "IT lead",
          "setting": "Health system",
          "theme": "Concept C · embedded workflow",
          "state": "Explore",
          "perspective": "In-workflow results and actionable exceptions may be preferable to a separate portal.",
          "action": "Prototype role-specific access and workflow integration.",
          "synthetic": true
        }
      ],
      "pricing-value": [
        {
          "id": "pricing-value-1",
          "persona": "Finance leader",
          "setting": "Health system",
          "theme": "Per requisition agreement",
          "state": "Budget gate",
          "perspective": "Unit pricing requires comparable test mix, payer coverage and transport terms.",
          "action": "Evaluate realized economics rather than nominal fees.",
          "synthetic": true
        },
        {
          "id": "pricing-value-2",
          "persona": "Lab director",
          "setting": "Hospital laboratory",
          "theme": "Modular analytics subscription",
          "state": "Conditional value",
          "perspective": "A module is attractive if it solves a defined problem and is compatible with existing data.",
          "action": "Measure baseline time, quality and integration costs.",
          "synthetic": true
        },
        {
          "id": "pricing-value-3",
          "persona": "Medical director",
          "setting": "Reference laboratory",
          "theme": "Consultative service bundle",
          "state": "Evidence required",
          "perspective": "Advisory support may justify spend if it changes decisions and improves appropriate utilization.",
          "action": "Validate consultation usage and decision impact.",
          "synthetic": true
        }
      ],
      "usability-workflow": [
        {
          "id": "usability-workflow-1",
          "persona": "Practice staff",
          "setting": "Outpatient clinic",
          "theme": "Order and label",
          "state": "Potential friction",
          "perspective": "Multiple fields and missing test codes may require manual correction.",
          "action": "Observe order entry and specimen reconciliation.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-2",
          "persona": "Lab technologist",
          "setting": "Hospital laboratory",
          "theme": "Monitor pending specimens",
          "state": "Needs validation",
          "perspective": "Fragmented queues make exception prioritization difficult.",
          "action": "Test unified queue and escalation workflow.",
          "synthetic": true
        },
        {
          "id": "usability-workflow-3",
          "persona": "Physician",
          "setting": "Outpatient clinic",
          "theme": "Retrieve and interpret result",
          "state": "Potential friction",
          "perspective": "Switching portals and searching for interpretation interrupt clinical work.",
          "action": "Evaluate embedded access, comprehension and consultation needs.",
          "synthetic": true
        }
      ]
    }
  },
  "methodSources": {
    "csat": [
      "Qualtrics — CSAT calculation",
      "https://www.qualtrics.com/articles/customer-experience/service-metrics/"
    ],
    "nps": [
      "Bain — Net Promoter Score methodology",
      "https://www.netpromotersystem.com/about/measuring-your-net-promoter-score/"
    ],
    "preference": [
      "ISPOR — stated-preference research design",
      "https://www.ispor.org/publications/journals/value-in-health/abstract/Volume-14--Issue-4/Conjoint-Analysis-Applications-in-Health-a-Checklist--A-Report-of-the-ISPOR-Good-Research-Practices-for-Conjoint-Analysis-Task-Force"
    ],
    "procurement": [
      "WHO — procurement principles and processes",
      "https://www.who.int/about/accountability/procurement/principles-and-processes"
    ],
    "workflow": [
      "AHRQ — workflow assessment toolkit",
      "https://digital.ahrq.gov/health-it-tools-and-resources/evaluation-resources/workflow-assessment-health-it-toolkit"
    ],
    "human": [
      "FDA — human factors and medical devices",
      "https://www.fda.gov/medical-devices/device-advice-comprehensive-regulatory-assistance/human-factors-and-medical-devices"
    ]
  },
  "designReference": "https://github.com/AtanuBarik/quest-intelligence-360/tree/3eb5e57be08dbd87e1328b5c5a6bdf0330adcf69/integrations"
};
/* Additional qualitative-first PMR research families. */
(function(){const add={
  "definitions": [
    {
      "id": "customer-effort",
      "title": "Customer Effort & Service Recovery (CES)",
      "group": "Customer experience",
      "icon": "effort",
      "kicker": "Resolution friction",
      "overview": "Understand the work a customer must do to resolve a service issue, separate from satisfaction or recommendation.",
      "question": "Where does the service burden move from the supplier to the customer, and how can it be removed?",
      "method": "Transactional effort interviews with an ordinal easy-to-difficult prompt. This example uses qualitative effort categories, not a calculated CES benchmark.",
      "source": [
        "Qualtrics — Customer Effort Score",
        "https://www.qualtrics.com/articles/customer-experience/customer-effort-score/"
      ],
      "visual": "Service effort friction map",
      "output": "Resolution pathway and service recovery priorities",
      "roles": [
        0,
        1,
        2,
        3
      ],
      "fields": [
        "Task / touchpoint",
        "Effort driver",
        "Recovery owner"
      ]
    },
    {
      "id": "patient-preference",
      "title": "Patient & Caregiver Preferences",
      "group": "Product innovation",
      "icon": "patient",
      "kicker": "Benefit–burden trade-offs",
      "overview": "Explore how patients and caregivers evaluate device or diagnostic options, acceptable burdens and important outcomes.",
      "question": "Which trade-offs are acceptable to different patients, and which conditions cannot be compromised?",
      "method": "Concept elicitation and qualitative preference interviews before any validated stated-preference study; no benefit-risk utilities or clinical outcomes are estimated.",
      "source": [
        "FDA — patient preference information in medical device decisions",
        "https://www.fda.gov/about-fda/division-patient-centered-development/patient-preference-information-ppi-medical-device-decision-making"
      ],
      "visual": "Preference trade-off canvas",
      "output": "Patient-centered attributes and proposed evidence needs",
      "roles": [
        0,
        1,
        2,
        3,
        4
      ],
      "fields": [
        "Desired outcome",
        "Trade-off / condition",
        "Non-negotiable"
      ]
    },
    {
      "id": "needs-segmentation",
      "title": "Needs-based Segmentation & Personas",
      "group": "Market development",
      "icon": "segment",
      "kicker": "Needs, motivations and behaviors",
      "overview": "Identify behavioral need states and evidence preferences rather than grouping customers only by title or geography.",
      "question": "How should positioning, support and engagement change for distinct need-based archetypes?",
      "method": "Purposeful qualitative contrast of motivations, constraints and observed decision behavior; archetypes are hypotheses, not statistically validated clusters.",
      "source": [
        "CDC — audience research and communication development",
        "https://www.cdc.gov/ccindex/tool/appendix-a.html"
      ],
      "visual": "Needs-to-engagement matrix",
      "output": "Hypothesis-led persona segmentation and targeting",
      "roles": [
        0,
        1,
        2,
        3,
        4
      ],
      "fields": [
        "Core need",
        "Decision behavior",
        "Engagement preference"
      ]
    },
    {
      "id": "message-testing",
      "title": "Messaging & Claims Research",
      "group": "Commercial intelligence",
      "icon": "message",
      "kicker": "Comprehension and credibility",
      "overview": "Test proposed non-promotional statements for comprehension, relevance, credibility and unintended interpretation.",
      "question": "Which proposed messages are understood as intended, and what evidence or wording is needed?",
      "method": "Cognitive interviews and message pretesting with neutral stimuli; all claims require substantiation and local regulatory review.",
      "source": [
        "CDC — testing messages and materials",
        "https://www.cdc.gov/health-literacy/php/develop-materials/testing-messages-materials.html"
      ],
      "visual": "Message comprehension ladder",
      "output": "Evidence-backed messaging refinement",
      "roles": [
        0,
        1,
        2,
        3,
        4
      ],
      "fields": [
        "Proposed message",
        "Interpretation risk",
        "Required proof"
      ]
    },
    {
      "id": "payer-access",
      "title": "Payer, Reimbursement & Market Access",
      "group": "Market development",
      "icon": "shield",
      "kicker": "Coverage and funding decision gates",
      "overview": "Explore payer and access stakeholder evidence requirements, funding constraints and administrative barriers, separate from buyer preference or product pricing.",
      "question": "What clinical, economic and implementation evidence is needed for coverage, funding or continued access?",
      "method": "Qualitative payer, HTA and reimbursement interviews; distinguish authorization, coverage, coding, payment and local delivery. Scenarios are not actual coverage decisions.",
      "source": [
        "WHO — health technology assessment of medical devices, 2nd ed.",
        "https://www.who.int/publications/i/item/9789240110878"
      ],
      "visual": "Access evidence gate board",
      "output": "Evidence requirements and access research plan",
      "roles": [
        0,
        1,
        2,
        3,
        4
      ],
      "fields": [
        "Funding decision",
        "Evidence hurdle",
        "Validation owner"
      ]
    },
    {
      "id": "education-training",
      "title": "Medical Education & Training Needs",
      "group": "Product innovation",
      "icon": "training",
      "kicker": "Confidence and capability building",
      "overview": "Identify learning needs, preferred delivery formats, reinforcement and assessment of understanding, distinct from product usability or satisfaction.",
      "question": "What should different stakeholders learn, how should education be delivered, and how should understanding be checked?",
      "method": "Learning-needs interviews, teach-back or show-me exercises, and formative assessment; fictional cases are not competency validation.",
      "source": [
        "AHRQ — teach-back approach",
        "https://www.ahrq.gov/patient-safety/reports/engage/teachback.html"
      ],
      "visual": "Learning pathway and reinforcement map",
      "output": "Persona-specific education and capability plan",
      "roles": [
        0,
        1,
        2,
        4
      ],
      "fields": [
        "Learning objective",
        "Preferred format",
        "Assessment / reinforcement"
      ]
    }
  ],
  "domainData": {
    "Immunodiagnostics": {
      "customer-effort": [
        {
          "id": "customer-effort-1",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Resolve ambiguous component report",
          "state": "Moderate effort",
          "perspective": "A result alone does not answer whether a sensitization pattern warrants more clinical investigation. The clinician contacts the laboratory and repeats the context with another person.",
          "action": "Test a single consultation request with linked clinical context and a documented response route.",
          "details": [
            "Interpretation query",
            "Repeated context and transfers",
            "Specialist laboratory support"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-2",
          "persona": "Laboratory supervisor",
          "setting": "Hospital laboratory",
          "theme": "Resolve analyzer exception",
          "state": "High effort",
          "perspective": "Instrument downtime requires separate technical and consumable tickets; staff re-enter serial numbers and lose the estimated resolution time.",
          "action": "Observe ticket handoffs and test one case identifier, agreed escalation and status visibility.",
          "details": [
            "Analyzer support",
            "Duplicate tickets and uncertainty",
            "Technical service lead"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-3",
          "persona": "Practice nurse",
          "setting": "Outpatient clinic",
          "theme": "Check specimen requirements",
          "state": "Low effort",
          "perspective": "An accessible current collection guide would let the team confirm sample handling before the appointment without calling multiple numbers.",
          "action": "Evaluate guide discoverability and version control with clinic staff.",
          "details": [
            "Collection preparation",
            "Information found without handoff",
            "Laboratory customer support"
          ],
          "synthetic": true
        }
      ],
      "patient-preference": [
        {
          "id": "patient-preference-1",
          "persona": "Adult with suspected food allergy",
          "setting": "Specialist clinic",
          "theme": "Understand a diagnostic result",
          "state": "Clarity first",
          "perspective": "The patient values a clear explanation of what a positive result means more than receiving an extensive list of markers. Uncertainty is acceptable if the next clinical step is clear.",
          "action": "Elicit preferred explanation formats and test understanding with a clinician; do not equate sensitization with clinical allergy.",
          "details": [
            "Understand personal implications",
            "Accept further testing if explained",
            "No unsupported diagnosis"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-2",
          "persona": "Parent caregiver",
          "setting": "Pediatric clinic",
          "theme": "Minimize repeat specimen visits",
          "state": "Burden sensitive",
          "perspective": "A parent may accept a staged test pathway if it avoids unnecessary sample collection and makes follow-up predictable.",
          "action": "Explore visit, specimen and uncertainty trade-offs with caregivers and pediatric specialists.",
          "details": [
            "Reduce repeat visits",
            "Accept staged testing with rationale",
            "Appropriate clinician oversight"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-3",
          "persona": "Adult undergoing autoimmune evaluation",
          "setting": "Outpatient clinic",
          "theme": "Trust the diagnostic pathway",
          "state": "Confidence sensitive",
          "perspective": "The individual wants an understandable explanation of equivocal results and when a specialist might review them, rather than a definitive promise from one test.",
          "action": "Use qualitative interviews to elicit meaningful outcomes and tolerance for uncertain results.",
          "details": [
            "Clear next step",
            "Accept diagnostic uncertainty with support",
            "No false reassurance"
          ],
          "synthetic": true
        }
      ],
      "needs-segmentation": [
        {
          "id": "needs-segmentation-1",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Clinical specificity seeker",
          "state": "Evidence-led",
          "perspective": "This archetype values assay interpretation and clinical decision relevance; broader panels are not inherently attractive if they create ambiguous findings.",
          "action": "Test a clinical-utility and interpretation-led value proposition with diverse allergists.",
          "details": [
            "Actionable interpretation",
            "Evaluates assay evidence before switching",
            "Specialist case-based discussion"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-2",
          "persona": "Laboratory operations lead",
          "setting": "Hospital laboratory",
          "theme": "Workflow reliability optimizer",
          "state": "Workflow-led",
          "perspective": "The archetype seeks predictable run performance, training and fewer exceptions; an added assay must fit capacity and reporting routines.",
          "action": "Map current workflow and verify total burden for competing platforms.",
          "details": [
            "Reliable throughput",
            "Requires workflow trial and service plan",
            "On-site workflow review"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-3",
          "persona": "Purchasing manager",
          "setting": "Regional laboratory network",
          "theme": "Standardization steward",
          "state": "Economics-led",
          "perspective": "The archetype weighs supply reliability, platform consolidation and contractual predictability; specialty flexibility must be retained.",
          "action": "Validate procurement and lab director alignment rather than assuming a low price wins.",
          "details": [
            "Network standardization",
            "Seeks contractual and service evidence",
            "Joint account review"
          ],
          "synthetic": true
        }
      ],
      "message-testing": [
        {
          "id": "message-testing-1",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Component-level interpretation",
          "state": "Needs qualification",
          "perspective": "The phrase 'more precise results' may be understood as a stronger diagnostic claim than the assay evidence supports.",
          "action": "Test a neutral description of reported components and the role of clinical correlation; review approved labeling.",
          "details": [
            "Additional component-level information",
            "Could imply definitive diagnosis",
            "Assay-specific evidence and intended use"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-2",
          "persona": "Laboratory director",
          "setting": "Hospital laboratory",
          "theme": "Workflow consistency",
          "state": "Potentially clear",
          "perspective": "A statement about reduced manual steps is relevant only if the comparison uses the same workflow and assay menu.",
          "action": "Validate time-and-motion evidence and specify the comparator before making an efficiency claim.",
          "details": [
            "Designed for streamlined workflows",
            "Unclear baseline and exceptions",
            "Comparable workflow study"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-3",
          "persona": "Rheumatologist",
          "setting": "Outpatient clinic",
          "theme": "Reflex testing information",
          "state": "Needs proof",
          "perspective": "An automated reflex message could be interpreted as clinically appropriate for every patient, despite ordering and pathway differences.",
          "action": "Test wording that clarifies configured reflex rules and clinician responsibility.",
          "details": [
            "Configurable reflex pathway",
            "Could imply universal clinical appropriateness",
            "Validated rules and local pathway"
          ],
          "synthetic": true
        }
      ],
      "payer-access": [
        {
          "id": "payer-access-1",
          "persona": "Payer medical policy reviewer",
          "setting": "Health insurer",
          "theme": "Specialty assay medical necessity",
          "state": "Coverage evidence",
          "perspective": "The hypothetical payer wants a defined intended-use population and evidence that results inform a management decision beyond routine testing.",
          "action": "Gather indication-specific coverage policies, clinical utility studies and claims definitions.",
          "details": [
            "Whether indication is covered",
            "Incremental management utility",
            "Medical policy reviewer"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-2",
          "persona": "Lab reimbursement lead",
          "setting": "Reference laboratory",
          "theme": "Code and reportable result mapping",
          "state": "Coding / payment",
          "perspective": "A code may exist but the laboratory still needs a defensible mapping from assay to documentation and contract terms.",
          "action": "Review actual coding guidance, payer rules and denial reasons with reimbursement specialists.",
          "details": [
            "Billable service definition",
            "Code is not a guarantee of payment",
            "Reimbursement team"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-3",
          "persona": "Hospital lab director",
          "setting": "Health system",
          "theme": "Specialty menu implementation",
          "state": "Delivery feasibility",
          "perspective": "The stakeholder needs a local budget case that accounts for repeat testing, staffing, referral alternatives and volume uncertainty.",
          "action": "Construct a pathway cost comparison with measured local activity and test stewardship.",
          "details": [
            "Local funding and adoption",
            "Operational and budget impact",
            "Lab finance and clinical leadership"
          ],
          "synthetic": true
        }
      ],
      "education-training": [
        {
          "id": "education-training-1",
          "persona": "Allergist",
          "setting": "Specialist clinic",
          "theme": "Interpret component patterns",
          "state": "Learn",
          "perspective": "The clinician wants contextual examples rather than a catalog of assay features; educational content should explain the limits of results.",
          "action": "Co-design case-based sessions with approved examples and check reasoning in a vignette.",
          "details": [
            "Interpret results within context",
            "Case-based specialist session",
            "Clinical vignette discussion"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-2",
          "persona": "Lab scientist",
          "setting": "Hospital laboratory",
          "theme": "Manage lot changes and QC",
          "state": "Practice",
          "perspective": "New staff need supervised practice with exception handling and documentation rather than a one-time product tour.",
          "action": "Use a trainer-approved sandbox and assess the documented workflow.",
          "details": [
            "Recognize and escalate QC exception",
            "Hands-on supervised practice",
            "Observed task and feedback"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-3",
          "persona": "Referral coordinator",
          "setting": "Outpatient clinic",
          "theme": "Explain follow-up process",
          "state": "Reinforce",
          "perspective": "Referral staff need short, accessible refreshers that distinguish preparation, result availability and referral decisions.",
          "action": "Develop a current job aid and verify understanding of the escalation contact.",
          "details": [
            "Communicate next steps",
            "Short searchable job aid",
            "Teach-back and periodic refresh"
          ],
          "synthetic": true
        }
      ]
    },
    "Diabetes Monitoring & Blood Glucose Monitoring": {
      "customer-effort": [
        {
          "id": "customer-effort-1",
          "persona": "CGM user",
          "setting": "Home",
          "theme": "Replace failed sensor",
          "state": "High effort",
          "perspective": "A replacement request may require repeating product details between the app, distributor and support team while the user worries about a monitoring gap.",
          "action": "Map replacement handoffs and test a single verified ticket with clear status and escalation.",
          "details": [
            "Replacement request",
            "Repeated authentication and supplier handoff",
            "Customer support"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-2",
          "persona": "Diabetes educator",
          "setting": "Diabetes clinic",
          "theme": "Resolve app pairing question",
          "state": "Moderate effort",
          "perspective": "The educator may need to identify the phone version, app and device generation before locating an appropriate support resource.",
          "action": "Test a searchable model-specific troubleshooting directory and escalation process.",
          "details": [
            "Connectivity support",
            "Multiple compatibility lookups",
            "Digital support"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-3",
          "persona": "Pharmacy technician",
          "setting": "Retail pharmacy",
          "theme": "Confirm refill availability",
          "state": "Low effort",
          "perspective": "A reliable stock confirmation with an estimated collection date reduces repeated calls by the patient and pharmacy.",
          "action": "Evaluate status notifications and fulfillment exceptions with actual pharmacies.",
          "details": [
            "Refill fulfillment",
            "Clear stock status",
            "Distribution partner"
          ],
          "synthetic": true
        }
      ],
      "patient-preference": [
        {
          "id": "patient-preference-1",
          "persona": "Adult using CGM",
          "setting": "Home",
          "theme": "Reduce nighttime interruptions",
          "state": "Burden sensitive",
          "perspective": "The user values informative alerts but may feel overwhelmed by frequent notifications. Individual needs depend on treatment and clinician guidance.",
          "action": "Elicit alert burden and preferred information without making recommendations about safety settings.",
          "details": [
            "Useful notifications",
            "Accept alerts when actionable",
            "Preserve clinically appropriate safety features"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-2",
          "persona": "Parent caregiver",
          "setting": "Home / school",
          "theme": "Share glucose information",
          "state": "Confidence sensitive",
          "perspective": "A caregiver wants reassurance that a child and responsible adults understand who receives information and what each person should do.",
          "action": "Explore permissions, privacy and shared-care expectations with families and clinicians.",
          "details": [
            "Coordinated oversight",
            "Accept sharing with appropriate consent",
            "Privacy and safe role boundaries"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-3",
          "persona": "Adult considering CGM",
          "setting": "Primary care",
          "theme": "Wear comfort and cost",
          "state": "Value sensitive",
          "perspective": "The individual may prefer unobtrusive monitoring but is concerned about recurring cost and whether the data is useful for their treatment.",
          "action": "Test benefit-burden concepts across eligible treatment groups; distinguish willingness from coverage.",
          "details": [
            "Comfortable sustained use",
            "Accept recurring effort if value is clear",
            "Affordability and appropriate indication"
          ],
          "synthetic": true
        }
      ],
      "needs-segmentation": [
        {
          "id": "needs-segmentation-1",
          "persona": "Endocrinologist",
          "setting": "Specialist clinic",
          "theme": "Outcome-focused integrator",
          "state": "Evidence-led",
          "perspective": "This archetype seeks evidence by insulin use and clinical indication, and information that fits the clinical visit rather than more unstructured data.",
          "action": "Test treatment-stratum-specific evidence and reports in clinical workflow interviews.",
          "details": [
            "Meaningful management insights",
            "Requires relevant comparative evidence",
            "Peer education and report review"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-2",
          "persona": "Patient educator",
          "setting": "Diabetes clinic",
          "theme": "Confidence builder",
          "state": "Support-led",
          "perspective": "The archetype emphasizes a successful first use, manageable alerts and clear expectations before patients leave the clinic.",
          "action": "Prototype onboarding and support formats; evaluate understanding with eligible users.",
          "details": [
            "Confident start and persistence",
            "Values hands-on education",
            "Live training and follow-up"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-3",
          "persona": "Pharmacy access manager",
          "setting": "Retail pharmacy",
          "theme": "Access coordinator",
          "state": "Economics-led",
          "perspective": "The archetype prioritizes coverage verification, refill continuity and predictable supplier processes; interest in a product does not resolve payment friction.",
          "action": "Validate workflow with pharmacy, prescriber and payer perspectives.",
          "details": [
            "Reliable access and refill",
            "Checks fulfillment and coverage",
            "Channel playbook"
          ],
          "synthetic": true
        }
      ],
      "message-testing": [
        {
          "id": "message-testing-1",
          "persona": "Adult considering CGM",
          "setting": "Primary care",
          "theme": "Actionable glucose insights",
          "state": "Needs qualification",
          "perspective": "'Know what to do next' may imply the device provides individual treatment advice beyond its intended role.",
          "action": "Pretest neutral wording about glucose information; validate understanding of clinician-directed decisions.",
          "details": [
            "Glucose trends to discuss with your care team",
            "Could imply treatment recommendations",
            "Intended use and patient comprehension"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-2",
          "persona": "Diabetes educator",
          "setting": "Diabetes clinic",
          "theme": "Simplified sensor onboarding",
          "state": "Needs proof",
          "perspective": "A simplicity claim is credible only for the specific setup, device and user population, including accessibility needs.",
          "action": "Compare supported setup tasks and formative evaluation before approving a claim.",
          "details": [
            "Designed to support sensor setup",
            "Could imply universally effortless setup",
            "Task-based evidence"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-3",
          "persona": "Payer reviewer",
          "setting": "Health insurer",
          "theme": "Monitoring value",
          "state": "Needs proof",
          "perspective": "A broad 'better outcomes' statement hides treatment group, comparator and follow-up period.",
          "action": "Test indication-specific evidence summaries and have reviewers identify missing clinical and economic data.",
          "details": [
            "Monitoring evidence for defined populations",
            "Overgeneralization across indications",
            "Relevant clinical study and population"
          ],
          "synthetic": true
        }
      ],
      "payer-access": [
        {
          "id": "payer-access-1",
          "persona": "Payer policy lead",
          "setting": "Health insurer",
          "theme": "Eligibility and coverage",
          "state": "Coverage evidence",
          "perspective": "The hypothetical reviewer differentiates device labeling from covered population and documentation; different treatment groups may require distinct evidence.",
          "action": "Review actual policy criteria, clinical outcomes and appropriate eligibility pathways.",
          "details": [
            "Coverage population",
            "Indication and treatment-specific evidence",
            "Payer medical policy"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-2",
          "persona": "DME supplier",
          "setting": "Distribution channel",
          "theme": "Authorization and renewal",
          "state": "Coding / payment",
          "perspective": "The supplier needs accurate documentation, eligibility and renewal requirements before committing to fulfillment.",
          "action": "Interview payer and supplier teams; map actual denial and resubmission reasons.",
          "details": [
            "Reimbursable supply pathway",
            "Documentation and continuity",
            "Access operations"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-3",
          "persona": "Clinic administrator",
          "setting": "Diabetes clinic",
          "theme": "Data review capacity",
          "state": "Delivery feasibility",
          "perspective": "The clinic may need resources for onboarding and ongoing review; coverage alone does not create workflow capacity.",
          "action": "Assess actual staff time, referral patterns and reimbursement conditions separately.",
          "details": [
            "Local delivery and budget",
            "Staff capacity and service costs",
            "Clinic operations"
          ],
          "synthetic": true
        }
      ],
      "education-training": [
        {
          "id": "education-training-1",
          "persona": "New CGM user",
          "setting": "Home",
          "theme": "Understand the display and alerts",
          "state": "Learn",
          "perspective": "The user wants a plain-language explanation of what information appears and when to contact the care team.",
          "action": "Test accessible learning materials and teach-back using intended-use examples.",
          "details": [
            "Interpret information safely",
            "Short guided introduction",
            "Teach-back with clinician-approved scenario"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-2",
          "persona": "Diabetes educator",
          "setting": "Diabetes clinic",
          "theme": "Support first-use confidence",
          "state": "Practice",
          "perspective": "Educators need a consistent way to demonstrate supported setup and help users identify where to seek assistance.",
          "action": "Co-design a supported practice session and check understanding with representative users.",
          "details": [
            "Demonstrate onboarding support",
            "Hands-on coached practice",
            "Observed supported task"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-3",
          "persona": "Pharmacy staff",
          "setting": "Retail pharmacy",
          "theme": "Keep access guidance current",
          "state": "Reinforce",
          "perspective": "Staff benefit from a current quick reference for product availability and escalation, with clear separation from clinical advice.",
          "action": "Validate a versioned FAQ and periodically test route selection.",
          "details": [
            "Direct appropriate access questions",
            "Concise role-specific job aid",
            "Scenario-based refresher"
          ],
          "synthetic": true
        }
      ]
    },
    "Eye Health": {
      "customer-effort": [
        {
          "id": "customer-effort-1",
          "persona": "Cataract clinic coordinator",
          "setting": "Outpatient clinic",
          "theme": "Resolve lens order mismatch",
          "state": "High effort",
          "perspective": "A lens order discrepancy can lead to multiple calls between clinic, distributor and operating team, with uncertainty about case readiness.",
          "action": "Map exception handling and test one confirmed order status and escalation path.",
          "details": [
            "Lens order exception",
            "Separate supplier contacts",
            "Account logistics"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-2",
          "persona": "Optometrist",
          "setting": "Community practice",
          "theme": "Find current lens information",
          "state": "Low effort",
          "perspective": "A clearly versioned product and referral information resource reduces time spent reconciling outdated brochures.",
          "action": "Test content search and date visibility; confirm approved product information.",
          "details": [
            "Locate product information",
            "Single current source",
            "Medical information"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-3",
          "persona": "ASC manager",
          "setting": "Ambulatory surgery center",
          "theme": "Arrange equipment service",
          "state": "Moderate effort",
          "perspective": "The manager may have to coordinate availability, engineer dispatch and case rescheduling through several channels.",
          "action": "Validate dispatch status and escalation communications; measure actual time spent.",
          "details": [
            "Equipment support",
            "Scheduling handoffs",
            "Field service"
          ],
          "synthetic": true
        }
      ],
      "patient-preference": [
        {
          "id": "patient-preference-1",
          "persona": "Adult considering cataract surgery",
          "setting": "Outpatient clinic",
          "theme": "Visual goals and trade-offs",
          "state": "Confidence sensitive",
          "perspective": "A patient values the ability to discuss different visual priorities and potential limitations rather than assuming every lens suits every lifestyle.",
          "action": "Elicit meaningful visual goals and comprehension of clinician-explained alternatives.",
          "details": [
            "Understand expected visual experience",
            "Accept individualized trade-offs",
            "Informed clinician-led choice"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-2",
          "persona": "Caregiver of older adult",
          "setting": "Home",
          "theme": "Predictable follow-up",
          "state": "Burden sensitive",
          "perspective": "A caregiver considers transport, scheduling and ability to support follow-up; convenience must not displace appropriate clinical care.",
          "action": "Explore caregiver support needs and perceived burden of follow-up pathways.",
          "details": [
            "Manage follow-up logistics",
            "Accept visits with clear plan",
            "Appropriate postoperative care"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-3",
          "persona": "Adult considering premium IOL",
          "setting": "Cataract clinic",
          "theme": "Affordability and expectations",
          "state": "Value sensitive",
          "perspective": "The patient weighs elective expense against the personally important visual goals and uncertainty discussed by the surgeon.",
          "action": "Test neutral preference attributes without promising spectacle independence or specific outcomes.",
          "details": [
            "Value relative to personal goals",
            "Accept cost only with understood trade-offs",
            "No guarantee of visual outcomes"
          ],
          "synthetic": true
        }
      ],
      "needs-segmentation": [
        {
          "id": "needs-segmentation-1",
          "persona": "Cataract surgeon",
          "setting": "Hospital ophthalmology",
          "theme": "Outcome-focused specialist",
          "state": "Evidence-led",
          "perspective": "This archetype values procedure-specific evidence, refractive predictability and patient selection; broad promotional claims are less useful.",
          "action": "Test a lens-class-specific evidence summary and case discussion.",
          "details": [
            "Appropriate visual outcomes",
            "Compares clinical data and patient fit",
            "Peer-led evidence review"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-2",
          "persona": "ASC administrator",
          "setting": "Ambulatory surgery center",
          "theme": "Case-flow optimizer",
          "state": "Workflow-led",
          "perspective": "The archetype prioritizes instrument readiness, turnover and supplier responsiveness because delayed cases affect daily capacity.",
          "action": "Investigate actual workflow exceptions and service terms in ASC interviews.",
          "details": [
            "Predictable operating schedule",
            "Requires supply and service assurance",
            "Operational review"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-3",
          "persona": "Patient counselor",
          "setting": "Cataract clinic",
          "theme": "Expectation manager",
          "state": "Support-led",
          "perspective": "The archetype needs accessible and balanced explanations of options, costs and limitations before the clinical decision.",
          "action": "Evaluate decision aids and plain-language communication with diverse patients.",
          "details": [
            "Informed expectations",
            "Seeks understandable materials",
            "Counseling toolkit"
          ],
          "synthetic": true
        }
      ],
      "message-testing": [
        {
          "id": "message-testing-1",
          "persona": "Cataract surgeon",
          "setting": "Hospital ophthalmology",
          "theme": "Visual performance language",
          "state": "Needs proof",
          "perspective": "A phrase such as 'enhanced vision' is too broad unless it specifies the lens, endpoint, population and comparison.",
          "action": "Test a clearly defined evidence statement and verify label alignment.",
          "details": [
            "Visual performance in a defined study",
            "Ambiguous endpoint and comparator",
            "Comparable clinical endpoint"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-2",
          "persona": "Patient counselor",
          "setting": "Cataract clinic",
          "theme": "Options explanation",
          "state": "Needs qualification",
          "perspective": "'Freedom from glasses' may be interpreted as a guaranteed result; expectations depend on individual circumstances and lens class.",
          "action": "Use neutral descriptions of potential benefits and limitations; test comprehension.",
          "details": [
            "Discuss your visual goals and options",
            "Could imply guaranteed independence",
            "Approved information and comprehension testing"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-3",
          "persona": "ASC administrator",
          "setting": "Ambulatory surgery center",
          "theme": "Equipment reliability",
          "state": "Potentially clear",
          "perspective": "A service commitment is useful when response time and exclusions are explicit and locally achievable.",
          "action": "Validate signed SLA terms and assess comprehension with administrators.",
          "details": [
            "Defined equipment service response",
            "Could imply guarantee beyond contract",
            "Local service agreement"
          ],
          "synthetic": true
        }
      ],
      "payer-access": [
        {
          "id": "payer-access-1",
          "persona": "Health-system payer liaison",
          "setting": "Health system",
          "theme": "Standard versus elective pathway",
          "state": "Coverage evidence",
          "perspective": "Coverage and patient-pay components must be understood separately; the hypothetical liaison asks what is included in the standard episode.",
          "action": "Map actual local benefit and contract arrangements with appropriate specialists.",
          "details": [
            "Covered surgical episode",
            "Clear separation of covered and elective elements",
            "Payer liaison"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-2",
          "persona": "ASC finance director",
          "setting": "Ambulatory surgery center",
          "theme": "Device cost and payment",
          "state": "Coding / payment",
          "perspective": "An implant or equipment cost does not automatically create a separate reimbursement entitlement within the procedure.",
          "action": "Review applicable payment rules and contract structures for the setting.",
          "details": [
            "Procedure payment and cost",
            "Payment scope and cost allocation",
            "Revenue cycle"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-3",
          "persona": "Ophthalmology service lead",
          "setting": "Hospital",
          "theme": "Capacity for cataract access",
          "state": "Delivery feasibility",
          "perspective": "A new technology can be difficult to deploy when staffing, theater time or follow-up pathways are constrained.",
          "action": "Build a local capacity and service scenario from observed activity rather than prevalence.",
          "details": [
            "Local funding and capacity",
            "Theater and follow-up resources",
            "Service-line leadership"
          ],
          "synthetic": true
        }
      ],
      "education-training": [
        {
          "id": "education-training-1",
          "persona": "Patient counselor",
          "setting": "Cataract clinic",
          "theme": "Explain lens choices",
          "state": "Learn",
          "perspective": "Counselors need neutral, accessible language that explains trade-offs without replacing the surgeon's assessment.",
          "action": "Co-design materials and test understanding of potential limitations.",
          "details": [
            "Communicate lens options",
            "Plain-language guided materials",
            "Teach-back"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-2",
          "persona": "Scrub nurse",
          "setting": "Ambulatory surgery center",
          "theme": "Prepare equipment and supplies",
          "state": "Practice",
          "perspective": "Staff prefer hands-on instruction for the supported workflow and clear escalation when the planned equipment is unavailable.",
          "action": "Assess representative tasks using approved training materials.",
          "details": [
            "Prepare supported equipment workflow",
            "Supervised skills session",
            "Observed workflow"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-3",
          "persona": "Cataract surgeon",
          "setting": "Hospital ophthalmology",
          "theme": "Refresh evidence and technique",
          "state": "Reinforce",
          "perspective": "Surgeons may benefit from focused peer discussion when product labeling or evidence changes, rather than repeated generic training.",
          "action": "Build an evidence-update format with clinical review and version tracking.",
          "details": [
            "Stay current on approved evidence",
            "Peer case discussion",
            "Periodic knowledge check"
          ],
          "synthetic": true
        }
      ]
    },
    "Orthopedics & Sports medicine": {
      "customer-effort": [
        {
          "id": "customer-effort-1",
          "persona": "OR coordinator",
          "setting": "Hospital",
          "theme": "Resolve missing instrument set",
          "state": "High effort",
          "perspective": "A missing set can create repeated supplier calls and manual checks with sterile processing while a scheduled case is at risk of delay.",
          "action": "Map instrument confirmation, exception owner and escalation before the procedure.",
          "details": [
            "Instrument availability",
            "Multiple inventory and logistics handoffs",
            "Field logistics"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-2",
          "persona": "Surgeon",
          "setting": "Ambulatory surgery center",
          "theme": "Access procedure planning support",
          "state": "Moderate effort",
          "perspective": "The surgeon may search separate planning resources and contact several representatives for a compatible workflow.",
          "action": "Test one procedure-specific support entry point and verify product compatibility.",
          "details": [
            "Planning assistance",
            "Fragmented support channels",
            "Clinical applications team"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-3",
          "persona": "Sterile processing lead",
          "setting": "Hospital",
          "theme": "Locate current reprocessing instructions",
          "state": "Low effort",
          "perspective": "A verified, searchable product identifier and current IFU can reduce the need for manual document reconciliation.",
          "action": "Observe retrieval tasks using approved instructions and test version control.",
          "details": [
            "Instruction retrieval",
            "Accessible correct documentation",
            "Technical documentation"
          ],
          "synthetic": true
        }
      ],
      "patient-preference": [
        {
          "id": "patient-preference-1",
          "persona": "Adult considering joint replacement",
          "setting": "Orthopedic clinic",
          "theme": "Function versus recovery burden",
          "state": "Confidence sensitive",
          "perspective": "The patient values everyday function and an understandable recovery pathway; the clinical risks and likely outcomes need individual discussion.",
          "action": "Elicit personally meaningful activities and outcomes with clinician oversight.",
          "details": [
            "Return to important activities",
            "Accept recovery burden if understood",
            "Informed consent and clinical suitability"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-2",
          "persona": "Recreational athlete",
          "setting": "Sports clinic",
          "theme": "Return-to-activity expectations",
          "state": "Value sensitive",
          "perspective": "The athlete may prioritize confidence in rehabilitation and long-term function rather than the shortest promised recovery.",
          "action": "Explore preferred outcome attributes and uncertainty tolerance without suggesting timelines.",
          "details": [
            "Meaningful activity and function",
            "Accept uncertainty with clear rehabilitation plan",
            "No guaranteed return date"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-3",
          "persona": "Family caregiver",
          "setting": "Home",
          "theme": "Support during recovery",
          "state": "Burden sensitive",
          "perspective": "The caregiver values a clear description of support needs, appointments and escalation responsibilities.",
          "action": "Interview caregivers about information and logistics needs alongside the patient.",
          "details": [
            "Predictable support requirements",
            "Accept planned care responsibilities",
            "Appropriate clinical escalation"
          ],
          "synthetic": true
        }
      ],
      "needs-segmentation": [
        {
          "id": "needs-segmentation-1",
          "persona": "Orthopedic surgeon",
          "setting": "Hospital",
          "theme": "Evidence-centered implant selector",
          "state": "Evidence-led",
          "perspective": "This archetype assesses implant performance, patient fit and comparable follow-up evidence before changing routine practice.",
          "action": "Validate implant-class decision criteria with surgeons and registry/evidence context.",
          "details": [
            "Evidence and patient fit",
            "Requires credible comparative support",
            "Peer clinical discussion"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-2",
          "persona": "OR manager",
          "setting": "Hospital",
          "theme": "Instrument-readiness optimizer",
          "state": "Workflow-led",
          "perspective": "The archetype focuses on set availability, sterilization coordination and training because workflow interruptions affect case capacity.",
          "action": "Measure actual exceptions and evaluate operational support propositions.",
          "details": [
            "Reliable case readiness",
            "Requires service and logistics trial",
            "Operational site visit"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-3",
          "persona": "ASC director",
          "setting": "Ambulatory surgery center",
          "theme": "Total-cost steward",
          "state": "Economics-led",
          "perspective": "The archetype weighs procedure economics and inventory model alongside surgeon preference, with concern about capital utilization.",
          "action": "Test local case economics and contracting preferences without assuming universal reimbursement.",
          "details": [
            "Predictable case economics",
            "Evaluates service and inventory economics",
            "Joint commercial review"
          ],
          "synthetic": true
        }
      ],
      "message-testing": [
        {
          "id": "message-testing-1",
          "persona": "Orthopedic surgeon",
          "setting": "Hospital",
          "theme": "Implant performance language",
          "state": "Needs proof",
          "perspective": "'Long-lasting performance' could be interpreted as an implant-specific superiority claim without comparable follow-up and revision definitions.",
          "action": "Test endpoint-specific language and obtain appropriate clinical and regulatory review.",
          "details": [
            "Reported performance in a defined cohort",
            "Overstatement of survivorship",
            "Comparable follow-up and endpoint"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-2",
          "persona": "OR manager",
          "setting": "Hospital",
          "theme": "Streamlined instrumentation",
          "state": "Needs qualification",
          "perspective": "A smaller instrument set may be useful but not necessarily reduce preparation time across all procedures.",
          "action": "Verify supported configuration and observe procedure-specific workflow.",
          "details": [
            "Designed to simplify instrument preparation",
            "Unclear procedure and baseline",
            "Time-and-motion comparison"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-3",
          "persona": "ASC director",
          "setting": "Ambulatory surgery center",
          "theme": "Predictable procedure support",
          "state": "Potentially clear",
          "perspective": "An operational promise is relevant when the included support, response terms and exceptions are explicit.",
          "action": "Validate service scope and test whether the agreement is understood.",
          "details": [
            "Defined service and instrument support",
            "Could imply uncontracted coverage",
            "Documented service terms"
          ],
          "synthetic": true
        }
      ],
      "payer-access": [
        {
          "id": "payer-access-1",
          "persona": "Payer reviewer",
          "setting": "Health insurer",
          "theme": "Appropriate procedure selection",
          "state": "Coverage evidence",
          "perspective": "The hypothetical reviewer needs a defined indication and clinical criteria, rather than a general claim about new implant technology.",
          "action": "Review actual coverage criteria, relevant outcomes and procedure-specific evidence.",
          "details": [
            "Procedure coverage",
            "Clinical indication and comparator",
            "Medical policy"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-2",
          "persona": "ASC reimbursement manager",
          "setting": "Ambulatory surgery center",
          "theme": "Implant and facility economics",
          "state": "Coding / payment",
          "perspective": "Facility payment, implant cost and any separate device payment must be checked rather than assumed.",
          "action": "Map local coding and payment rules and validate contract-specific costs.",
          "details": [
            "Payment and cost allocation",
            "Setting-specific payment rules",
            "Revenue cycle"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-3",
          "persona": "Hospital service-line lead",
          "setting": "Hospital",
          "theme": "Capital and instrument investment",
          "state": "Delivery feasibility",
          "perspective": "A new enabling technology must fit procedure volumes, staffing, training and capital constraints.",
          "action": "Build a validated capacity and utilization case with finance and OR stakeholders.",
          "details": [
            "Local technology funding",
            "Capital and operational utilization",
            "Service-line finance"
          ],
          "synthetic": true
        }
      ],
      "education-training": [
        {
          "id": "education-training-1",
          "persona": "Orthopedic surgeon",
          "setting": "Hospital",
          "theme": "Evaluate approved implant evidence",
          "state": "Learn",
          "perspective": "Surgeons need evidence tied to indication, patient group and technique, not generalized innovation messages.",
          "action": "Develop peer-reviewed educational material with defined evidence limitations.",
          "details": [
            "Assess appropriate implant evidence",
            "Peer-led evidence session",
            "Case-based knowledge check"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-2",
          "persona": "OR and sterile processing team",
          "setting": "Hospital",
          "theme": "Coordinate supported instrument workflow",
          "state": "Practice",
          "perspective": "Staff may need supervised practice linking product identifiers to approved handling and documentation.",
          "action": "Use approved training with representative roles and observe task completion.",
          "details": [
            "Prepare and coordinate instruments",
            "Cross-functional supervised session",
            "Observed task"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-3",
          "persona": "ASC coordinator",
          "setting": "Ambulatory surgery center",
          "theme": "Sustain case-readiness routines",
          "state": "Reinforce",
          "perspective": "New hires and occasional users need concise reminders of responsibility, escalation and current supplier contacts.",
          "action": "Create a versioned job aid and confirm understanding during refresher training.",
          "details": [
            "Maintain case-readiness process",
            "Short job aid and periodic review",
            "Scenario check"
          ],
          "synthetic": true
        }
      ]
    },
    "Advanced wound management": {
      "customer-effort": [
        {
          "id": "customer-effort-1",
          "persona": "Tissue viability nurse",
          "setting": "Acute hospital",
          "theme": "Arrange NPWT discharge transition",
          "state": "High effort",
          "perspective": "A nurse may coordinate supplier delivery, device ownership, home team readiness and consumables across multiple contacts; unclear ownership creates rework.",
          "action": "Map actual handoffs and compare a named case coordinator with the existing process.",
          "details": [
            "Discharge device coordination",
            "Repeated calls and unclear ownership",
            "Hospital-to-home service lead"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-2",
          "persona": "Community wound nurse",
          "setting": "Community care",
          "theme": "Resolve equipment or supply query",
          "state": "Moderate effort",
          "perspective": "The nurse needs to identify the correct device and contract before finding a service contact; the patient may not know which provider is responsible.",
          "action": "Test a verified case-specific contact and escalation directory.",
          "details": [
            "Home therapy support",
            "Unclear supplier responsibilities",
            "Community support"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-3",
          "persona": "Device library coordinator",
          "setting": "Hospital",
          "theme": "Confirm pump collection",
          "state": "Low effort",
          "perspective": "A single collection booking with confirmation and device reference would make returned equipment easier to reconcile.",
          "action": "Observe actual collection and inventory reconciliation; test a closed-loop status update.",
          "details": [
            "Pump return",
            "Clear booking and collection status",
            "Logistics provider"
          ],
          "synthetic": true
        }
      ],
      "patient-preference": [
        {
          "id": "patient-preference-1",
          "persona": "Patient receiving wound therapy",
          "setting": "Home",
          "theme": "Mobility and daily routine",
          "state": "Burden sensitive",
          "perspective": "The patient may value managing daily activities and knowing who to contact about equipment concerns, while remaining within clinician-directed care.",
          "action": "Explore meaningful daily-life attributes and support needs; do not infer therapy effectiveness.",
          "details": [
            "Maintain daily routine",
            "Accept necessary device burden with support",
            "Clinically appropriate care"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-2",
          "persona": "Family caregiver",
          "setting": "Home",
          "theme": "Understand responsibility and support",
          "state": "Confidence sensitive",
          "perspective": "A caregiver may be willing to help if responsibilities and escalation are explained, but does not want to become an untrained device technician.",
          "action": "Interview caregivers and clinicians on acceptable responsibilities and communication.",
          "details": [
            "Clear role and support",
            "Accept defined care tasks",
            "No unsupported clinical responsibility"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-3",
          "persona": "Patient with recurrent wound",
          "setting": "Community clinic",
          "theme": "Comfort and continuity",
          "state": "Value sensitive",
          "perspective": "The individual considers comfort, dressing visits and continuity of care together; preferences may differ by wound condition and treatment.",
          "action": "Elicit preferences by care context and clinically appropriate alternatives, without ranking products.",
          "details": [
            "Predictable care experience",
            "Accept planned visits when understood",
            "Wound-specific clinical suitability"
          ],
          "synthetic": true
        }
      ],
      "needs-segmentation": [
        {
          "id": "needs-segmentation-1",
          "persona": "Tissue viability specialist",
          "setting": "Acute hospital",
          "theme": "Therapy-enablement advocate",
          "state": "Evidence-led",
          "perspective": "This archetype prioritizes appropriate wound selection, reliable therapy initiation and escalation support, and values evidence that addresses defined wound types.",
          "action": "Test clinical support and pathway evidence with tissue viability specialists.",
          "details": [
            "Therapy continuity and evidence",
            "Requires indication-specific validation",
            "Clinical pathway workshop"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-2",
          "persona": "Device library manager",
          "setting": "Hospital",
          "theme": "Fleet and logistics optimizer",
          "state": "Workflow-led",
          "perspective": "The archetype values asset traceability, return cycles and response commitments because missing equipment complicates availability.",
          "action": "Map actual logistics and investigate contract service performance.",
          "details": [
            "Device availability and return",
            "Requires measurable logistics terms",
            "Operational service review"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-3",
          "persona": "Procurement director",
          "setting": "Health system",
          "theme": "Episode-value steward",
          "state": "Economics-led",
          "perspective": "The archetype evaluates product plus consumable and service cost; preferences depend on contract, setting and funding arrangements.",
          "action": "Validate tender criteria and total episode cost with actual purchasers.",
          "details": [
            "Predictable total cost",
            "Requires cost and SLA evidence",
            "Joint commercial assessment"
          ],
          "synthetic": true
        }
      ],
      "message-testing": [
        {
          "id": "message-testing-1",
          "persona": "Wound specialist",
          "setting": "Acute hospital",
          "theme": "Therapy continuity proposition",
          "state": "Needs proof",
          "perspective": "'Seamless hospital-to-home therapy' can overstate the supplier's control over discharge and community handoffs.",
          "action": "Test a defined support proposition with named service responsibilities and actual handoff measures.",
          "details": [
            "Defined transition support",
            "Could imply no interruption",
            "Documented service scope and outcomes"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-2",
          "persona": "Community nurse",
          "setting": "Community care",
          "theme": "Accessible support",
          "state": "Potentially clear",
          "perspective": "A named contact and defined response window are useful only when they match local service coverage and escalation protocols.",
          "action": "Verify local agreements and test whether the route is understood.",
          "details": [
            "Clear route to device support",
            "Coverage varies by contract and setting",
            "Service agreement and local directory"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-3",
          "persona": "Procurement lead",
          "setting": "Health system",
          "theme": "Episode economics",
          "state": "Needs qualification",
          "perspective": "A statement about lower total cost may exclude device returns, training and community services or use a mismatched comparator.",
          "action": "Compare like-for-like episode cost using validated assumptions and observed service utilization.",
          "details": [
            "Evaluate total episode costs",
            "Unclear scope and comparator",
            "Validated cost model"
          ],
          "synthetic": true
        }
      ],
      "payer-access": [
        {
          "id": "payer-access-1",
          "persona": "Payer medical reviewer",
          "setting": "Health insurer",
          "theme": "Wound-type eligibility",
          "state": "Coverage evidence",
          "perspective": "The hypothetical reviewer needs wound-specific clinical and documentation criteria, not a general assertion of NPWT benefit.",
          "action": "Verify applicable coverage conditions and indication-specific comparative evidence.",
          "details": [
            "Covered wound pathway",
            "Wound selection and documentation",
            "Payer medical policy"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-2",
          "persona": "Homecare reimbursement lead",
          "setting": "Community provider",
          "theme": "Device and supply payment",
          "state": "Coding / payment",
          "perspective": "Device rental, consumables and service responsibilities can have different payment rules by setting and market.",
          "action": "Investigate actual reimbursement and contract rules and administrative failure points.",
          "details": [
            "Payment and fulfillment",
            "Setting-specific billing and documentation",
            "Reimbursement operations"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-3",
          "persona": "Discharge service manager",
          "setting": "Acute hospital",
          "theme": "Community delivery capacity",
          "state": "Delivery feasibility",
          "perspective": "A funded device does not guarantee timely home support; community nursing and supplier coordination need a feasible handoff.",
          "action": "Validate local capacity and named ownership using actual discharge cases.",
          "details": [
            "Local delivery readiness",
            "Availability and clinical handoff",
            "Hospital and community leadership"
          ],
          "synthetic": true
        }
      ],
      "education-training": [
        {
          "id": "education-training-1",
          "persona": "Tissue viability nurse",
          "setting": "Acute hospital",
          "theme": "Select and communicate therapy plan",
          "state": "Learn",
          "perspective": "Clinical staff need appropriate wound-selection and escalation education linked to authorized indications rather than promotional claims.",
          "action": "Co-design clinician-reviewed case discussions and assess decision reasoning.",
          "details": [
            "Recognize appropriate use and escalation",
            "Clinical case-based session",
            "Case vignette"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-2",
          "persona": "Community wound nurse",
          "setting": "Community care",
          "theme": "Support device transition",
          "state": "Practice",
          "perspective": "Community staff need supervised training for supported tasks, documentation and escalation based on local roles and approved IFU.",
          "action": "Use representative training scenarios and assess understanding with authorized trainers.",
          "details": [
            "Understand handoff and supported tasks",
            "Supervised practical session",
            "Observed task and escalation scenario"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-3",
          "persona": "Patient caregiver",
          "setting": "Home",
          "theme": "Understand home support plan",
          "state": "Reinforce",
          "perspective": "Caregivers prefer clear contact details and plain-language reminders to support the clinical plan without taking on unassigned responsibilities.",
          "action": "Evaluate clinician-approved teach-back materials and access to support.",
          "details": [
            "Know who to contact and when",
            "Plain-language reminder and teach-back",
            "Follow-up comprehension check"
          ],
          "synthetic": true
        }
      ]
    },
    "Clinical laboratory services": {
      "customer-effort": [
        {
          "id": "customer-effort-1",
          "persona": "Practice nurse",
          "setting": "Primary care",
          "theme": "Resolve rejected specimen",
          "state": "High effort",
          "perspective": "The clinic may search several portals and repeat collection details to determine whether a new sample is needed.",
          "action": "Map exception communication and test a single clear reason, next-step and contact route.",
          "details": [
            "Specimen exception",
            "Repeated searches and unclear resolution",
            "Client services"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-2",
          "persona": "Lab operations manager",
          "setting": "Hospital laboratory",
          "theme": "Investigate pending result",
          "state": "Moderate effort",
          "perspective": "Separate systems and manual follow-up make it difficult to distinguish transport, processing and reporting status.",
          "action": "Test a unified exception view against observed workflows and agreed escalation.",
          "details": [
            "Pending result follow-up",
            "Multiple system checks",
            "Lab operations"
          ],
          "synthetic": true
        },
        {
          "id": "customer-effort-3",
          "persona": "Ordering physician",
          "setting": "Outpatient clinic",
          "theme": "Find test ordering requirements",
          "state": "Low effort",
          "perspective": "A current catalog embedded in the ordering workflow can reduce calls and re-entry, if the displayed criteria are accurate.",
          "action": "Observe actual ordering tasks and verify catalog completeness and version.",
          "details": [
            "Order preparation",
            "Current information at point of use",
            "Test information service"
          ],
          "synthetic": true
        }
      ],
      "patient-preference": [
        {
          "id": "patient-preference-1",
          "persona": "Patient undergoing routine testing",
          "setting": "Outpatient collection center",
          "theme": "Convenient sample collection",
          "state": "Burden sensitive",
          "perspective": "The patient values understandable preparation instructions and appointment predictability while recognizing some tests require specific conditions.",
          "action": "Elicit collection burden and communication preferences; check clinician-approved instructions.",
          "details": [
            "Predictable visit",
            "Accept necessary preparation if explained",
            "Appropriate specimen requirements"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-2",
          "persona": "Caregiver supporting older adult",
          "setting": "Home",
          "theme": "Result communication",
          "state": "Confidence sensitive",
          "perspective": "The caregiver wants to know how results will be shared and how to access appropriate clinical interpretation with consent.",
          "action": "Explore accessibility and consent preferences alongside patient and clinician perspectives.",
          "details": [
            "Clear result pathway",
            "Accept privacy safeguards",
            "Authorized access and clinical interpretation"
          ],
          "synthetic": true
        },
        {
          "id": "patient-preference-3",
          "persona": "Patient considering self-pay test",
          "setting": "Retail testing setting",
          "theme": "Value and uncertainty",
          "state": "Value sensitive",
          "perspective": "The patient may want transparent price and understandable limitations before deciding whether testing is relevant.",
          "action": "Elicit information preferences and discuss appropriate pathways with clinical reviewers.",
          "details": [
            "Informed testing decision",
            "Accept cost with clear scope",
            "No misleading clinical claim"
          ],
          "synthetic": true
        }
      ],
      "needs-segmentation": [
        {
          "id": "needs-segmentation-1",
          "persona": "Chief laboratory officer",
          "setting": "Health system",
          "theme": "Quality and stewardship leader",
          "state": "Evidence-led",
          "perspective": "This archetype values appropriateness, quality assurance and measurable clinical utility alongside network economics.",
          "action": "Validate stewardship outcomes and governance needs using operational and clinical evidence.",
          "details": [
            "Appropriate testing and quality",
            "Requires outcome and quality evidence",
            "Executive evidence review"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-2",
          "persona": "Lab operations director",
          "setting": "Hospital laboratory",
          "theme": "Exception-resolution optimizer",
          "state": "Workflow-led",
          "perspective": "The archetype prioritizes turnaround, pending work and staffing visibility over another disconnected dashboard.",
          "action": "Map actual exception workflows and evaluate integration requirements.",
          "details": [
            "Operational visibility",
            "Requires workflow and data validation",
            "Workflow workshop"
          ],
          "synthetic": true
        },
        {
          "id": "needs-segmentation-3",
          "persona": "Physician network manager",
          "setting": "Outpatient network",
          "theme": "Service access steward",
          "state": "Support-led",
          "perspective": "The archetype values consistent collection, ordering, results and client support across practice locations.",
          "action": "Validate differences by practice size, IT capability and service commitments.",
          "details": [
            "Consistent physician service",
            "Seeks implementation and support",
            "Account-level engagement"
          ],
          "synthetic": true
        }
      ],
      "message-testing": [
        {
          "id": "message-testing-1",
          "persona": "Lab medical director",
          "setting": "Hospital laboratory",
          "theme": "Stewardship analytics language",
          "state": "Needs proof",
          "perspective": "A statement about reducing unnecessary tests could imply proven clinical utility or savings without baseline, intervention and denominator.",
          "action": "Test precise outcome language and validate an actual study design.",
          "details": [
            "Identify opportunities for stewardship review",
            "Could imply proven reduction",
            "Validated intervention and comparator"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-2",
          "persona": "Practice manager",
          "setting": "Outpatient clinic",
          "theme": "Convenient ordering",
          "state": "Needs qualification",
          "perspective": "'Fully integrated' may overstate connectivity if specific EHR, order and result interfaces differ.",
          "action": "Validate supported interfaces and test wording with practices using different systems.",
          "details": [
            "Supported order and result connectivity",
            "Unclear EHR compatibility",
            "Verified interface scope"
          ],
          "synthetic": true
        },
        {
          "id": "message-testing-3",
          "persona": "Health-system executive",
          "setting": "Health system",
          "theme": "Service performance",
          "state": "Potentially clear",
          "perspective": "A TAT promise is meaningful only with specimen type, percentile, exclusions and timeframe specified.",
          "action": "Test a defined reporting metric and review local SLA evidence.",
          "details": [
            "Defined turnaround service metrics",
            "Could imply universal turnaround",
            "Documented scope and measured performance"
          ],
          "synthetic": true
        }
      ],
      "payer-access": [
        {
          "id": "payer-access-1",
          "persona": "Payer policy reviewer",
          "setting": "Health insurer",
          "theme": "Clinical utility of specialty testing",
          "state": "Coverage evidence",
          "perspective": "The hypothetical reviewer asks for an intended-use population, comparator and evidence of management impact, rather than menu breadth.",
          "action": "Verify policy and indication-specific clinical evidence, including limitations.",
          "details": [
            "Specialty test coverage",
            "Clinical utility and intended use",
            "Payer medical policy"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-2",
          "persona": "Lab revenue cycle lead",
          "setting": "Reference laboratory",
          "theme": "Code-level reimbursement",
          "state": "Coding / payment",
          "perspective": "A test code does not itself establish coverage or realized reimbursement; documentation and contracts remain relevant.",
          "action": "Review code-level policies and actual denial and net-payment data.",
          "details": [
            "Billable test and payment",
            "Coverage, documentation and contract",
            "Revenue cycle"
          ],
          "synthetic": true
        },
        {
          "id": "payer-access-3",
          "persona": "Health-system laboratory executive",
          "setting": "Health system",
          "theme": "Outreach or analytics investment",
          "state": "Delivery feasibility",
          "perspective": "The decision-maker needs a local value case including IT integration, staffing, logistics and measurable workflow impact.",
          "action": "Evaluate baseline operations and compare realistic in-house and partner models.",
          "details": [
            "Local funding decision",
            "Integration and total operating cost",
            "Lab leadership and finance"
          ],
          "synthetic": true
        }
      ],
      "education-training": [
        {
          "id": "education-training-1",
          "persona": "Ordering physician",
          "setting": "Outpatient clinic",
          "theme": "Choose and interpret tests appropriately",
          "state": "Learn",
          "perspective": "Physicians want concise clinical context and referral guidance rather than a menu inventory; education must respect intended use.",
          "action": "Develop approved case-based learning and assess comprehension of limits.",
          "details": [
            "Recognize appropriate testing context",
            "Clinical vignette session",
            "Case-based knowledge check"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-2",
          "persona": "Lab technician",
          "setting": "Hospital laboratory",
          "theme": "Resolve supported specimen exceptions",
          "state": "Practice",
          "perspective": "Staff need supervised practice with documented exception handling and communication to reduce inconsistent handoffs.",
          "action": "Use approved workflow scenarios and assess the relevant tasks with trained supervisors.",
          "details": [
            "Manage exception workflow",
            "Supervised scenario practice",
            "Observed task and feedback"
          ],
          "synthetic": true
        },
        {
          "id": "education-training-3",
          "persona": "Practice coordinator",
          "setting": "Outpatient clinic",
          "theme": "Maintain collection and support knowledge",
          "state": "Reinforce",
          "perspective": "Staff need current, searchable guidance as test requirements and contact routes change, especially after onboarding.",
          "action": "Build a versioned reference and check understanding with periodic refreshers.",
          "details": [
            "Locate correct current information",
            "Searchable quick reference",
            "Refresher scenario"
          ],
          "synthetic": true
        }
      ]
    }
  },
  "methodSources": {
    "ces": [
      "Qualtrics — Customer Effort Score",
      "https://www.qualtrics.com/articles/customer-experience/customer-effort-score/"
    ],
    "ppi": [
      "FDA — patient preference information in medical device decisions",
      "https://www.fda.gov/about-fda/division-patient-centered-development/patient-preference-information-ppi-medical-device-decision-making"
    ],
    "segmentation": [
      "CDC — audience research and communication development",
      "https://www.cdc.gov/ccindex/tool/appendix-a.html"
    ],
    "message": [
      "CDC — testing messages and materials",
      "https://www.cdc.gov/health-literacy/php/develop-materials/testing-messages-materials.html"
    ],
    "hta": [
      "WHO — health technology assessment of medical devices, 2nd ed.",
      "https://www.who.int/publications/i/item/9789240110878"
    ],
    "education": [
      "AHRQ — teach-back approach",
      "https://www.ahrq.gov/patient-safety/reports/engage/teachback.html"
    ]
  }
};
const p=window.HUB_PMR_STUDIES;p.version=2;p.definitions.push(...add.definitions);Object.entries(add.domainData).forEach(([d,v])=>Object.assign(p.domainData[d],v));Object.assign(p.methodSources,add.methodSources);})();
window.PMR_SUBSEGMENTS.push(...window.HUB_PMR_STUDIES.definitions.map(d=>({id:d.id,icon:d.icon,title:d.title,overview:d.overview,questions:[d.question],deliverables:[d.visual,d.output]})));
