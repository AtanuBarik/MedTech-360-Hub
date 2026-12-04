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
window.PMR_SUBSEGMENTS.push(...window.HUB_PMR_STUDIES.definitions.map(d=>({id:d.id,icon:d.icon,title:d.title,overview:d.overview,questions:[d.question],deliverables:[d.visual,d.output]})));
