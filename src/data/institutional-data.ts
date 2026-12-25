import type {
  BankAccount,
  ContactChannel,
  GalleryItem,
  GovernanceItem,
  GovernanceUnit,
  ImpactMetric,
  InstitutionalMilestone,
  NewsArticle,
  PartnerRecord,
  ProgramSector,
  ProjectRecord,
  VolunteerTrack,
} from "@/types/institutional";

export const ORGANIZATION_META = {
  name: {
    ar: "جمعية أيادي بيضاء الخيرية",
    en: "White Hands Charity Association",
  },
  shortName: {
    ar: "أيادي بيضاء",
    en: "White Hands",
  },
  tagline: {
    ar: "عمل إنساني وتنموي ميداني في ولاية القضارف منذ عام 2018",
    en: "Field Humanitarian & Development Action in Gedaref State Since 2018",
  },
  location: {
    ar: "ولاية القضارف، جمهورية السودان",
    en: "Gedaref State, Republic of Sudan",
  },
  foundedYear: "2018",
  registration: {
    ar: "مسجلة رسمياً لدى مفوضية العون الإنساني بولاية القضارف — يناير 2021",
    en: "Officially Registered with the Humanitarian Aid Commission (HAC), Gedaref State — January 2021",
  },
  registrationShort: {
    ar: "مفوضية العون الإنساني — القضارف (يناير 2021)",
    en: "HAC Gedaref Registration (Jan 2021)",
  },
  focalPoint: {
    name: {
      ar: "أحمد عمر حمد",
      en: "Ahmed Omer Hamad",
    },
    role: {
      ar: "مسؤول الإعلام والعلاقات العامة",
      en: "Media & Public Relations Officer",
    },
    phone: "+249 126 797 775",
    email: "whitehandsassociation1@gmail.com",
  },
  profilePdfUrl: "/white-hands-profile-2027.pdf",
  logoUrl: "/logo.png",
  heroImageUrl: "/media/hero.jpg",
  siteUrl: "https://whitehands-sd.netlify.app",
};

export const HERO_CONTENT = {
  locationBadge: {
    ar: "ولاية القضارف، السودان — عمل إنساني وتنموي مؤسسي",
    en: "Gedaref State, Sudan — Institutional Humanitarian & Development Action",
  },
  title: {
    ar: "معاً نصنع الأمل ونبني صمود المجتمعات في القضارف",
    en: "Together Building Resilience, Dignity, and Hope Across Gedaref",
  },
  subtitle: {
    ar: "جمعية أيادي بيضاء الخيرية منظمة طوعية وطنية مسجلة رسمياً، تعمل في ولاية القضارف منذ عام 2018 في قطاعات الإغاثة والأمن الغذائي، الرعاية والتوعية الصحية، التعليم، والتمكين الاجتماعي والاقتصادي وفق أعلى معايير الشفافية والمساءلة.",
    en: "White Hands Charity Association is a registered national humanitarian NGO operating in Gedaref State, Sudan since 2018, advancing Relief & Food Security, Healthcare & Awareness, Education, and Social & Economic Empowerment with strict accountability.",
  },
  photoCaption: {
    ar: "متطوع من جمعية أيادي بيضاء الخيرية خلال فعالية دعم نفسي واجتماعي وترفيهي للأطفال بولاية القضارف",
    en: "A White Hands Charity Association volunteer preparing a psychosocial and community recreation activity in Gedaref State",
  },
};

export const INTRO_CONTENT = {
  eyebrow: {
    ar: "الهوية المؤسسية والعمل الميداني",
    en: "Institutional Identity & Field Presence",
  },
  title: {
    ar: "رسالة إنسانية متجذرة في مجتمع القضارف",
    en: "A Humanitarian Mission Rooted in the Communities of Gedaref",
  },
  lead: {
    ar: "تأسست جمعية أيادي بيضاء الخيرية عام 2018 بجهود أبناء وبنات المجتمع المحلي في ولاية القضارف، وسُجلت رسمياً لدى مفوضية العون الإنساني بالولاية في يناير 2021 لتجمع بين الاستجابة الإنسانية العاجلة والمسارات التنموية المستدامة.",
    en: "Founded in 2018 by community members in Gedaref State and officially registered with the Humanitarian Aid Commission in January 2021, White Hands Charity Association bridges urgent humanitarian relief with long-term community resilience.",
  },
  body: {
    ar: "بدأت الجمعية مسيرتها ببرامج التكافل الموسمي، ودعم طلاب المدارس والشهادة الثانوية، وتمكين النساء المعيلات. ومع موجات النزوح التي شهدتها الولاية منذ عام 2023، وجّهت الجمعية ثقلها الميداني للاستجابة الطارئة في مراكز الإيواء وعلى امتداد الطريق القومي، ونفّذت تدخلات إغاثية مشتركة مع منظمات دولية ومبادرات مجتمعية وشبابية.",
    en: "The Association began with seasonal social solidarity, school and Secondary Certificate student support, and women's livelihood empowerment. Following the displacement waves entering Gedaref since 2023, it mobilized its field capacity for emergency response in shelter centers and along the national highway, executing joint interventions with international organizations and youth initiatives.",
  },
  vision: {
    ar: "مجتمع متكافل تُصان فيه كرامة الأسر المحتاجة، وتتوفر فيه الاحتياجات الأساسية من غذاء وصحة وتعليم وسبل كسب عيش.",
    en: "A cohesive community in which the dignity of vulnerable families is upheld, and essential needs in food, healthcare, education, and sustainable livelihoods are met.",
  },
  mission: {
    ar: "تنفيذ برامج إغاثية وتنموية منظّمة في ولاية القضارف، تعتمد على الحصر الميداني الدقيق، والشراكات الموثوقة، والشفافية في إدارة الموارد وتوجيهها لمستحقيها.",
    en: "Delivering structured humanitarian relief and development programs across Gedaref State grounded in rigorous field assessment, trusted partnerships, and transparent stewardship of resources.",
  },
};

export const IMPACT_STATS: ImpactMetric[] = [
  {
    id: "beneficiaries",
    value: "35,000+",
    numericValue: 35000,
    suffix: "+",
    label: {
      ar: "مستفيد",
      en: "Beneficiaries Reached",
    },
    detail: {
      ar: "من الأسر النازحة والمتعففة والطلاب والنساء في ولاية القضارف",
      en: "Displaced families, vulnerable households, students, and women across Gedaref",
    },
  },
  {
    id: "projects",
    value: "14",
    numericValue: 14,
    suffix: "",
    label: {
      ar: "مشروعاً وبرنامجاً ميدانياً",
      en: "Verified Field Projects",
    },
    detail: {
      ar: "11 مشروعاً مكتملاً و3 برامج سنوية مستمرة منذ 2018",
      en: "11 completed interventions and 3 ongoing annual programs since 2018",
    },
  },
  {
    id: "sectors",
    value: "4",
    numericValue: 4,
    suffix: "",
    label: {
      ar: "قطاعات إنسانية وتنموية",
      en: "Core Program Sectors",
    },
    detail: {
      ar: "الإغاثة والأمن الغذائي، الصحة، التعليم، والتمكين الاقتصادي",
      en: "Relief & Food Security, Healthcare, Education, and Economic Empowerment",
    },
  },
  {
    id: "years",
    value: "8+",
    numericValue: 8,
    suffix: "+",
    label: {
      ar: "سنوات من العمل الميداني منذ 2018",
      en: "Years of Field Action Since 2018",
    },
    detail: {
      ar: "حضور متواصل في مراكز الإيواء والقرى الريفية والمرافق الصحية",
      en: "Continuous presence in shelters, rural villages, and health facilities",
    },
  },
];

export const OPERATIONAL_PILLARS: GovernanceItem[] = [
  {
    id: "mandate",
    index: "01",
    title: {
      ar: "الشرعية والتنسيق الرسمي",
      en: "Legal Mandate & Official Coordination",
    },
    description: {
      ar: "جمعية مسجلة رسمياً لدى مفوضية العون الإنساني منذ يناير 2021، وتعمل بتنسيق مباشر مع الجهات الرسمية والمحلية في ولاية القضارف.",
      en: "Officially registered with the Humanitarian Aid Commission since January 2021, operating in direct coordination with state and local authorities in Gedaref.",
    },
  },
  {
    id: "presence",
    index: "02",
    title: {
      ar: "الانتشار الميداني المباشر",
      en: "Direct Field Presence",
    },
    description: {
      ar: "حضور عملي في مراكز الإيواء ومعسكرات النزوح ونقاط الاستقبال على الطريق القومي، إلى جانب القرى الريفية والمرافق الصحية بالولاية.",
      en: "Active operational footprint across displacement shelters, reception hubs along the national highway, rural villages, and state health facilities.",
    },
  },
  {
    id: "joint-execution",
    index: "03",
    title: {
      ar: "خبرة التنفيذ المشترك",
      en: "Joint Implementation Track Record",
    },
    description: {
      ar: "سجل عملي موثق في إدارة وتنفيذ مشاريع إغاثية مموّلة بشراكات محلية ودولية مع الالتزام الكامل بالتوثيق ورفع التقارير الختامية.",
      en: "Proven operational record managing and delivering relief projects funded through national and international partnerships with full reporting compliance.",
    },
  },
  {
    id: "continuity",
    index: "04",
    title: {
      ar: "استمرارية البرامج",
      en: "Sustained Program Continuity",
    },
    description: {
      ar: "الجمع المتوازن بين التدخلات الطارئة وقت الأزمات والمشاريع السنوية الثابتة التي تخدم الأسر المتعففة بلا انقطاع منذ عام 2018.",
      en: "Balancing rapid emergency interventions during crises with reliable annual programs serving vulnerable households continuously since 2018.",
    },
  },
];

export const CORE_PRINCIPLES: GovernanceItem[] = [
  {
    id: "dignity",
    index: "01",
    title: {
      ar: "حفظ كرامة المستفيدين",
      en: "Preserving Beneficiary Dignity",
    },
    description: {
      ar: "مراعاة خصوصية الأسر وصون كرامتهم في جميع مراحل الحصر والتوزيع والتوثيق الإعلامي، مع حظر نشر صور تكشف وجوه المستفيدين أثناء التوزيع.",
      en: "Safeguarding household privacy across assessment, distribution, and media documentation, strictly prohibiting identifiable beneficiary photos during aid distribution.",
    },
  },
  {
    id: "needs-first",
    index: "02",
    title: {
      ar: "الأولوية للاحتياج الفعلي",
      en: "Needs-Based Prioritization",
    },
    description: {
      ar: "توزيع الدعم وفق معايير ميدانية واضحة وموضوعية تمنح الأولوية للأسر الأشد هشاشة وذوي الاحتياج الفعلي دون أي تمييز.",
      en: "Allocating assistance through transparent field criteria that prioritize the most vulnerable households strictly by need and without discrimination.",
    },
  },
  {
    id: "transparency",
    index: "03",
    title: {
      ar: "الشفافية والمساءلة",
      en: "Transparency & Accountability",
    },
    description: {
      ar: "ضبط الإجراءات المالية والمشتريات وتوثيق الفواتير، وتقديم تقارير إنجاز واضحة وموثقة للشركاء والجهات الداعمة.",
      en: "Enforcing disciplined financial and procurement controls, invoice verification, and clear narrative and financial reporting to partners and donors.",
    },
  },
  {
    id: "synergy",
    index: "04",
    title: {
      ar: "التنسيق وتكامل الجهود",
      en: "Coordination & Synergy",
    },
    description: {
      ar: "العمل المشترك مع المنظمات والمبادرات الشبابية والقطاع الخاص والجهات الرسمية لتفادي الازدواجية وتوسيع نطاق الأثر الميداني.",
      en: "Collaborating with NGOs, youth coalitions, the private sector, and public institutions to prevent duplication and maximize community impact.",
    },
  },
];

export const ADMINISTRATIVE_UNITS: GovernanceItem[] = [
  {
    id: "executive-office",
    index: "01",
    title: {
      ar: "المكتب التنفيذي",
      en: "Executive Office",
    },
    description: {
      ar: "الإشراف العام على أعمال الجمعية، واعتماد الخطط والسياسات المؤسسية، والتمثيل الرسمي والقانوني للجمعية لدى الجهات المختصة.",
      en: "Provides strategic oversight, approves institutional plans and policies, and holds formal legal representation before state and partner bodies.",
    },
  },
  {
    id: "programs-dept",
    index: "02",
    title: {
      ar: "إدارة البرامج والمشاريع",
      en: "Programs & Projects Department",
    },
    description: {
      ar: "إعداد مقترحات المشاريع، وإجراء الحصر الميداني وتقييم الاحتياجات، والإشراف المباشر على التنفيذ وعمليات التوزيع.",
      en: "Develops project proposals, leads field needs assessments and beneficiary verification, and supervises field execution and distributions.",
    },
  },
  {
    id: "finance-logistics",
    index: "03",
    title: {
      ar: "الإدارة المالية والمشتريات واللوجستيات",
      en: "Finance, Procurement & Logistics Department",
    },
    description: {
      ar: "ضبط المعاملات المالية، واستجلاب عروض الأسعار التنافسية، وإدارة المخزون والترحيل وتوثيق الفواتير وسندات الصرف.",
      en: "Governs financial controls, competitive vendor quotations, warehouse inventory, field transport, and audited invoice documentation.",
    },
  },
  {
    id: "media-partnerships",
    index: "04",
    title: {
      ar: "إدارة الإعلام والعلاقات العامة والشراكات",
      en: "Media, Public Relations & Partnerships Department",
    },
    description: {
      ar: "التواصل المؤسسي مع الشركاء والمانحين، وإدارة المنصة الرقمية الرسمية، وإعداد تقارير الإنجاز والبيانات التوثيقية.",
      en: "Leads institutional engagement with donors and partners, manages the official digital platform, and authors progress dispatches and reports.",
    },
  },
  {
    id: "volunteers-unit",
    index: "05",
    title: {
      ar: "وحدة المتطوعين",
      en: "Volunteers Unit",
    },
    description: {
      ar: "استقطاب وتنظيم وتأهيل الفرق الميدانية التطوعية المشاركة في تنفيذ المشاريع الإغاثية والموسمية وحملات التوعية.",
      en: "Recruits, coordinates, and trains field volunteer teams supporting emergency distributions, seasonal programs, and community outreach.",
    },
  },
];

export const ACCOUNTABILITY_MECHANISMS: GovernanceItem[] = [
  {
    id: "field-verification",
    index: "01",
    title: {
      ar: "الحصر والتحقق الميداني",
      en: "Field Assessment & Verification",
    },
    description: {
      ar: "تحديث كشوفات الأسر المستحقة وفق معايير واضحة والتأكد من عدم تكرار الاستفادة لضمان عدالة وصول الدعم.",
      en: "Continuously updating verified beneficiary registries against transparent vulnerability criteria and cross-checking to prevent duplication.",
    },
  },
  {
    id: "direct-procurement",
    index: "02",
    title: {
      ar: "المشتريات المباشرة",
      en: "Competitive Direct Procurement",
    },
    description: {
      ar: "استجلاب عروض أسعار متعددة والشراء المباشر من الموردين المعتمدين لتقليل التكلفة التشغيلية وتعظيم أثر التمويل.",
      en: "Soliciting multiple quotations and procuring directly from vetted suppliers to minimize overhead and maximize aid value per contribution.",
    },
  },
  {
    id: "safeguarding",
    index: "03",
    title: {
      ar: "ضوابط التوثيق وحماية المستفيدين",
      en: "Documentation Ethics & Beneficiary Safeguarding",
    },
    description: {
      ar: "الالتزام الصارم بعدم نشر صور تمس كرامة المستفيدين أو تكشف وجوههم أثناء استلام المساعدات أو عمليات التوزيع الميداني.",
      en: "Enforcing a strict Do-No-Harm documentation policy that prohibits publishing images that compromise beneficiary dignity or reveal faces during distributions.",
    },
  },
  {
    id: "final-reporting",
    index: "04",
    title: {
      ar: "التقارير الختامية",
      en: "Final Narrative & Financial Reporting",
    },
    description: {
      ar: "تسليم الجهات الشريكة والداعمة تقارير إنجاز شاملة توثّق مراحل التنفيذ والمخرجات الميدانية والموقف المالي لكل مشروع.",
      en: "Delivering comprehensive close-out reports to funding and implementing partners documenting execution milestones, outputs, and financial reconciliation.",
    },
  },
];

export const GOVERNANCE_UNITS: GovernanceUnit[] = [
  {
    id: "exec-office",
    parentId: null,
    tier: "executive",
    title: {
      ar: "المكتب التنفيذي",
      en: "Executive Office",
    },
    description: {
      ar: "الإشراف العام على أعمال الجمعية، واعتماد الخطط والسياسات المؤسسية، والتمثيل الرسمي والقانوني للجمعية لدى الجهات المختصة ومفوضية العون الإنساني.",
      en: "Provides strategic oversight, approves institutional plans and safeguarding policies, and holds formal legal representation before state authorities and the Humanitarian Aid Commission.",
    },
    responsibilities: {
      ar: [
        "الإشراف العام على الخطط الاستراتيجية والبرامج السنوية للجمعية",
        "اعتماد السياسات المؤسسية وضوابط الحوكمة والرقابة الداخلية",
        "التمثيل القانوني والرسمي أمام مفوضية العون الإنساني وحكومة ولاية القضارف",
        "إجازة اتفاقيات الشراكة والتعاون مع المنظمات الوطنية والدولية",
      ],
      en: [
        "Oversee institutional strategy and annual humanitarian workplans",
        "Approve governance policies, internal controls, and safeguarding standards",
        "Represent the Association legally before HAC and Gedaref State authorities",
        "Authorize formal partnership agreements with national and international NGOs",
      ],
    },
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "programs-dept",
    parentId: "exec-office",
    tier: "department",
    title: {
      ar: "إدارة البرامج والمشاريع",
      en: "Programs & Projects Department",
    },
    description: {
      ar: "إعداد مقترحات المشاريع، وإجراء الحصر الميداني وتقييم الاحتياجات، والإشراف المباشر على التنفيذ وعمليات التوزيع وفق معايير الأولوية والشفافية.",
      en: "Develops project proposals, conducts field needs assessments and beneficiary verification, and supervises direct field execution and distributions.",
    },
    responsibilities: {
      ar: [
        "إعداد مقترحات المشاريع وخطط الاستجابة الطارئة والتنموية",
        "قيادة عمليات الحصر والتحقق الميداني وتحديث كشوفات الأسر المستحقة",
        "الإشراف المباشر على التوزيع الميداني في مراكز الإيواء والقرى الريفية",
        "إعداد التقارير الفنية وتقارير الإنجاز الميدانية لكل تدخل",
      ],
      en: [
        "Author emergency response and development project proposals",
        "Lead field needs assessments and verified beneficiary registries",
        "Supervise field distributions across shelters, transit hubs, and rural villages",
        "Compile technical progress and close-out narrative reports",
      ],
    },
    sortOrder: 2,
    isActive: true,
  },
  {
    id: "finance-logistics-dept",
    parentId: "exec-office",
    tier: "department",
    title: {
      ar: "الإدارة المالية والمشتريات واللوجستيات",
      en: "Finance, Procurement & Logistics",
    },
    description: {
      ar: "ضبط المعاملات المالية، واستجلاب عروض الأسعار التنافسية، وإدارة المخزون والترحيل وتوثيق الفواتير وسندات الصرف وفق أعلى معايير الشفافية.",
      en: "Governs financial controls, competitive vendor quotations, warehouse inventory, field transport, and audited invoice and disbursement documentation.",
    },
    responsibilities: {
      ar: [
        "ضبط السجلات المالية ومراجعة سندات الصرف والفواتير المعتمدة",
        "استجلاب عروض الأسعار التنافسية وتنفيذ المشتريات المباشرة من الموردين",
        "إدارة المخازن وسلاسل الإمداد والترحيل الميداني للمساعدات",
        "إعداد التسويات والتقارير المالية الختامية للجهات الداعمة والشركاء",
      ],
      en: [
        "Maintain financial ledgers and audit disbursement vouchers and invoices",
        "Solicit competitive vendor quotations and execute direct procurement",
        "Manage warehousing, supply chains, and field aid transport logistics",
        "Deliver financial reconciliations and final financial reports to donors",
      ],
    },
    sortOrder: 3,
    isActive: true,
  },
  {
    id: "media-pr-dept",
    parentId: "exec-office",
    tier: "department",
    title: {
      ar: "إدارة الإعلام والعلاقات العامة والشراكات",
      en: "Media, Public Relations & Partnerships",
    },
    description: {
      ar: "التواصل المؤسسي مع الشركاء والمانحين، وإدارة المنصة الرقمية الرسمية، وإعداد تقارير الإنجاز والبيانات التوثيقية الملتزمة بضوابط صون الكرامة.",
      en: "Leads institutional engagement with donors and partners, manages the official digital portal, and produces progress dispatches under strict beneficiary safeguarding rules.",
    },
    responsibilities: {
      ar: [
        "بناء وتطوير العلاقات المؤسسية مع المنظمات والقطاع الخاص والمانحين",
        "إدارة الموقع الرسمي والمنصات الرقمية وصياغة البيانات الصحفية الموثقة",
        "مراجعة المواد التوثيقية والصور لضمان الالتزام التام بصون كرامة المستفيدين",
        "إدارة قنوات التواصل الرسمية وآلية تلقي الملاحظات المجتمعية",
      ],
      en: [
        "Cultivate institutional partnerships with NGOs, private sector, and donors",
        "Manage the official web portal, digital channels, and verified press dispatches",
        "Review all visual documentation to enforce beneficiary dignity and privacy",
        "Coordinate official communications and community feedback channels",
      ],
    },
    headName: {
      ar: "أحمد عمر حمد",
      en: "Ahmed Omer Hamad",
    },
    headTitle: {
      ar: "مسؤول الإعلام والعلاقات العامة",
      en: "Media & Public Relations Officer",
    },
    sortOrder: 4,
    isActive: true,
  },
  {
    id: "volunteers-unit",
    parentId: "programs-dept",
    tier: "unit",
    title: {
      ar: "وحدة المتطوعين",
      en: "Volunteers Coordination Unit",
    },
    description: {
      ar: "استقطاب وتنظيم وتأهيل الفرق الميدانية التطوعية المشاركة في تنفيذ المشاريع الإغاثية والموسمية وحملات التوعية الصحية ودعم الطلاب.",
      en: "Recruits, coordinates, and trains field volunteer teams supporting emergency relief distributions, seasonal programs, health outreach, and student initiatives.",
    },
    responsibilities: {
      ar: [
        "استقطاب وتسجيل المتطوعين من أبناء وبنات ولاية القضارف",
        "تأهيل الفرق الميدانية على مبادئ العمل الإنساني وصون كرامة المستفيدين",
        "تنظيم الجداول الميدانية وتوزيع الفرق على مراكز الإيواء والقرى الريفية",
        "متابعة مشاركة المتطوعين وتوثيق ساعات وأثر العمل التطوعي",
      ],
      en: [
        "Recruit and onboard local community volunteers across Gedaref State",
        "Train field teams on humanitarian principles and Do-No-Harm safeguarding",
        "Coordinate field deployment schedules across shelters and rural outreach sites",
        "Track volunteer participation and field readiness across all four sectors",
      ],
    },
    sortOrder: 5,
    isActive: true,
  },
];

export const INSTITUTIONAL_MILESTONES: InstitutionalMilestone[] = [
  {
    id: "milestone-2018",
    year: { ar: "2018", en: "2018" },
    phase: { ar: "التأسيس والانطلاقة المجتمعية", en: "Founding & Community Roots" },
    title: {
      ar: "التأسيس وبرامج التكافل الموسمي في ولاية القضارف",
      en: "Founding & Launch of Seasonal Solidarity Programs",
    },
    description: {
      ar: "انطلقت جمعية أيادي بيضاء الخيرية بمبادرة من أبناء وبنات المجتمع المحلي في ولاية القضارف، وأسست ثلاثة برامج سنوية دائمة: الحقيبة الرمضانية، إفطارات الصائمين، وفرحة عيد الفطر للأطفال المرضى والأسر المتعففة.",
      en: "Founded by local community members in Gedaref State, launching three uninterrupted annual solidarity programs: Ramadan Food Baskets, Communal Iftars, and Eid al-Fitr Joy for vulnerable families and hospitalized children.",
    },
    highlight: {
      ar: "3 برامج سنوية دائمة بلا انقطاع",
      en: "3 uninterrupted annual programs launched",
    },
  },
  {
    id: "milestone-2021",
    year: { ar: "يناير 2021", en: "Jan 2021" },
    phase: { ar: "الاعتماد القانوني والحوكمة", en: "Legal Accreditation" },
    title: {
      ar: "التسجيل الرسمي لدى مفوضية العون الإنساني بولاية القضارف",
      en: "Official Registration with the Humanitarian Aid Commission (HAC)",
    },
    description: {
      ar: "استكملت الجمعية وضعها القانوني كمنظمة طوعية وطنية مسجلة رسمياً لدى مفوضية العون الإنساني بولاية القضارف، مع ترسيخ الهيكل الإداري وفصل المهام بين التخطيط والمشتريات والرقابة المالية.",
      en: "Secured formal legal accreditation as a registered national NGO under HAC Gedaref State, institutionalizing its five-unit administrative structure and segregation of financial and field duties.",
    },
    highlight: {
      ar: "تسجيل رسمي كامل — مفوضية العون الإنساني",
      en: "Full legal standing with HAC Gedaref",
    },
  },
  {
    id: "milestone-2022",
    year: { ar: "2022", en: "2022" },
    phase: { ar: "التنمية والتمكين المستدام", en: "Resilience & Livelihoods" },
    title: {
      ar: "برامج التمكين الاقتصادي للمرأة واستمرارية التعليم",
      en: "Women's Economic Empowerment & Education Continuity",
    },
    description: {
      ar: "توسّع عمل الجمعية نحو الحلول المستدامة عبر إطلاق مشاريع التمكين الاقتصادي للأرامل والنساء المعيلات بتمويل المشاريع الإنتاجية الصغيرة، إلى جانب دعم طلاب المدارس والتركيز الأكاديمي لطلاب الشهادة الثانوية.",
      en: "Expanded beyond seasonal aid into sustainable livelihoods by funding women-led micro-enterprises for widows and female heads of households, alongside school supply kits and free Secondary Certificate academic support.",
    },
    highlight: {
      ar: "انتقال من الإغاثة الموسمية إلى التمكين الإنتاجي",
      en: "Expanded into women-led livelihoods & education",
    },
  },
  {
    id: "milestone-2023-2024",
    year: { ar: "2023 – 2024", en: "2023–2024" },
    phase: { ar: "الاستجابة للطوارئ والشراكات", en: "Emergency Response & Partnerships" },
    title: {
      ar: "الاستجابة الطارئة للنزوح والشراكات الدولية والمحلية",
      en: "Emergency Displacement Response & Joint Partnerships",
    },
    description: {
      ar: "مع توافد موجات النزوح إلى ولاية القضارف، قادت الجمعية تدخلات عاجلة في مراكز الإيواء وعلى امتداد الطريق القومي، ونفّذت مشاريع إغاثة ومياه وحقائب كرامة بالشراكة مع منظمة ريس (REAS) ومبادرة الواحد يورو بفرنسا وتنسيقية المبادرات الشبابية، إضافة إلى حملات أكتوبر الوردي بالتنسيق مع حكومة الولاية.",
      en: "Mobilized rapid emergency operations across shelters and along the national highway, delivering meals, clean water, and Dignity Kits with REAS Organization, One Euro Initiative France, and Youth Initiatives Coordination, alongside state-coordinated Pink October health outreach.",
    },
    highlight: {
      ar: "أكثر من 35,000 مستفيد و6 شراكات موثقة",
      en: "35,000+ beneficiaries & 6 verified partners",
    },
  },
  {
    id: "milestone-2026",
    year: { ar: "2026", en: "2026" },
    phase: { ar: "الاستمرارية والتحول المؤسسي", en: "Institutional Continuity" },
    title: {
      ar: "استمرارية البرامج الميدانية والبوابة المؤسسية الرقمية",
      en: "Continuous Field Programs & Institutional Digital Portal",
    },
    description: {
      ar: "مواصلة تنفيذ الأنشطة الميدانية بما في ذلك فرحة العيد والدعم النفسي بمعسكر أبايو للنازحين، وإطلاق البوابة المؤسسية الرقمية الموحدة والملف التعريفي 2027 لتعزيز الشفافية والتواصل المباشر مع الشركاء والمانحين والمجتمع.",
      en: "Sustained field impact including psychosocial and Eid recreation at Abayou Displacement Camp, paired with launching the unified digital portal and 2027 Institutional Profile to elevate transparency and partner engagement.",
    },
    highlight: {
      ar: "14 مشروعاً موثقاً وملف تعريفي 2027",
      en: "14 verified projects & 2027 Institutional Dossier",
    },
  },
];

export const PROGRAM_SECTORS: ProgramSector[] = [
  {
    id: "relief",
    code: "01",
    title: {
      ar: "الإغاثة والأمن الغذائي والاستجابة للطوارئ",
      en: "Relief, Food Security & Emergency Response",
    },
    shortTitle: {
      ar: "الإغاثة والأمن الغذائي",
      en: "Relief & Food Security",
    },
    summary: {
      ar: "يمثل المحور الأكبر في عمل الجمعية، ويشمل الاستجابة الطارئة لموجات النزوح في مراكز الإيواء وعلى الطريق القومي، إلى جانب البرامج الموسمية الدائمة والدعم النفسي والاجتماعي منذ 2018.",
      en: "The Association's largest operational pillar, combining rapid emergency relief for displaced families in shelters and transit hubs with permanent seasonal food security and psychosocial programs since 2018.",
    },
    interventions: {
      ar: [
        "تأمين وتوزيع الوجبات الساخنة والمطهية للأسر النازحة في مراكز الإيواء",
        "سقيا المياه وتوفير مياه الشرب النظيفة في معسكرات النزوح ونقاط الاستقبال",
        "توزيع حقائب الكرامة للنساء والفتيات في سن الإنجاب وفق معايير الحماية",
        "البرامج الموسمية المستمرة: الحقيبة الرمضانية، إفطارات الصائمين، وفرحة عيد الفطر",
      ],
      en: [
        "Daily cooked and ready-to-eat meals for displaced households in temporary shelters",
        "Safe drinking water trucking and distribution across camps and transit hubs",
        "Dignity Kits tailored for displaced women and adolescent girls",
        "Permanent annual initiatives: Ramadan Food Baskets, Communal Iftars, and Eid Joy",
      ],
    },
    projectCount: 9,
  },
  {
    id: "healthcare",
    code: "02",
    title: {
      ar: "الرعاية والتوعية الصحية",
      en: "Healthcare & Preventive Awareness",
    },
    shortTitle: {
      ar: "الرعاية والتوعية الصحية",
      en: "Healthcare & Awareness",
    },
    summary: {
      ar: "تعزيز التثقيف الصحي الوقائي، وتنظيم حملات الكشف المبكر لصحة المرأة في المدن والقرى الريفية، وحشد المناصرة المؤسسية لبرامج الرعاية الصحية الأولية بولاية القضارف.",
      en: "Advancing preventive health education, rural outreach campaigns for women's early screening, and institutional advocacy supporting primary healthcare services across Gedaref State.",
    },
    interventions: {
      ar: [
        "حملات التوعية السنوية بسرطان الثدي والكشف المبكر (أكتوبر الوردي)",
        "الزيارات التوعوية الميدانية للقرى الريفية لرفع وعي النساء بالفحص الذاتي",
        "حشد الدعم والمناصرة الرسمية بالتنسيق مع حكومة ولاية القضارف والمرافق الصحية",
        "برامج الدعم النفسي والترفيهي للأطفال المنومين بمستشفى الأطفال بالقضارف",
      ],
      en: [
        "Annual Pink October breast cancer awareness and early-detection campaigns",
        "Rural village outreach educating women and girls on warning signs and self-screening",
        "Official health advocacy mobilized with Gedaref State leadership and health colleges",
        "Psychosocial support activities for hospitalized children at Gedaref Pediatric Hospital",
      ],
    },
    projectCount: 2,
  },
  {
    id: "education",
    code: "03",
    title: {
      ar: "التعليم وبناء القدرات المعرفية",
      en: "Education & Academic Continuity",
    },
    shortTitle: {
      ar: "التعليم",
      en: "Education",
    },
    summary: {
      ar: "دعم استمرارية التعليم للطلاب من الأسر المتعففة والمتأثرة بالأزمات عبر توفير المستلزمات المدرسية وتهيئة بيئة أكاديمية مجانية لطلاب الشهادة الثانوية السودانية.",
      en: "Safeguarding uninterrupted education for students from vulnerable and crisis-affected households through school supply kits and free academic revision programs for Secondary Certificate candidates.",
    },
    interventions: {
      ar: [
        "توزيع الحقيبة المدرسية والأدوات الأساسية لتلاميذ مرحلتي الأساس والثانوي",
        "تنظيم برنامج التركيز الأكاديمي المجاني لطلاب الشهادة الثانوية السودانية",
        "تجهيز قاعات المراجعات النهائية وتنفيذ الامتحانات التجريبية المجانية",
        "إشراك نخبة من المعلمين المتطوعين لتعويض الفاقد التعليمي والحد من التسرب المدرسي",
      ],
      en: [
        "Distribution of school bags and learning supplies for primary and secondary students",
        "Free Secondary Certificate Academic Revision Program with equipped study halls",
        "Structured mock examinations and intensive subject reviews before national finals",
        "Mobilizing volunteer educators to bridge learning gaps and prevent school dropout",
      ],
    },
    projectCount: 2,
  },
  {
    id: "empowerment",
    code: "04",
    title: {
      ar: "التمكين الاجتماعي والاقتصادي",
      en: "Social & Economic Empowerment",
    },
    shortTitle: {
      ar: "التمكين الاجتماعي والاقتصادي",
      en: "Social & Economic Empowerment",
    },
    summary: {
      ar: "تحويل الدعم الإنساني إلى مسارات مستدامة للاعتماد على الذات عبر تمويل وتجهيز المشاريع الإنتاجية الصغيرة الموجهة للأرامل والنساء المعيلات والأسر الأشد هشاشة.",
      en: "Transitioning vulnerable households toward dignified self-reliance by providing startup capital and productive assets for women-led micro-enterprises in Gedaref State.",
    },
    interventions: {
      ar: [
        "توفير التمويل التأسيسي ومستلزمات الإنتاج للأرامل والنساء المعيلات للأسر",
        "إطلاق مشاريع صغيرة مدرة للدخل في إعداد وتجهيز الأغذية والمأكولات الشعبية",
        "تعزيز الاستقرار المالي والاعتماد على الذات للأسر المتعففة بالمجتمعات الهشة",
        "دمج البعد الاجتماعي وحماية الفئات الضعيفة ضمن كافة تدخلات التمكين",
      ],
      en: [
        "Startup financing and productive toolkits for widows and female heads of households",
        "Home-based micro-enterprises in traditional food preparation and local catering",
        "Strengthening household financial stability and long-term self-reliance",
        "Integrating social protection safeguards across all women's livelihood interventions",
      ],
    },
    projectCount: 1,
  },
];

export const PROJECTS: ProjectRecord[] = [
  {
    id: "projects-1792291169167",
    slug: "rapid-response-emergencies",
    sector: "relief",
    status: "completed",
    timeline: { ar: "2024", en: "2024" },
    yearSort: 2024,
    featured: true,
    title: {
      ar: "مشروع الاستجابة السريعة لحالات الطوارئ",
      en: "Rapid Response Project for Emergencies",
    },
    summary: {
      ar: "استجابة إنسانية طارئة بالشراكة مع منظمة ريس (REAS) لتقديم الإغاثة العاجلة للفارين والنازحين على امتداد الطريق القومي ومراكز الاستقبال، تضمنت توزيع الوجبات الغذائية الجاهزة ومياه الشرب النظيفة وتوزيع حقائب الكرامة المخصصة للنساء والفتيات في سن الإنجاب.",
      en: "An emergency humanitarian response carried out in partnership with REAS Organization, delivering urgent relief to fleeing and displaced persons along the national highway and transit centers, providing meals, safe drinking water, and Dignity Kits for women and adolescent girls.",
    },
    objectives: {
      ar: [
        "توزيع الوجبات الغذائية الجاهزة للنازحين على امتداد الطريق القومي",
        "تأمين مياه الشرب النظيفة وسقيا المياه في نقاط التجمع ومراكز الاستقبال",
        "توزيع حقائب الكرامة المخصصة للنساء والفتيات في سن الإنجاب لتغطية احتياجاتهن الشخصية والصحية",
      ],
      en: [
        "Distribute emergency food rations to displaced individuals traveling along national highway routes",
        "Provide clean drinking water and water trucking at transit hubs and reception points",
        "Deliver Dignity Kits tailored for women and adolescent girls to maintain personal hygiene and wellbeing",
      ],
    },
    targetGroup: {
      ar: "النازحون الجدد على الطريق القومي والنساء والفتيات بمراكز الإيواء",
      en: "Newly displaced transit populations along highway routes, women, and adolescent girls",
    },
    partner: {
      ar: "بالشراكة مع منظمة ريس (REAS)",
      en: "In Partnership with REAS Organization",
    },
    location: {
      ar: "ولاية القضارف — الطريق القومي ومعسكرات النزوح",
      en: "Gedaref State — National Highway & Displacement Shelters",
    },
  },
  {
    id: "projects-1792290061433",
    slug: "ramadan-food-basket-project",
    sector: "relief",
    status: "ongoing",
    timeline: { ar: "2018 – 2026", en: "2018–2026" },
    yearSort: 2026,
    featured: true,
    title: {
      ar: "مشروع الحقيبة الرمضانية (كيس الصائم)",
      en: "Ramadan Food Basket Project",
    },
    summary: {
      ar: "مبادرة موسمية سنوية مستمرة منذ عام 2018 تهدف إلى توزيع السلال الغذائية الأساسية على الأسر المتعففة والأشد حاجة في ولاية القضارف لتأمين احتياجاتها التموينية خلال شهر رمضان المبارك وتعزيز التكافل الاجتماعي.",
      en: "A permanent annual seasonal food assistance initiative active since 2018, distributing essential household food baskets to vulnerable families across Gedaref State during Ramadan to strengthen food security and social solidarity.",
    },
    objectives: {
      ar: [
        "تأمين المواد التموينية الأساسية للأسر المتعففة خلال شهر رمضان",
        "تعزيز قيم التكافل والتراحم الاجتماعي بين أفراد المجتمع",
        "تخفيف الضغوط المعيشية والاقتصادية عن الفئات الأكثر احتياجاً",
      ],
      en: [
        "Secure staple food supplies for vulnerable households during Ramadan",
        "Promote community cohesion and social solidarity",
        "Alleviate socioeconomic pressure on families in need",
      ],
    },
    targetGroup: {
      ar: "الأسر المتعففة والفئات الهشة بولاية القضارف",
      en: "Vulnerable and low-income households across Gedaref State",
    },
    partner: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    location: {
      ar: "ولاية القضارف",
      en: "Gedaref State",
    },
  },
  {
    id: "projects-1792290235817",
    slug: "ramadan-communal-iftars",
    sector: "relief",
    status: "ongoing",
    timeline: { ar: "2018 – 2026", en: "2018–2026" },
    yearSort: 2026,
    featured: true,
    title: {
      ar: "مشروع إفطارات الصائمين الرمضانية",
      en: "Ramadan Communal Iftars",
    },
    summary: {
      ar: "مشروع إغاثي موسمي مستمر منذ 2018 لتنظيم موائد الإفطار الجماعية وتوزيع وجبات الإفطار الساخنة يومياً على الصائمين من الفئات الضعيفة والنازحين في المعسكرات وعابري السبيل في ولاية القضارف طوال أيام شهر رمضان.",
      en: "An ongoing seasonal meal distribution program active since 2018, providing daily cooked hot iftar meals and community dining for vulnerable individuals, displaced families in camps, and travelers throughout Ramadan across Gedaref State.",
    },
    objectives: {
      ar: [
        "تأمين وجبات إفطار متكاملة يومياً للمستحقين والمستفيدين",
        "ترسيخ مظاهر التكافل الاجتماعي في المجتمع المحلي",
        "تقديم الدعم الغذائي لعابري السبيل والأسر النازحة في المعسكرات",
      ],
      en: [
        "Provide daily nutritious iftar meals to targeted beneficiaries",
        "Foster local community solidarity during the holy month",
        "Support daily wage workers, displaced households, and travelers with hot meals",
      ],
    },
    targetGroup: {
      ar: "الصائمون من الفئات الضعيفة، النازحون في المعسكرات، وعابرو السبيل",
      en: "Vulnerable fasting individuals, displaced persons in camps, and travelers",
    },
    partner: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    location: {
      ar: "ولاية القضارف",
      en: "Gedaref State",
    },
  },
  {
    id: "projects-1792290485688",
    slug: "eid-al-fitr-joy-project",
    sector: "relief",
    status: "ongoing",
    timeline: { ar: "2018 – 2026", en: "2018–2026" },
    yearSort: 2026,
    featured: true,
    title: {
      ar: "مشروع فرحة عيد الفطر",
      en: "Eid al-Fitr Joy Project",
    },
    summary: {
      ar: "مبادرة سنوية مستمرة منذ 2018 لتوزيع كسوة العيد وتنظيم فعاليات ترفيهية ودعم نفسي للأطفال المرضى المنومين بمستشفى الأطفال بالقضارف وأطفال مراكز الإيواء والأسر المتعففة.",
      en: "An ongoing annual humanitarian initiative active since 2018, providing Eid clothing to vulnerable children and families in shelter centers and Gedaref Pediatric Hospital, accompanied by recreational and psychosocial activities for hospitalized children.",
    },
    objectives: {
      ar: [
        "توزيع كسوة العيد على الأطفال في مستشفى الأطفال ومراكز الإيواء",
        "تنظيم برامج ترفيهية وفعاليات دعم نفسي للأطفال المنومين",
        "إدخال الفرحة والسرور على الأسر وتخفيف الأعباء المعيشية خلال فترة العيد",
      ],
      en: [
        "Distribute Eid clothing to children at the pediatric hospital and displacement shelters",
        "Organize recreational and psychosocial activities for hospitalized children",
        "Bring joy to vulnerable families and reduce seasonal living expenses",
      ],
    },
    targetGroup: {
      ar: "الأطفال المرضى بمستشفى الأطفال وأطفال مراكز الإيواء والأسر المتعففة",
      en: "Hospitalized children, children in shelter centers, and vulnerable families",
    },
    partner: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    location: {
      ar: "ولاية القضارف — مستشفى الأطفال ومراكز الإيواء",
      en: "Gedaref State — Pediatric Hospital & Shelters",
    },
  },
  {
    id: "projects-1792290685320",
    slug: "eid-joy-recreation-day-abayou-camp",
    sector: "relief",
    status: "completed",
    timeline: { ar: "2026", en: "2026" },
    yearSort: 2026,
    image: "/media/hero.jpg",
    title: {
      ar: "مشروع فرحة العيد واليوم الترفيهي الميداني — معسكر أبايو",
      en: "Eid Joy & Community Recreation Day — Abayou Camp",
    },
    summary: {
      ar: "نشاط إنساني وترفيهي ميداني نُفذ في معسكر أبايو للنازحين بالقضارف، تضمن توزيع الملابس الجديدة للنساء والأطفال وإقامة يوم ترفيهي مفتوح لتقديم الدعم النفسي والاجتماعي للأسر خلال أيام العيد.",
      en: "A community-level humanitarian initiative executed at Abayou Displacement Camp in Gedaref, incorporating new clothing distributions for women and children alongside an open recreational day providing psychosocial relief during Eid.",
    },
    objectives: {
      ar: [
        "توزيع الملابس الجديدة للنساء والأطفال في معسكر أبايو",
        "تنظيم يوم ترفيهي مفتوح وأنشطة تفاعلية للأطفال",
        "تقديم الدعم النفسي والاجتماعي للأسر النازحة والتخفيف من وطأة الظروف الإنسانية",
      ],
      en: [
        "Distribute new clothing items to women and children residing in Abayou Camp",
        "Organize an interactive open recreational program for displaced children",
        "Provide psychosocial support to displaced households during festive holidays",
      ],
    },
    targetGroup: {
      ar: "النساء والأطفال والأسر المقيمة بمعسكر أبايو للنازحين",
      en: "Women, children, and displaced families in Abayou Camp",
    },
    partner: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    location: {
      ar: "ولاية القضارف — معسكر أبايو للنازحين",
      en: "Gedaref State — Abayou Displacement Camp",
    },
  },
  {
    id: "projects-1792291410983",
    slug: "emergency-meals-water-shelters-phase-2",
    sector: "relief",
    status: "completed",
    timeline: { ar: "2024", en: "2024" },
    yearSort: 2024,
    title: {
      ar: "برنامج الإطعام وتوفير المياه بمراكز النزوح — المرحلة الثانية",
      en: "Emergency Meals & Water Distribution — Shelters (Phase II)",
    },
    summary: {
      ar: "تدخل إغاثي نفذته الجمعية بالشراكة مع مبادرة الواحد يورو بفرنسا لتقديم الدعم الغذائي المستعجل وتأمين وجبات مطهية بصورة منتظمة وتوزيع مياه الشرب النظيفة لسد العجز المائي في مراكز الإيواء المختلفة بولاية القضارف.",
      en: "An emergency relief project implemented in partnership with One Euro Initiative France, providing regular cooked meals and clean drinking water distributions to address acute shortages across displacement shelters in Gedaref State.",
    },
    objectives: {
      ar: [
        "توفير وجبات غذائية مطهية بصورة منتظمة للأسر داخل مراكز الإيواء",
        "تأمين وتوزيع مياه الشرب النظيفة لسد العجز المائي في المعسكرات",
        "تخفيف وطأة الظروف المعيشية القاسية عن المتضررين من النزاع",
      ],
      en: [
        "Supply regular cooked meals to displaced households in shelter centers",
        "Distribute clean drinking water to address camp water shortages",
        "Mitigate acute humanitarian hardship for conflict-affected populations",
      ],
    },
    targetGroup: {
      ar: "النازحون والأسر المتضررة بمراكز الإيواء",
      en: "Displaced individuals and vulnerable households in shelters",
    },
    partner: {
      ar: "بالشراكة مع مبادرة الواحد يورو بفرنسا",
      en: "In Partnership with One Euro Initiative France",
    },
    location: {
      ar: "ولاية القضارف — معسكرات ومراكز النزوح",
      en: "Gedaref State — Displacement Shelters",
    },
  },
  {
    id: "projects-1792291614878",
    slug: "food-assistance-religious-institute-center",
    sector: "relief",
    status: "completed",
    timeline: { ar: "2024", en: "2024" },
    yearSort: 2024,
    title: {
      ar: "المشروع الغذائي لمتضرري الحرب — مركز المعهد الديني",
      en: "Food Assistance Project for Conflict-Affected Families — Religious Institute Center",
    },
    summary: {
      ar: "مشروع إغاثي ميداني نُفذ بالشراكة مع تنسيقية المبادرات الشبابية، ركّز على تأمين الإسناد الغذائي المنتظم وتوزيع الوجبات اليومية للأسر والأطفال والنساء وكبار السن المستضافين في مركز إيواء المعهد الديني بالقضارف.",
      en: "A targeted humanitarian food project executed in partnership with Youth Initiatives Coordination, providing regular food assistance and daily cooked meals to conflict-affected families, children, women, and elderly residents sheltered at the Religious Institute facility in Gedaref.",
    },
    objectives: {
      ar: [
        "توفير الإسناد الغذائي المنتظم للأسر المستضافة في مركز المعهد الديني",
        "تلبية الاحتياجات التغذوية اليومية للأطفال والنساء وكبار السن في المركز",
        "تعزيز الشراكة الميدانية مع المبادرات الشبابية الفاعلة لخدمة المتضررين",
      ],
      en: [
        "Provide sustained food support to families residing at the Religious Institute Center",
        "Meet daily dietary requirements for children, women, and elderly individuals",
        "Strengthen operational coordination with youth initiatives in crisis response",
      ],
    },
    targetGroup: {
      ar: "الأسر النازحة والمتضررة من الحرب في مركز المعهد الديني",
      en: "Conflict-affected displaced families sheltered at the Religious Institute Center",
    },
    partner: {
      ar: "بالشراكة مع تنسيقية المبادرات الشبابية",
      en: "In Partnership with Youth Initiatives Coordination",
    },
    location: {
      ar: "ولاية القضارف — مركز إيواء المعهد الديني",
      en: "Gedaref State — Religious Institute Shelter Center",
    },
  },
  {
    id: "projects-1792291912981",
    slug: "continuous-meal-food-security-program",
    sector: "relief",
    status: "completed",
    timeline: { ar: "2023 – 2026", en: "2023–2026" },
    yearSort: 2025,
    title: {
      ar: "برنامج الإطعام والأمن الغذائي المستمر للنازحين",
      en: "Continuous Meal & Food Security Assistance Program",
    },
    summary: {
      ar: "برنامج إنساني ممتد نفذته جمعية أيادي بيضاء الخيرية لتأمين الوجبات الغذائية والإسناد التمويني للأسر الوافدة والنازحين في مراكز الإيواء المختلفة بولاية القضارف والحد من الفجوة الغذائية في ظل استمرار الأزمة.",
      en: "An extended humanitarian program implemented by White Hands Charity Association to secure meal supplies and food relief for newly arrived and displaced families across shelters in Gedaref State, bridging persistent household food gaps.",
    },
    objectives: {
      ar: [
        "ضمان استمرارية توفير الوجبات الغذائية للنازحين في مراكز الإيواء",
        "الاستجابة السريعة لاحتياجات الأسر الوافدة حديثاً إلى ولاية القضارف",
        "الحد من الفجوة الغذائية وتعزيز صمود الأسر المتضررة من النزاع",
      ],
      en: [
        "Maintain continuous meal assistance for displaced persons across shelter locations",
        "Provide rapid emergency food response for newly arrived displaced households",
        "Bridge household nutritional gaps and build resilience for conflict-affected populations",
      ],
    },
    targetGroup: {
      ar: "النازحون والأسر الأشد هشاشة في مراكز الإيواء",
      en: "Displaced households in Gedaref temporary shelters",
    },
    partner: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    location: {
      ar: "ولاية القضارف — معسكرات ومراكز النزوح",
      en: "Gedaref State — Displacement Shelters",
    },
  },
  {
    id: "projects-1792290948736",
    slug: "emergency-meal-distribution-shelters-phase-1",
    sector: "relief",
    status: "completed",
    timeline: { ar: "2023", en: "2023" },
    yearSort: 2023,
    title: {
      ar: "برنامج الإطعام الطارئ بمراكز النزوح — المرحلة الأولى",
      en: "Emergency Meal Distribution — Displacement Shelters (Phase I)",
    },
    summary: {
      ar: "تدخل إغاثي طارئ مبكر لمقابلة موجات النزوح نُفذ بالشراكة مع منظمة أصدقاء السلام والتنمية، لتأمين وتوزيع الوجبات الغذائية المطهية والجاهزة والمطابقة لمعايير النظافة والسلامة للنازحين المقيمين في مراكز الإيواء بولاية القضارف.",
      en: "An early emergency relief intervention implemented in partnership with Friends of Peace and Development Organization, delivering hygienic daily prepared hot meals to displaced populations across temporary shelters in Gedaref State.",
    },
    objectives: {
      ar: [
        "سد الاحتياجات التغذوية العاجلة للأسر المتأثرة بموجات النزوح",
        "تأمين وجبات غذائية يومية جاهزة ومطابقة لمعايير النظافة والسلامة",
        "تخفيف المعاناة الإنسانية عن الأسر المستضافة في مراكز الإيواء",
      ],
      en: [
        "Address immediate nutritional needs of families displaced by conflict",
        "Ensure daily distribution of hygienic cooked food rations",
        "Ease humanitarian distress among families hosted in temporary shelter facilities",
      ],
    },
    targetGroup: {
      ar: "الأسر النازحة في مراكز الإيواء بالقضارف",
      en: "Displaced households in Gedaref temporary shelters",
    },
    partner: {
      ar: "بالشراكة مع منظمة أصدقاء السلام والتنمية",
      en: "In Partnership with Friends of Peace and Development Organization",
    },
    location: {
      ar: "ولاية القضارف — مراكز الإيواء",
      en: "Gedaref State — Displacement Shelters",
    },
  },
  {
    id: "projects-1792294166298",
    slug: "pink-october-community-awareness-gheraiqana",
    sector: "healthcare",
    status: "completed",
    timeline: { ar: "2024", en: "2024" },
    yearSort: 2024,
    featured: true,
    title: {
      ar: "حملة أكتوبر الوردي للتوعية الصحية الميدانية — قرية غريقانة",
      en: "Pink October Community Health Awareness Campaign — Gheraiqana Village",
    },
    summary: {
      ar: "حملة توعوية صحية ميدانية نفذتها الجمعية في قرية غريقانة بولاية القضارف، ركزت على إيصال رسائل التثقيف الصحي لنساء وفتيات القرية وتعريفهن بأهمية الكشف المبكر عن سرطان الثدي وعلاماته التحذيرية وآليات الفحص الذاتي والوقاية.",
      en: "A community health outreach campaign conducted in Gheraiqana village, Gedaref State, delivering vital health education to rural women and girls regarding breast cancer early detection, warning signs, self-examination practices, and preventive measures.",
    },
    objectives: {
      ar: [
        "إيصال برامج التوعية الصحية والوقائية للمجتمعات الريفية في ولاية القضارف",
        "تثقيف نساء القرية بآليات الفحص الذاتي وأهمية الكشف المبكر",
        "كسر حواجز التردد ونشر المعرفة الصحية لتعزيز سلامة وصحة المرأة الريفية",
      ],
      en: [
        "Extend preventive healthcare and awareness initiatives to rural communities in Gedaref State",
        "Educate rural women on self-examination practices and the necessity of early screening",
        "Address social hesitation and disseminate health knowledge to support rural women's wellbeing",
      ],
    },
    targetGroup: {
      ar: "النساء والفتيات في قرية غريقانة والمناطق الريفية المجاورة",
      en: "Women and adolescent girls in Gheraiqana village and adjacent rural localities",
    },
    partner: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    location: {
      ar: "ولاية القضارف — قرية غريقانة",
      en: "Gedaref State — Gheraiqana Village",
    },
  },
  {
    id: "projects-1792293971906",
    slug: "pink-october-breast-cancer-awareness-event",
    sector: "healthcare",
    status: "completed",
    timeline: { ar: "2023", en: "2023" },
    yearSort: 2023,
    title: {
      ar: "فعالية أكتوبر الوردي للتوعية بسرطان الثدي — كلية العلوم الصحية",
      en: "Pink October Breast Cancer Awareness Event — College of Health Sciences",
    },
    summary: {
      ar: "فعالية توعوية ومجتمعية نظمتها الجمعية تزامناً مع الشهر العالمي للتوعية بسرطان الثدي (أكتوبر الوردي) بكلية العلوم الصحية، بحضور والي ولاية القضارف وأعضاء حكومة الولاية، لرفع الوعي بالكشف المبكر وحشد الدعم الرسمي لبرامج صحة المرأة.",
      en: "An advocacy and health education event organized by the Association at the College of Health Sciences for Breast Cancer Awareness Month (Pink October), attended by the Governor of Gedaref State and state government leadership to promote early detection and mobilize official support for women's health.",
    },
    objectives: {
      ar: [
        "رفع الوعي المجتمعي بأهمية الكشف المبكر عن سرطان الثدي وطرق الفحص الذاتي",
        "حشد الدعم والمناصرة الرسمية من قيادة ولاية القضارف لبرامج صحة المرأة",
        "تعزيز التثقيف الصحي الوقائي وتشجيع المراجعة الطبية الدورية للمراكز الصحية",
      ],
      en: [
        "Raise community awareness regarding early detection of breast cancer and self-examination",
        "Mobilize official advocacy and support from Gedaref State leadership for women's health initiatives",
        "Promote preventive health education and encourage regular clinical check-ups",
      ],
    },
    targetGroup: {
      ar: "نساء وفتيات المجتمع المحلي والقيادات التنفيذية والمجتمعية بولاية القضارف",
      en: "Local women, girls, and executive and community stakeholders across Gedaref State",
    },
    partner: {
      ar: "بتنسيق ومشاركة رسمية مع حكومة ولاية القضارف",
      en: "In Official Coordination with Gedaref State Government",
    },
    location: {
      ar: "ولاية القضارف — كلية العلوم الصحية",
      en: "Gedaref State — College of Health Sciences",
    },
  },
  {
    id: "projects-1792289313994",
    slug: "free-secondary-certificate-academic-revision",
    sector: "education",
    status: "completed",
    timeline: { ar: "2021 – 2023", en: "2021–2023" },
    yearSort: 2023,
    featured: true,
    title: {
      ar: "برنامج التركيز الأكاديمي المجاني لطلاب الشهادة الثانوية",
      en: "Free Secondary Certificate Academic Revision Program",
    },
    summary: {
      ar: "مبادرة تعليمية لتهيئة بيئة أكاديمية متكاملة لطلاب الشهادة الثانوية السودانية في ولاية القضارف، عبر تجهيز قاعات للمراجعات النهائية وتقديم حصص دراسية مكثفة بالتعاون مع نخبة من المعلمين وإجراء امتحانات تجريبية مجانية لرفع جاهزية الطلاب.",
      en: "An educational initiative providing a comprehensive academic revision environment for Sudanese Secondary Certificate students in Gedaref State, including equipped study halls, intensive revision sessions with experienced volunteer teachers, and free mock examinations.",
    },
    objectives: {
      ar: [
        "توفير قاعات مهيأة ومجهزة للمراجعات والتركيز الأكاديمي",
        "تقديم حصص مراجعة شاملة لجميع المقررات بالتعاون مع معلمين أكفاء",
        "تنظيم اختبارات تجريبية مجانية لرفع جاهزية الطلاب للامتحانات النهائية",
        "دعم الاستقرار النفسي والأكاديمي للطلاب في ظل الظروف الاستثنائية",
      ],
      en: [
        "Provide equipped and suitable study halls for final academic revision",
        "Deliver comprehensive revision sessions with qualified teachers across curriculum subjects",
        "Conduct free mock examinations to enhance student exam readiness",
        "Support academic and psychological stability for students under challenging conditions",
      ],
    },
    targetGroup: {
      ar: "طلاب وطالبات الشهادة الثانوية السودانية بولاية القضارف",
      en: "Sudanese Secondary Certificate students across Gedaref State",
    },
    partner: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    location: {
      ar: "ولاية القضارف",
      en: "Gedaref State",
    },
  },
  {
    id: "projects-1792289777250",
    slug: "school-bag-assistance-project",
    sector: "education",
    status: "completed",
    timeline: { ar: "2018 – 2023", en: "2018–2023" },
    yearSort: 2023,
    title: {
      ar: "مشروع الحقيبة المدرسية",
      en: "School Bag Assistance Project",
    },
    summary: {
      ar: "مبادرة تعليمية سنوية وفرت المستلزمات والأدوات المدرسية الأساسية لتلاميذ مرحلتي الأساس والثانوي من الأسر المتعففة لمساعدتهم على مواصلة تعليمهم وتخفيف الأعباء المعيشية عن أولياء الأمور والحد من التسرب المدرسي في ولاية القضارف.",
      en: "An annual educational initiative providing essential school bags and learning supplies to primary and secondary students from vulnerable families across Gedaref State to sustain enrollment, curb dropout rates, and ease household financial burdens.",
    },
    objectives: {
      ar: [
        "دعم استمرارية تعليم الأطفال في مرحلتي الأساس والثانوي",
        "تخفيف العبء المالي المترتب على المستلزمات المدرسية عن كاهل الأسر المتعففة",
        "الحد من ظاهرة التسرب المدرسي في ولاية القضارف",
      ],
      en: [
        "Support educational continuity for primary and secondary students",
        "Reduce financial burdens on low-income families regarding school supplies",
        "Help curb student dropout rates across Gedaref State",
      ],
    },
    targetGroup: {
      ar: "طلاب وتلاميذ الأسر المتعففة والأشد حاجة",
      en: "Vulnerable and in-need primary and secondary school students",
    },
    partner: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    location: {
      ar: "ولاية القضارف",
      en: "Gedaref State",
    },
  },
  {
    id: "projects-1792292320862",
    slug: "womens-micro-enterprise-livelihood-empowerment",
    sector: "empowerment",
    status: "completed",
    timeline: { ar: "2022", en: "2022" },
    yearSort: 2022,
    featured: true,
    title: {
      ar: "مشروع التمكين الاقتصادي والمشاريع الإنتاجية للمرأة المعيلة",
      en: "Women's Micro-Enterprise & Livelihood Empowerment Project",
    },
    summary: {
      ar: "مبادرة تمكين اقتصادي هدفت إلى تعزيز سبل كسب العيش للأسر المتعففة والأرامل والنساء المعيلات في ولاية القضارف، عبر توفير التمويل التأسيسي ومستلزمات الإنتاج لإطلاق مشاريع صغيرة مدرة للدخل في إعداد وتجهيز الأغذية والمأكولات الشعبية بما يعزز الاعتماد على الذات.",
      en: "An economic empowerment initiative designed to strengthen sustainable livelihoods for widows, female heads of households, and vulnerable families across Gedaref State through startup financing and productive assets for home-based traditional food micro-enterprises.",
    },
    objectives: {
      ar: [
        "تمكين النساء المعيلات اقتصادياً عبر تأسيس مشاريع إنتاجية صغيرة مدرة للدخل",
        "توفير مستلزمات الإنتاج والدعم التأسيسي لتصنيع وبيع المنتجات الغذائية والمأكولات الشعبية",
        "تعزيز الاعتماد على الذات وتحقيق الاستقرار المالي للأسر المتعففة",
        "الحد من الفقر وتخفيف الضغوط المعيشية عن النساء في المجتمعات الهشة",
      ],
      en: [
        "Empower female breadwinners economically through viable, home-based micro-enterprises",
        "Provide productive startup tools and materials for local food preparation and sales",
        "Foster economic self-reliance and household financial stability for low-income families",
        "Alleviate socioeconomic vulnerability and reduce poverty among marginalized women",
      ],
    },
    targetGroup: {
      ar: "النساء المعيلات للأسر والأرامل والنساء الأشد هشاشة في ولاية القضارف",
      en: "Female-headed households, widows, and vulnerable women in Gedaref State",
    },
    partner: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    location: {
      ar: "ولاية القضارف",
      en: "Gedaref State",
    },
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "news-1792177431444",
    slug: "official-digital-portal-launch",
    date: "2026-10-16",
    category: {
      ar: "بيان رسمي موثق",
      en: "Verified Press Dispatch",
    },
    title: {
      ar: "جمعية أيادي بيضاء تطلق بوابتها الرقمية الرسمية لتعزيز الشفافية والتواصل المجتمعي",
      en: "White Hands Charity Association Launches Official Digital Portal to Strengthen Transparency and Community Engagement",
    },
    excerpt: {
      ar: "أعلنت جمعية أيادي بيضاء الخيرية عن الإطلاق الرسمي لموقعها الإلكتروني الجديد، في خطوة تهدف إلى تعزيز الشفافية المؤسسية وتسهيل الوصول إلى برامجها الإنسانية والتنموية.",
      en: "White Hands Charity Association has officially launched its new digital portal, marking a significant step toward reinforcing institutional transparency and facilitating public access to its humanitarian and development programs.",
    },
    body: {
      ar: [
        "أعلنت جمعية أيادي بيضاء الخيرية عن الإطلاق الرسمي لموقعها الإلكتروني الجديد، في خطوة تهدف إلى تعزيز الشفافية المؤسسية وتسهيل الوصول إلى برامجها الإنسانية والتنموية.",
        "تتيح المنصة الرقمية للجمهور والشركاء والجهات المانحة متابعة أحدث المشاريع الميدانية، والاطلاع على تقارير الأداء الدوري وقصص الأثر المباشر في المجتمع. كما يوفّر الموقع قنوات ميسّرة للراغبين في التطوع ودعم المبادرات القائمة، مما يعزز تكامل الجهود لإيصال المساعدات للفئات الأشد حاجة بكل وضوح وموثوقية.",
      ],
      en: [
        "White Hands Charity Association has officially launched its new digital portal, marking an important milestone toward reinforcing operational transparency and improving access to its humanitarian and development initiatives.",
        "The digital platform enables partners, donors, and the public to review ongoing field projects, periodic impact reports, and verified updates directly from the ground. It also introduces clear pathways for community members to volunteer and contribute to active programs, ensuring coordinated efforts to support vulnerable populations effectively.",
      ],
    },
  },
  {
    id: "news-1792177612067",
    slug: "world-teachers-day-free-focus-volunteers",
    date: "2026-10-16",
    category: {
      ar: "بيان رسمي موثق",
      en: "Verified Press Dispatch",
    },
    title: {
      ar: 'في اليوم العالمي للمعلم: جمعية أيادي بيضاء تحتفي بصنّاع الأمل وتكرّم متطوعي "برنامج التركيز المجاني"',
      en: 'On World Teachers’ Day: White Hands Charity Association Honors Educators and Applauds "Free Focus Program" Volunteers',
    },
    excerpt: {
      ar: "احتفت جمعية أيادي بيضاء الخيرية بمناسبة اليوم العالمي للمعلم، موجّهة تحية تقدير وإجلال للكوادر التعليمية التي تواصل أداء رسالتها السامية رغم كافة التحديات والظروف الاستثنائية.",
      en: "Commemorating World Teachers’ Day, White Hands Charity Association expressed deep gratitude to educators carrying out their vital mission amidst exceptional circumstances.",
    },
    body: {
      ar: [
        "احتفت جمعية أيادي بيضاء الخيرية بمناسبة اليوم العالمي للمعلم، موجّهة تحية تقدير وإجلال للكوادر التعليمية التي تواصل أداء رسالتها السامية رغم كافة التحديات والظروف الاستثنائية.",
        'وخصّت الجمعية بالشكر والثناء نخبة المعلمين المتطوعين الذين قادوا "برنامج التركيز المجاني"، مقدمين حصصاً دراسية مكثفة ودعماً أكاديمياً ونفسياً للطلاب لتعويض الفاقد التعليمي وتأهيلهم لاجتياز الامتحانات بثقة. وأكدت إدارة الجمعية أن هذا الجهد التطوعي المخلص يجسّد أسمى معاني التكافل المجتمعي وأثبت أن استمرار التعليم هو خط الدفاع الأول عن مستقبل الأجيال.',
      ],
      en: [
        "Commemorating World Teachers’ Day, White Hands Charity Association expressed its deep gratitude to educators carrying out their vital mission amidst challenging circumstances.",
        'The organization paid special tribute to the volunteer teachers of the "Free Focus Program," who provided vital academic support and intensive review sessions to help students overcome learning disruptions. White Hands Charity Association commended their dedication, noting that volunteer-led educational initiatives serve as a primary foundation for community resilience and youth empowerment.',
      ],
    },
  },
  {
    id: "news-1792177725253",
    slug: "pink-october-early-detection-campaign",
    date: "2026-10-05",
    category: {
      ar: "بيان رسمي موثق",
      en: "Verified Press Dispatch",
    },
    title: {
      ar: "بالتزامن مع أكتوبر الوردي: جمعية أيادي بيضاء تطلق حملة رقمية للتوعية بأهمية الكشف المبكر",
      en: "Pink October: White Hands Charity Association Launches Online Campaign to Promote Early Breast Cancer Detection",
    },
    excerpt: {
      ar: 'أطلقت جمعية أيادي بيضاء الخيرية عبر منصاتها الرقمية حملتها التوعوية السنوية لسرطان الثدي تحت شعار "أكتوبر الوردي"، لرفع الوعي الصحي الوقائي وتشجيع ثقافة الفحص المبكر.',
      en: 'In observance of Breast Cancer Awareness Month, White Hands Charity Association has rolled out its annual online campaign under "Pink October," promoting preventive healthcare knowledge and early screening.',
    },
    body: {
      ar: [
        'أطلقت جمعية أيادي بيضاء الخيرية عبر منصاتها الرقمية حملتها التوعوية السنوية لسرطان الثدي تحت شعار "أكتوبر الوردي"، لرفع الوعي الصحي الوقائي وتشجيع ثقافة الفحص المبكر.',
        "تتضمن الحملة نشر إرشادات طبية مبسطة، وتوضيح خطوات الفحص الذاتي الدوري، وتفنيد الشائعات الشائعة حول المرض، إلى جانب إبراز أهمية الفحص السريري الذي يسهم في رفع نسب الشفاء إلى أكثر من 95%. ودعت الجمعية كافة أفراد المجتمع لمشاركة المحتوى التوعوي والمساهمة في تعزيز الوعي الصحي للحفاظ على صحة وسلامة المرأة والأسرة.",
      ],
      en: [
        'In observance of Breast Cancer Awareness Month, White Hands Charity Association has rolled out its annual online campaign under "Pink October," aiming to spread preventive healthcare knowledge and advocate for regular screening.',
        "The initiative features clear instructional content on periodic self-examinations, dispels prevalent misconceptions, and underscores clinical data showing that early detection rates increase survival to over 95%. White Hands Charity Association encourages community members to share these awareness resources to safeguard women's health and promote proactive wellness practices.",
      ],
    },
  },
];

export const PARTNERS: PartnerRecord[] = [
  {
    id: "partners-1792184176061",
    name: {
      ar: "منظمة ريس (REAS)",
      en: "REAS Organization",
    },
    type: {
      ar: "شريك دولي إنساني",
      en: "International Humanitarian Partner",
    },
    year: "2024",
    scope: {
      ar: "مشروع الاستجابة السريعة لحالات الطوارئ (الوجبات، مياه الشرب، وحقائب الكرامة على الطريق القومي)",
      en: "Rapid Response Project for Emergencies (meals, drinking water, and Dignity Kits along the national highway)",
    },
    description: {
      ar: "شريك استراتيجي في تنفيذ مشروع الاستجابة السريعة لحالات الطوارئ، وتقديم الدعم الإغاثي والغذائي وتوزيع حقائب الكرامة للنازحين في مراكز الإيواء وعلى امتداد الطريق القومي.",
      en: "Strategic partner in executing the Rapid Response Project for Emergencies, delivering emergency food relief, clean drinking water, and Dignity Kits to displaced populations in shelters and along transit routes.",
    },
  },
  {
    id: "partners-1792184533028",
    name: {
      ar: "مبادرة الواحد يورو بفرنسا",
      en: "One Euro Initiative France",
    },
    type: {
      ar: "مبادرة مجتمعية وإنسانية",
      en: "Humanitarian Community Initiative",
    },
    year: "2024",
    scope: {
      ar: "برنامج الإطعام وتوفير مياه الشرب بمراكز النزوح (المرحلة الثانية)",
      en: "Emergency Meals & Water Distribution in Displacement Shelters (Phase II)",
    },
    description: {
      ar: "شراكة إنسانية في تمويل وتنفيذ حملات الإطعام وتوفير مياه الشرب النظيفة ومشاريع السقيا للنازحين المتأثرين بالنزاع في ولاية القضارف.",
      en: "Humanitarian partner supporting and funding food aid and clean water distribution campaigns for conflict-affected displaced persons in Gedaref State.",
    },
  },
  {
    id: "partners-1792184446077",
    name: {
      ar: "منظمة أصدقاء السلام والتنمية",
      en: "Friends of Peace and Development Organization",
    },
    type: {
      ar: "منظمة تنموية وإنسانية",
      en: "Humanitarian & Development NGO",
    },
    year: "2023",
    scope: {
      ar: "برنامج الإطعام الطارئ بمراكز النزوح (المرحلة الأولى)",
      en: "Emergency Meal Distribution in Displacement Shelters (Phase I)",
    },
    description: {
      ar: "شراكة ميدانية في تسيير برامج الإطعام العاجل وتوزيع الوجبات الغذائية الجاهزة لدعم الأسر والنازحين في مراكز الإيواء المتعددة بولاية القضارف.",
      en: "Field partner in coordinating emergency meal distribution programs to support displaced and vulnerable families across shelter centers in Gedaref State.",
    },
  },
  {
    id: "partners-1792184607388",
    name: {
      ar: "تنسيقية المبادرات الشبابية",
      en: "Youth Initiatives Coordination",
    },
    type: {
      ar: "تحالف مجتمعي وشبابي",
      en: "Community & Youth Coalition",
    },
    year: "2024",
    scope: {
      ar: "المشروع الغذائي لمتضرري الحرب بمركز إيواء المعهد الديني بالقضارف",
      en: "Food Assistance Project for Conflict-Affected Families at the Religious Institute Shelter",
    },
    description: {
      ar: "تنسيق ميداني مشترك في تنفيذ المشروعات الغذائية وإسناد مراكز الإيواء، لا سيما دعم المتضررين من الحرب في مركز المعهد الديني بالقضارف.",
      en: "Joint field coordination for emergency food relief and shelter support, particularly assisting conflict-affected families at the Religious Institute Center in Gedaref.",
    },
  },
  {
    id: "partners-1792184687628",
    name: {
      ar: "جمعية تكاتف الخيرية",
      en: "Takatuf Charity Association",
    },
    type: {
      ar: "منظمة مجتمع مدني خيرية",
      en: "Local Civil Society Organization",
    },
    year: "2024",
    scope: {
      ar: "إسناد وجبات الإطعام وبرامج السقيا الطارئة للأسر الوافدة والنازحين",
      en: "Joint emergency cooked meals and water distribution for newly arriving displaced families",
    },
    description: {
      ar: "تعاون محلي مشترك في إسناد وتوفير وجبات الإطعام وبرامج السقيا الطارئة للأسر الوافدة والنازحين إلى ولاية القضارف.",
      en: "Local collaborative partner in providing emergency cooked meals and water distribution to incoming displaced families arriving in Gedaref State.",
    },
  },
  {
    id: "partners-gedaref-state-government",
    name: {
      ar: "حكومة ولاية القضارف",
      en: "Gedaref State Government",
    },
    type: {
      ar: "تنسيق حكومي ورسمي",
      en: "Official State Coordination",
    },
    year: "2023",
    isGovernment: true,
    scope: {
      ar: "المشاركة والمناصرة الرسمية لوالي الولاية وأعضاء الحكومة في فعالية أكتوبر الوردي للتوعية الصحية والتنسيق الميداني الرسمي",
      en: "Official participation and advocacy by the Governor and state cabinet in the Pink October health awareness event and ongoing field coordination",
    },
    description: {
      ar: "تنسيق رسمي مباشر مع الجهات الحكومية بولاية القضارف ومفوضية العون الإنساني، بما في ذلك المشاركة الرسمية لوالي الولاية وأعضاء الحكومة في دعم برامج التوعية الصحية لصحة المرأة.",
      en: "Direct official coordination with Gedaref State authorities and the Humanitarian Aid Commission, highlighted by the Governor and cabinet's participation in women's health advocacy.",
    },
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "channels-1792244819986",
    kind: "phone",
    label: {
      ar: "الخط الساخن للاستفسارات العامة",
      en: "Official Inquiries Helpline",
    },
    description: {
      ar: "متاح خلال ساعات الدوام الرسمي للتواصل والشراكات",
      en: "Available during official working hours for inquiries and partnerships",
    },
    displayValue: {
      ar: "+249 126 797 775",
      en: "+249 126 797 775",
    },
    href: "tel:+249126797775",
  },
  {
    id: "channels-1792244642202",
    kind: "whatsapp",
    label: {
      ar: "منصة التواصل الميداني المباشر (واتساب)",
      en: "Direct Field & Community WhatsApp Desk",
    },
    description: {
      ar: "متاح لاستقبال الاستفسارات المجتمعية وتأكيد إشعارات التحويل البنكي",
      en: "Open for rapid community inquiries and confirming bank transfer receipts",
    },
    displayValue: {
      ar: "+249 993 376 090",
      en: "+249 993 376 090",
    },
    href: "https://wa.me/249993376090",
    external: true,
  },
  {
    id: "channels-1792243877644",
    kind: "email",
    label: {
      ar: "أمانة المراسلات العامة والتواصل المؤسسي",
      en: "Official Secretariat & General Inquiries",
    },
    description: {
      ar: "الرد خلال 24 إلى 48 ساعة عمل رسمية",
      en: "Inquiries handled within 24–48 business hours",
    },
    displayValue: {
      ar: "whitehandsassociation1@gmail.com",
      en: "whitehandsassociation1@gmail.com",
    },
    href: "mailto:whitehandsassociation1@gmail.com",
  },
  {
    id: "channels-1792244354291",
    kind: "hours",
    label: {
      ar: "أوقات الدوام الرسمي والاستقبال الميداني",
      en: "Official Working & Reception Hours",
    },
    description: {
      ar: "ولاية القضارف — توقيت جمهورية السودان",
      en: "Gedaref State — Sudan Local Time",
    },
    displayValue: {
      ar: "الأحد – الخميس | 8:30 صباحاً – 3:30 عصراً",
      en: "Sunday – Thursday | 8:30 AM – 3:30 PM",
    },
  },
  {
    id: "channels-1792244889962",
    kind: "facebook",
    label: {
      ar: "الصفحة الرسمية على فيسبوك",
      en: "Official Facebook Page",
    },
    description: {
      ar: "التغطية الميدانية والنشرات الدورية وأخبار المشاريع",
      en: "Field coverage, periodic dispatches, and project updates",
    },
    displayValue: {
      ar: "facebook.com/MuzamilALhaj55",
      en: "facebook.com/MuzamilALhaj55",
    },
    href: "https://www.facebook.com/MuzamilALhaj55",
    external: true,
  },
  {
    id: "channels-1792245181025",
    kind: "linkedin",
    label: {
      ar: "شبكة الشراكات والتطوير المؤسسي (لينكدإن)",
      en: "Institutional Partnerships & Governance (LinkedIn)",
    },
    description: {
      ar: "تقارير الشفافية، إعلانات البرامج، وبناء التحالفات الإنسانية",
      en: "Annual reporting, organizational updates, and institutional networking",
    },
    displayValue: {
      ar: "linkedin.com/company/white-hands-charity",
      en: "linkedin.com/company/white-hands-charity",
    },
    href: "https://www.linkedin.com/company/white-hands-charity/",
    external: true,
  },
];

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: "banks-1792245516673",
    bankName: {
      ar: "بنك الخرطوم — تطبيق بنكك",
      en: "Bank of Khartoum (Bankak)",
    },
    channelBadge: {
      ar: "بنكك",
      en: "Bankak",
    },
    accountNumber: "2264709",
    holderName: {
      ar: "جمعية أيادي بيضاء الخيرية",
      en: "White Hands Charity Association",
    },
    accountType: {
      ar: "حساب مؤسسي محلي",
      en: "Institutional Local Account",
    },
    note: {
      ar: "يُرجى إرسال إشعار التحويل عبر واتساب الجمعية لتأكيد استلام التبرع وتوجيهه للمشروع المستهدف.",
      en: "Please share the transaction receipt via our official WhatsApp to confirm and allocate your contribution.",
    },
  },
  {
    id: "banks-1792246008448",
    bankName: {
      ar: "بنك فيصل الإسلامي السوداني — فوري",
      en: "Faisal Islamic Bank (Fawry)",
    },
    channelBadge: {
      ar: "فوري",
      en: "Fawry",
    },
    accountNumber: "51563269",
    holderName: {
      ar: "أحمد عمر حمد علي الأزرق",
      en: "AHMED OMER HMED ALIELAZRAG",
    },
    accountType: {
      ar: "حساب مصرفي محلي",
      en: "Local Bank Account",
    },
    note: {
      ar: "يُرجى إرسال إشعار التحويل عبر واتساب الجمعية لتأكيد استلام التبرع وتوجيهه للمشروع المستهدف.",
      en: "Please share the transaction receipt via our official WhatsApp to confirm and allocate your contribution.",
    },
  },
  {
    id: "banks-1792246190192",
    bankName: {
      ar: "بنك أمدرمان الوطني — أوكاش",
      en: "Omdurman National Bank (O-Cash)",
    },
    channelBadge: {
      ar: "أوكاش",
      en: "O-Cash",
    },
    accountNumber: "867789",
    holderName: {
      ar: "أحمد عمر حمد علي الأزرق",
      en: "AHMED OMER HMED ALIELAZRAG",
    },
    accountType: {
      ar: "حساب مصرفي محلي",
      en: "Local Bank Account",
    },
    note: {
      ar: "يُرجى إرسال إشعار التحويل عبر واتساب الجمعية لتأكيد استلام التبرع وتوجيهه للمشروع المستهدف.",
      en: "Please share the transaction receipt via our official WhatsApp to confirm and allocate your contribution.",
    },
  },
];

export const COOPERATION_TRACKS: GovernanceItem[] = [
  {
    id: "field-partnership",
    index: "01",
    title: {
      ar: "الشراكة التنفيذية الميدانية",
      en: "Field Implementing Partnerships",
    },
    description: {
      ar: "تنفيذ مشاريع الأمن الغذائي والمياه والدعم المجتمعي في ولاية القضارف نيابةً عن المنظمات الشريكة أو بالتعاون المباشر معها.",
      en: "Executing food security, water distribution, and community support projects across Gedaref State on behalf of or alongside partner organizations.",
    },
  },
  {
    id: "seasonal-funding",
    index: "02",
    title: {
      ar: "تمويل المشاريع الموسمية والدائمة",
      en: "Funding Seasonal & Permanent Programs",
    },
    description: {
      ar: "دعم مشروع الحقيبة الرمضانية، وإفطارات الصائمين، وكسوة العيد، أو تبنّي مرحلة تنفيذية كاملة بتقارير مالية وميدانية موثقة.",
      en: "Sponsoring Ramadan Food Baskets, Communal Iftars, Eid Joy distributions, or adopting a full project phase with documented reporting.",
    },
  },
  {
    id: "in-kind-logistics",
    index: "03",
    title: {
      ar: "الدعم العيني واللوجستي للقطاع الخاص",
      en: "Private Sector In-Kind & Logistics Support",
    },
    description: {
      ar: "المساهمة المباشرة بالمواد الغذائية، أو المستلزمات الصحية والتعليمية، أو خدمات الترحيل والتخزين الميداني.",
      en: "Direct contributions of food staples, medical or educational supplies, or warehousing and field transportation services.",
    },
  },
  {
    id: "economic-empowerment-support",
    index: "04",
    title: {
      ar: "دعم برامج التمكين الاقتصادي",
      en: "Economic Empowerment Program Funding",
    },
    description: {
      ar: "تمويل المشاريع الإنتاجية الصغيرة الموجهة للأسر المتعففة والأرامل والنساء المعيلات لتعزيز الاكتفاء الذاتي المستدام.",
      en: "Financing small-scale productive enterprises tailored for vulnerable households, widows, and female breadwinners to foster self-reliance.",
    },
  },
];

export const VOLUNTEER_TRACKS: VolunteerTrack[] = [
  {
    id: "field-relief",
    title: {
      ar: "العمليات الميدانية والإغاثة الطارئة",
      en: "Field Operations & Emergency Relief",
    },
    description: {
      ar: "المشاركة في الحصر الميداني وتنظيم وتوزيع الوجبات والسلال الغذائية ومياه الشرب وحقائب الكرامة في مراكز الإيواء.",
      en: "Supporting field needs assessments and organized distribution of meals, food baskets, water, and Dignity Kits in shelter centers.",
    },
    commitment: {
      ar: "ميداني — ولاية القضارف",
      en: "On-site — Gedaref State",
    },
  },
  {
    id: "health-outreach",
    title: {
      ar: "التوعية الصحية والدعم النفسي",
      en: "Health Awareness & Psychosocial Support",
    },
    description: {
      ar: "المساهمة في حملات أكتوبر الوردي بالقرى الريفية وفعاليات الدعم النفسي والترفيهي للأطفال بالمستشفيات ومعسكرات النزوح.",
      en: "Contributing to rural Pink October health campaigns and psychosocial recreation days for hospitalized and displaced children.",
    },
    commitment: {
      ar: "حملات ميدانية وموسمية",
      en: "Campaign & Seasonal Fieldwork",
    },
  },
  {
    id: "academic-mentoring",
    title: {
      ar: "التعليم والتدريس التطوعي",
      en: "Education & Volunteer Teaching",
    },
    description: {
      ar: "تدريس حصص المراجعة المكثفة والإشراف على الامتحانات التجريبية ضمن برامج دعم طلاب المدارس والشهادة الثانوية.",
      en: "Delivering intensive review classes and proctoring mock exams within school and Secondary Certificate academic support programs.",
    },
    commitment: {
      ar: "دورات أكاديمية محددة",
      en: "Structured Academic Cycles",
    },
  },
  {
    id: "media-coordination",
    title: {
      ar: "التوثيق المؤسسي والشراكات الرقمية",
      en: "Institutional Documentation & Digital Coordination",
    },
    description: {
      ar: "دعم إعداد التقارير والتوثيق المسؤول الملتزم بحماية كرامة المستفيدين، والترجمة والتنسيق مع الشركاء عن بُعد.",
      en: "Supporting safeguarding-compliant documentation, reporting, bilingual translation, and remote partner coordination.",
    },
    commitment: {
      ar: "حضوري أو عن بُعد",
      en: "On-site or Remote",
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-hero-abayou",
    sector: "relief",
    title: {
      ar: "التحضير لفعالية الدعم النفسي واليوم الترفيهي الميداني",
      en: "Preparing a Community Recreation & Psychosocial Support Activity",
    },
    caption: {
      ar: "متطوع من جمعية أيادي بيضاء الخيرية يجهّز موقع الفعالية الترفيهية للأطفال ضمن التزام الجمعية بالتوثيق المسؤول الذي يصون كرامة المستفيدين.",
      en: "A White Hands Charity Association volunteer preparing the children's activity space, documented in line with our beneficiary dignity and safeguarding policy.",
    },
    location: {
      ar: "ولاية القضارف",
      en: "Gedaref State",
    },
    year: "2026",
    src: "/media/hero.jpg",
    width: 800,
    height: 1200,
  },
];
