// MailEd Mock Datasets & State

export const INITIAL_TICKETS = [
  {
    id: "TK-8941",
    subject: "Formal Grade Appeal - CHEM 210 Final Exam grading discrepancy",
    course: "CHEM 210: Organic Chemistry II",
    section: "Section 03",
    department: "Chemistry",
    departmentCode: "CHEM-UG-DISPUTES",
    nodeId: "Node 04: Chemistry",
    priority: "Urgent",
    status: "Under Review - Board",
    slaRemainingSeconds: 7643, // ~2h 07m
    ingestedAt: "08:42:19 AM EST",
    ingestionMethod: "IMAP Webhook",
    aiCategory: "Grade Discrepancy Protocol",
    assignee: "Dr. Aris Thorne",
    assigneeTitle: "CHEM Department Chair",
    assigneeAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8A4SHkX54hXvVi6iDPRSLrlYzoBEBQTqVDypJofR9lSB6EkGZhbgeBxNW9G4jPGxO9BbrmG6CgFfraNx2QgibcebT5Qf727QNFDdhup6OiVrc6OTTXbasqVJv61eAz4chZzwlag8LeMb-MElYZVtmOlRIqc1ow-RpsTLHmj_44oav-YEmx8pKGvoUAZf9dstvA1aoRqvdp-KNk93CW3W0kZpk8V2Pa9oiAZMzajma58mNyw3RZizj0g",
    unread: true,
    student: {
      name: "Emily Watson",
      email: "emily.watson@apex.edu",
      id: "8839201",
      major: "Biochemistry",
      gpa: 3.78,
      gpaBadge: "Honors",
      status: "Dean's List",
      prereqAudit: "At Risk (CHEM 340)",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCFPMslDy7nxw_RAv3KxbEnDMHg9ObSLG_lq9DVuCyfA7qzJkRkpOtw1oSCP8vOfIyrgI-Qe6vWrEvRNqk_CVNUQeEA0xHBix6VD7DQ9Tlsu9sKolv-_SFj-i3BO4PeUbHToGVnxvqNhbqkxIOYeCByNugfxISTZQd8ed5m26xfdomOshCAX0VUB_veMP07TPRhxag5p0Tm0KotDW2wRHYCvQhnZJydsbrEKC_P1kxIMwAmlSLRCxU5g"
    },
    thread: [
      {
        id: "msg-1",
        sender: "Emily Watson",
        senderEmail: "emily.watson@apex.edu",
        recipient: "academic-appeals@apex.edu",
        timestamp: "Today, 8:42 AM (3h ago)",
        isInternal: false,
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNmEDM7WWSiRsFFlkCw04bouA8smYtLaMuSJIg8JqEoqnmb3nAFNKXY_gakwgaRZZi3eVSLmNzX3FflKLY7ftW3_AM_BEQemX5v8mvEhfMbD8CHZbuye5Q4tY2HbXWP3S6vb3gRAPWnwOrln5g4FVSpC2xzc9qSij593dSKznSuod3FP0Do44uIg_5BwXlifv0bptlkOjbO-K9aTcNwAGFy7T3_LRCrTRhtKSzGM9qHMsrRbufY8xO0A",
        subject: "Subject: Formal Grade Appeal - CHEM 210 Final Exam grading discrepancy",
        body: `<p>Dear Academic Committee,</p>
<p>I am writing to formally request a review of <strong>Question 14</strong> on my CHEM 210 final examination taken on December 12th. The rubric marked my thermodynamic Gibbs free energy calculation and subsequent reaction pathway as incorrect (-6 points).</p>
<p>However, Dr. Thorne's supplementary lecture notes from Week 11 (specifically Slide 18, <em>"Non-standard pathway equilibrium adjustments"</em>) clearly validated this exact resonance stabilization method under elevated temperature conditions. I have re-verified the derivation against the lecture recording timestamp 42:15.</p>
<p>This differential directly alters my final course grade from an 88.4% (B+) to a 90.2% (A-), which impacts my prerequisite eligibility for Advanced Enzymology (CHEM 340) in the upcoming Spring term.</p>
<p>Attached are the scanned examination page and the cited Week 11 notes for review.</p>
<p class="text-on-surface-variant pt-2">Respectfully,<br><span class="font-semibold text-on-surface">Emily Watson</span><br><span class="text-[12px]">Student ID: 8839201 | College of Letters and Science</span></p>`,
        attachments: [
          { name: "Final_Exam_Scan_Q14.pdf", size: "1.4 MB", type: "PDF", detail: "Scanned Page 7" },
          { name: "Week11_Notes.pdf", size: "420 KB", type: "PDF", detail: "Dr. Thorne Handout" }
        ]
      },
      {
        id: "msg-2",
        sender: "Dr. Aris Thorne",
        senderTitle: "CHEM Department Chair / Lead Instructor",
        timestamp: "9:15 AM",
        isInternal: true,
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8A4SHkX54hXvVi6iDPRSLrlYzoBEBQTqVDypJofR9lSB6EkGZhbgeBxNW9G4jPGxO9BbrmG6CgFfraNx2QgibcebT5Qf727QNFDdhup6OiVrc6OTTXbasqVJv61eAz4chZzwlag8LeMb-MElYZVtmOlRIqc1ow-RpsTLHmj_44oav-YEmx8pKGvoUAZf9dstvA1aoRqvdp-KNk93CW3W0kZpk8V2Pa9oiAZMzajma58mNyw3RZizj0g",
        body: `<p>"I have verified the rubric and my Week 11 supplementary slide deck. The student is correct—the alternative thermodynamic derivation for Question 14 is scientifically sound and was explicitly presented as an acceptable solving route during review week. The TA who graded Batch #3 relied solely on the strict primary key.</p>
<p class="mt-1 font-semibold">I recommend an immediate +4 mark upward adjustment to Question 14, which updates her overall score to 90.0% (A-). Awaiting formal Committee concurrence."</p>`,
        refLedger: "#SIS-ADJ-9921"
      }
    ],
    aiAssessment: {
      tone: "Concerned / Respectful",
      urgency: "High Impact (Prerequisite CHEM 340 closes in 48h)",
      referencedItems: ["CHEM 210 Exam", "Dr. Thorne", "Question 14"],
    },
    auditTrail: [
      { title: "Ingested from Mail Gateway", time: "08:42:19 AM", detail: "Inbound IMAP Socket", status: "completed" },
      { title: "AI Classified: Academic", time: "08:42:20 AM", detail: "Intent: Grade Discrepancy Protocol", status: "completed" },
      { title: "Auto-assigned: Chem Undergrad", time: "08:42:21 AM", detail: "Dept Node #CHEM-UG-DISPUTES", status: "completed" },
      { title: "Escalation Tier: Level 1", time: "09:15:00 AM", detail: "Assigned to Dr. Thorne (Instructor)", status: "active" }
    ],
    escalationMatrix: [
      { level: "Level 1: Dept Chair", assignee: "Dr. Thorne", status: "Met", time: "9:15 AM" },
      { level: "Level 2: Academic Dean", assignee: "Dr. Vance", status: "In Review", time: "Pending" },
      { level: "Level 3: Provost Board", assignee: "Academic Council", status: "Queued", time: "Pending" }
    ]
  },
  {
    id: "TK-8942",
    subject: "Pell Grant Spring Disbursement & Financial Hold Removal",
    course: "Financial Aid Inquiries",
    section: "Spring 2026",
    department: "Financial Aid",
    departmentCode: "FIN-AID-DISBURSE",
    nodeId: "Node 02: FinAid",
    priority: "High",
    status: "In Progress",
    slaRemainingSeconds: 14200, // ~3h 56m
    ingestedAt: "09:10:05 AM EST",
    ingestionMethod: "MS Exchange API",
    aiCategory: "Disbursement & Hold",
    assignee: "Marcus Chen",
    assigneeTitle: "Senior FinAid Officer",
    assigneeAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCK-gj2I65wCZzGcSZiGs0inGhVnaM-izmY9-Cr7YLZ50riWmlYvC9v6NkW6SUfPdBe9C0HFnEnZtUvWL2UZcxCsw1-ef67CX-RdUQd8Rv6Q86gDWD8R892bAxqAQ8d9J4zystNVC4R_AG6gCvPMBwnP7ZmUJpUL3w2KvHBkQQMoxGueQKvkUTUuf3SZxpiXXEPVjV8JjfOMoWZ7n-xZEcQtNXJUuoKH_4RouSUgzm6H1af2IEPScGhsA",
    unread: false,
    student: {
      name: "Jordan Miller",
      email: "jordan.miller@apex.edu",
      id: "8841920",
      major: "Computer Science",
      gpa: 3.65,
      gpaBadge: "Good Standing",
      status: "Junior",
      prereqAudit: "Cleared",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBudYGQMlvDBl91cDOExyTrYv_Uji7UfmJt6-Zvf1PeBKRWO4TJklo7nqcbhanIkgEswwaD8hQTcv0p-oYlYQM85BJXJ9gYyK0qiy6aYZfda01nxwf-ueXNvm3R5YNUy7tTlmQpLKkH55FgwxLc7ujz_2zuTPJcdv_yJgwEFN3Gbfp--synIiTQp3kdYyLrLiXZrvTx28Pl2yTxhlENvjVhbPg7NhQwZgNheyn4POVNEOLIlCbUENaAhA"
    },
    thread: [
      {
        id: "msg-1",
        sender: "Jordan Miller",
        senderEmail: "jordan.miller@apex.edu",
        recipient: "finaid@apex.edu",
        timestamp: "Today, 9:10 AM",
        isInternal: false,
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBudYGQMlvDBl91cDOExyTrYv_Uji7UfmJt6-Zvf1PeBKRWO4TJklo7nqcbhanIkgEswwaD8hQTcv0p-oYlYQM85BJXJ9gYyK0qiy6aYZfda01nxwf-ueXNvm3R5YNUy7tTlmQpLKkH55FgwxLc7ujz_2zuTPJcdv_yJgwEFN3Gbfp--synIiTQp3kdYyLrLiXZrvTx28Pl2yTxhlENvjVhbPg7NhQwZgNheyn4POVNEOLIlCbUENaAhA",
        subject: "Subject: Pell Grant Spring Disbursement & Financial Hold Removal",
        body: `<p>Hello Financial Aid Team,</p><p>My student portal shows a pending financial hold preventing course registration for Spring 2026. FAFSA documentation was submitted on Nov 15th and approved. Could you please lift the registration hold?</p>`,
        attachments: []
      }
    ],
    aiAssessment: {
      tone: "Urgent / Inquiring",
      urgency: "Medium Impact (Registration window open)",
      referencedItems: ["Pell Grant", "FAFSA", "Spring Hold"],
    },
    auditTrail: [
      { title: "Ingested from Exchange API", time: "09:10:05 AM", detail: "Inbound Webhook", status: "completed" },
      { title: "AI Classified: Financial Aid", time: "09:10:06 AM", detail: "Hold Removal Protocol (98.1%)", status: "completed" }
    ],
    escalationMatrix: [
      { level: "Level 1: FinAid Advisor", assignee: "Marcus Chen", status: "In Progress", time: "9:15 AM" }
    ]
  },
  {
    id: "TK-8943",
    subject: "Official Transcript Attestation & Apostille Request for Graduate School",
    course: "Registrar Services",
    section: "Alumni / Grad Support",
    department: "Registrar",
    departmentCode: "REG-TRANSCRIPTS",
    nodeId: "Node 01: Registrar",
    priority: "Medium",
    status: "Resolved",
    slaRemainingSeconds: 0,
    ingestedAt: "Yesterday, 04:15 PM EST",
    ingestionMethod: "Webform Ingestion",
    aiCategory: "Transcript & Credential",
    assignee: "Sarah Jenkins",
    assigneeTitle: "Registrar Specialist",
    assigneeAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBL6_94-7kYtVwDrE_lGMyGific2XeXRFaaGjfcGOPw8th9Qxcoa0XvFi0tQq5nJXW83ma0yOsb6AfNcJmjtHWK03qTaePY2NZBukopGaDJI_E-1Mqi2yflOTXbCk7jijUlmq_PAW67pM9rTgPqEEcwB0eFFOA5nz4mvxTcS_mD-p0o4xnnC1Z8CtRkSIaLw_ZfrXsio3uEhuLRSmFeLTaicR4YejM-vC4UdO1p4Rtu5tABoNVz7ZO77w",
    unread: false,
    student: {
      name: "Samantha Reed",
      email: "samantha.reed@alumni.apex.edu",
      id: "7729104",
      major: "Economics B.S.",
      gpa: 3.91,
      gpaBadge: "Alumni Summa Cum Laude",
      status: "Graduated 2024",
      prereqAudit: "Complete",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBL6_94-7kYtVwDrE_lGMyGific2XeXRFaaGjfcGOPw8th9Qxcoa0XvFi0tQq5nJXW83ma0yOsb6AfNcJmjtHWK03qTaePY2NZBukopGaDJI_E-1Mqi2yflOTXbCk7jijUlmq_PAW67pM9rTgPqEEcwB0eFFOA5nz4mvxTcS_mD-p0o4xnnC1Z8CtRkSIaLw_ZfrXsio3uEhuLRSmFeLTaicR4YejM-vC4UdO1p4Rtu5tABoNVz7ZO77w"
    },
    thread: [
      {
        id: "msg-1",
        sender: "Samantha Reed",
        senderEmail: "samantha.reed@alumni.apex.edu",
        recipient: "registrar@apex.edu",
        timestamp: "Yesterday, 4:15 PM",
        isInternal: false,
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBL6_94-7kYtVwDrE_lGMyGific2XeXRFaaGjfcGOPw8th9Qxcoa0XvFi0tQq5nJXW83ma0yOsb6AfNcJmjtHWK03qTaePY2NZBukopGaDJI_E-1Mqi2yflOTXbCk7jijUlmq_PAW67pM9rTgPqEEcwB0eFFOA5nz4mvxTcS_mD-p0o4xnnC1Z8CtRkSIaLw_ZfrXsio3uEhuLRSmFeLTaicR4YejM-vC4UdO1p4Rtu5tABoNVz7ZO77w",
        subject: "Subject: Official Transcript Attestation & Apostille Request",
        body: `<p>Dear Registrar's Office,</p><p>I am requesting a certified copy of my official B.S. transcript with university seal for international visa apostille authentication.</p>`,
        attachments: []
      }
    ],
    aiAssessment: {
      tone: "Polite / Standard",
      urgency: "Standard SLA",
      referencedItems: ["Transcript", "Apostille Seal"],
    },
    auditTrail: [
      { title: "Ingested via Webform", time: "Yesterday 04:15 PM", detail: "Form ID #REG-882", status: "completed" },
      { title: "Auto-dispatched & Processed", time: "Yesterday 04:45 PM", detail: "Digital Parchment Seal Issued", status: "completed" }
    ],
    escalationMatrix: [
      { level: "Level 1: Registrar Staff", assignee: "Sarah Jenkins", status: "Resolved", time: "4:45 PM" }
    ]
  },
  {
    id: "TK-8944",
    subject: "Residence Hall Keycard NFC Access Malfunction - Founders Quad",
    course: "Housing & Campus Life",
    section: "Founders Hall East",
    department: "ResLife",
    departmentCode: "RESLIFE-HOUSING",
    nodeId: "Node 03: ResLife",
    priority: "Urgent",
    status: "In Progress",
    slaRemainingSeconds: 3200, // ~53m
    ingestedAt: "10:02:11 AM EST",
    ingestionMethod: "Student App API",
    aiCategory: "Housing Emergency",
    assignee: "David Kim",
    assigneeTitle: "ResLife Maintenance Tech",
    assigneeAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEVn4CL-1JVqhCXDk5zQfJyDMKfrSkwt_78if7SyAb5IswPxylSo0V2jqx_Na4NhtSrnebloTmUDPh5Vi6jV5dDGHy4gQYL-ahkHsz4hgB_-KXi8g_kLpODq3VDnvJIejK-kWu4UhQvv2k4_2w707nDL-1LKG8UuZERvvVXekC2Ssnjm4AZoWkcrUE5WQ0aiw8JATC6l-pbRtZdlbA8wKQMM_AtfgPv0NLlRy-BFOeKT3RJ_yflnCKMQ",
    unread: true,
    student: {
      name: "Lucas Vance",
      email: "lucas.vance@apex.edu",
      id: "8850192",
      major: "Mechanical Engineering",
      gpa: 3.42,
      gpaBadge: "Good Standing",
      status: "Sophomore",
      prereqAudit: "Cleared",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEVn4CL-1JVqhCXDk5zQfJyDMKfrSkwt_78if7SyAb5IswPxylSo0V2jqx_Na4NhtSrnebloTmUDPh5Vi6jV5dDGHy4gQYL-ahkHsz4hgB_-KXi8g_kLpODq3VDnvJIejK-kWu4UhQvv2k4_2w707nDL-1LKG8UuZERvvVXekC2Ssnjm4AZoWkcrUE5WQ0aiw8JATC6l-pbRtZdlbA8wKQMM_AtfgPv0NLlRy-BFOeKT3RJ_yflnCKMQ"
    },
    thread: [
      {
        id: "msg-1",
        sender: "Lucas Vance",
        senderEmail: "lucas.vance@apex.edu",
        recipient: "housing@apex.edu",
        timestamp: "Today, 10:02 AM",
        isInternal: false,
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEVn4CL-1JVqhCXDk5zQfJyDMKfrSkwt_78if7SyAb5IswPxylSo0V2jqx_Na4NhtSrnebloTmUDPh5Vi6jV5dDGHy4gQYL-ahkHsz4hgB_-KXi8g_kLpODq3VDnvJIejK-kWu4UhQvv2k4_2w707nDL-1LKG8UuZERvvVXekC2Ssnjm4AZoWkcrUE5WQ0aiw8JATC6l-pbRtZdlbA8wKQMM_AtfgPv0NLlRy-BFOeKT3RJ_yflnCKMQ",
        subject: "Subject: Residence Hall Keycard NFC Access Malfunction",
        body: `<p>My keycard is failing to unlock Room 402 in Founders East. Reader flashes red. Currently locked out.</p>`,
        attachments: []
      }
    ],
    aiAssessment: {
      tone: "Urgent",
      urgency: "Immediate Physical Access Safety",
      referencedItems: ["Founders Hall", "Room 402", "Keycard NFC"],
    },
    auditTrail: [
      { title: "Ingested via App API", time: "10:02:11 AM", detail: "Mobile Ticket Gate", status: "completed" },
      { title: "Priority Escalation: Urgent", time: "10:02:12 AM", detail: "Physical Lockout Rule", status: "active" }
    ],
    escalationMatrix: [
      { level: "Level 1: Duty Resident Advisor", assignee: "David Kim", status: "Dispatched", time: "10:05 AM" }
    ]
  }
];

export const DEPARTMENTS = [
  "All Departments",
  "Chemistry",
  "Financial Aid",
  "Registrar",
  "ResLife",
  "IT Support",
  "Academic Appeals"
];

export const CANNED_TEMPLATES = {
  "grade-accepted": `Dear Emily,

Thank you for your patience while the Undergraduate Chemistry Academic Committee examined your dispute regarding Question 14 of the CHEM 210 Final Examination.

Dr. Aris Thorne and the evaluation board reviewed the thermodynamic Gibbs calculation and confirmed that your resonance stabilization derivation aligns with the curriculum materials delivered in Week 11.

Accordingly, the committee has approved a +4 mark recalculation for Question 14. Your official grade report will update in the Banner portal within 24 hours.

Best regards,
Dr. Eleanor Vance
Dean of Academic Operations | Apex State University`,

  "request-info": `Dear Emily,

The Academic Appeals Committee has received your dispute for CHEM 210 Question 14. To complete our formal review, please provide:

1. A clear high-resolution photo/scan of your complete Scratch Sheet #3.
2. Confirmation of your lab section number and TA name.

Upon receipt, we will expedite committee review within 24 hours.

Sincerely,
MailEd Academic Appeals Office`,

  "schedule-hearing": `Dear Emily,

Your grade dispute regarding CHEM 210 has been escalated to a Formal Academic Board Hearing.

Hearing Details:
- Date: Thursday, December 18
- Time: 2:00 PM EST
- Location: Science Complex Room 402 (or Zoom Node 4)

You are invited to present your derivation to the board.

Respectfully,
Academic Board Secretariat`
};
