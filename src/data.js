// Pure domain data and logic for Indian Trademark Registration (IP India / Trade Marks Act, 1999)

export const TRADEMARK_TYPES = [
  {
    id: 'wordmark',
    label: 'Brand Name',
    legalTerm: 'Wordmark',
    tagline: 'Protects the exact words, letters, or numbers of your brand.',
    example: 'e.g., "ChaiCraft", "ZestPay", "KisanFresh"',
    bestFor: 'Most businesses start here—covers your name regardless of font or colour.',
  },
  {
    id: 'logo',
    label: 'Logo / Symbol',
    legalTerm: 'Device Mark',
    tagline: 'Protects your unique graphic icon, emblem, or stylized design.',
    example: 'e.g., A stylized peacock icon or custom monogram',
    bestFor: 'Great when customers recognize your visual icon or packaging symbol.',
  },
  {
    id: 'slogan',
    label: 'Slogan / Tagline',
    legalTerm: 'Wordmark (Tagline)',
    tagline: 'Protects a catchy phrase closely linked to your brand.',
    example: 'e.g., "Har Ghar Swad", "Desh Ki Dhadkan"',
    bestFor: 'Ideal for memorable marketing lines used across ads and packaging.',
  },
  {
    id: 'combination',
    label: 'Name + Logo',
    legalTerm: 'Composite Mark',
    tagline: 'Protects your brand name and logo design together as one lockup.',
    example: 'e.g., Icon + "ChaiCraft" in your signature font & colours',
    bestFor: 'Best when your name and visual design always appear together.',
  },
];

export const APPLICANT_TYPES = [
  { id: 'individual', label: 'Individual / Sole Creator', feeTier: 'reduced', msmeEligible: false, hint: 'Filing in your personal name using PAN & Aadhaar.' },
  { id: 'proprietorship', label: 'Proprietorship Firm', feeTier: 'reduced', msmeEligible: false, hint: 'Single-owner business (e.g., "Ramesh trading as ChaiCraft").' },
  { id: 'partnership', label: 'Partnership Firm', feeTier: 'standard', msmeEligible: true, hint: 'Registered or unregistered partnership with 2+ partners.' },
  { id: 'llp', label: 'LLP (Limited Liability Partnership)', feeTier: 'standard', msmeEligible: true, hint: 'Eligible for 50% govt fee rebate with Udyam MSME / Startup DPIIT.' },
  { id: 'company', label: 'Private Limited / OPC / Company', feeTier: 'standard', msmeEligible: true, hint: 'Eligible for 50% govt fee rebate with Udyam MSME / Startup DPIIT.' },
];

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Delhi', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu & Kashmir', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan',
  'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

export const NICE_CLASSES = [
  {
    code: 3,
    name: 'Cosmetics, Soaps & Skincare',
    plainDesc: 'Creams, shampoos, perfumes, essential oils, herbal cosmetics, soaps, and hair care.',
    keywords: ['cosmetic', 'skincare', 'cream', 'soap', 'shampoo', 'beauty', 'perfume', 'ayurvedic', 'herbal', 'oil', 'serum', 'makeup', 'lotion'],
  },
  {
    code: 5,
    name: 'Medicines, Supplements & Hygiene',
    plainDesc: 'Pharmaceuticals, ayurvedic medicines, vitamins, protein supplements, sanitizers.',
    keywords: ['medicine', 'pharma', 'supplement', 'vitamin', 'ayurvedic', 'health', 'tablet', 'syrup', 'sanitizer', 'protein', 'nutrition'],
  },
  {
    code: 9,
    name: 'Software, Apps & Electronics',
    plainDesc: 'Downloadable mobile apps, computer software, gadgets, chargers, smart devices.',
    keywords: ['app', 'mobile app', 'software', 'saas', 'tech', 'ai', 'gadget', 'electronic', 'hardware', 'platform', 'download', 'digital'],
  },
  {
    code: 25,
    name: 'Clothing, Footwear & Headwear',
    plainDesc: 'Sarees, kurtas, t-shirts, ethnic wear, shoes, sandals, caps, and fashion apparel.',
    keywords: ['cloth', 'apparel', 'fashion', 'shirt', 't-shirt', 'dress', 'saree', 'kurta', 'shoe', 'footwear', 'garment', 'boutique', 'wear', 'textile'],
  },
  {
    code: 29,
    name: 'Dairy, Snacks, Oils & Preserved Food',
    plainDesc: 'Paneer, ghee, milk, dry fruits, pickles, chips, frozen foods, cooking oils.',
    keywords: ['milk', 'dairy', 'ghee', 'paneer', 'pickle', 'chips', 'snack', 'dry fruit', 'nut', 'oil', 'jam', 'meat', 'frozen'],
  },
  {
    code: 30,
    name: 'Tea, Coffee, Spices & Bakery',
    plainDesc: 'Chai, coffee, masala spices, biscuits, cakes, sweets (mithai), flour, rice, honey.',
    keywords: ['tea', 'chai', 'coffee', 'spice', 'masala', 'bakery', 'cake', 'sweet', 'mithai', 'biscuit', 'honey', 'rice', 'flour', 'chocolate', 'food'],
  },
  {
    code: 32,
    name: 'Juices, Water & Soft Drinks',
    plainDesc: 'Packaged drinking water, fruit juices, energy drinks, soda, and non-alcoholic beverages.',
    keywords: ['juice', 'drink', 'beverage', 'water', 'soda', 'lemonade', 'smoothie', 'energy drink'],
  },
  {
    code: 35,
    name: 'Online Store, Retail & Marketing',
    plainDesc: 'E-commerce marketplace, retail shop, wholesale trading, and digital advertising agency.',
    keywords: ['ecommerce', 'e-commerce', 'online store', 'online', 'website', 'shop', 'retail', 'marketplace', 'store', 'd2c', 'marketing', 'agency', 'trading', 'sell'],
  },
  {
    code: 41,
    name: 'Education, Coaching & Content',
    plainDesc: 'Online courses, coaching classes, workshops, YouTube/media production, fitness training.',
    keywords: ['education', 'course', 'coaching', 'school', 'training', 'edtech', 'tutor', 'workshop', 'fitness', 'yoga', 'media', 'podcast'],
  },
  {
    code: 42,
    name: 'SaaS, IT Services & Web Design',
    plainDesc: 'Cloud software (SaaS), web development, IT consulting, UI/UX design, and AI tools.',
    keywords: ['saas', 'cloud', 'it', 'web', 'software service', 'coding', 'developer', 'tech', 'ai', 'consulting', 'design', 'platform'],
  },
  {
    code: 43,
    name: 'Restaurants, Cafes & Cloud Kitchens',
    plainDesc: 'Restaurants, cafes, cloud kitchens, catering services, bakeries serving food, hotels.',
    keywords: ['restaurant', 'cafe', 'cloud kitchen', 'kitchen', 'catering', 'hotel', 'dhaba', 'food delivery', 'dining', 'biryani', 'chai cafe'],
  },
  {
    code: 44,
    name: 'Salons, Clinics & Wellness',
    plainDesc: 'Beauty salons, spas, dental/medical clinics, dermatology, and wellness centres.',
    keywords: ['salon', 'spa', 'clinic', 'doctor', 'dental', 'wellness', 'grooming', 'parlour', 'skin clinic', 'therapy'],
  },
];

export const BUSINESS_PRESETS = [
  {
    label: 'Cloud Kitchen & Packaged Chai',
    text: 'We run a cloud kitchen serving snacks and biryani, and also sell packaged masala chai online.',
  },
  {
    label: 'D2C Skincare & Salon',
    text: 'We manufacture herbal skincare creams and soaps, sell them on our online store, and run a beauty salon.',
  },
  {
    label: 'SaaS & Mobile App',
    text: 'We built a SaaS billing platform and downloadable mobile app for small shopkeepers.',
  },
  {
    label: 'Clothing Boutique',
    text: 'We design ethnic wear, sarees, and kurtas and sell apparel through our retail shop and ecommerce website.',
  },
];

// Illustrative registry dataset for trademark availability search
const DEMO_REGISTRY_MARKS = [
  { mark: 'CHAIKRAFT', classCode: 30, owner: 'Kraft Beverages Pvt Ltd', status: 'Registered', appNo: 'DEMO-4109221', city: 'Mumbai' },
  { mark: 'CHAIWALA EXPRESS', classCode: 43, owner: 'Express Foods LLP', status: 'Registered', appNo: 'DEMO-4891032', city: 'Bengaluru' },
  { mark: 'ZESTPAY INDIA', classCode: 9, owner: 'Zest FinTech Solutions', status: 'Objected', appNo: 'DEMO-5521094', city: 'Gurugram' },
  { mark: 'ZESTY BITES', classCode: 30, owner: 'Rohan Mehta', status: 'Pending', appNo: 'DEMO-5893201', city: 'Ahmedabad' },
  { mark: 'KISANFRESH', classCode: 29, owner: 'AgriRoot Foods Pvt Ltd', status: 'Registered', appNo: 'DEMO-3902184', city: 'Pune' },
  { mark: 'VEDAGLOW', classCode: 3, owner: 'Glow Naturals', status: 'Registered', appNo: 'DEMO-4611902', city: 'Jaipur' },
  { mark: 'URBAN VASHTRA', classCode: 25, owner: 'Vastra Looms', status: 'Abandoned', appNo: 'DEMO-3201189', city: 'Surat' },
  { mark: 'DESICLOUD', classCode: 42, owner: 'CloudCraft Technologies', status: 'Pending', appNo: 'DEMO-6012844', city: 'Hyderabad' },
];

export function recommendClasses(description) {
  const text = (description || '').toLowerCase().trim();
  if (!text) return [];

  const scored = NICE_CLASSES.map((cls) => {
    const matched = cls.keywords.filter((kw) => text.includes(kw));
    return { cls, score: matched.length, matched };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 4).map(({ cls, matched }) => ({
    code: cls.code,
    name: cls.name,
    plainDesc: cls.plainDesc,
    reason: `Matched business terms: ${matched.slice(0, 3).join(', ')}`,
  }));
}

function bigrams(str) {
  const s = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const out = new Set();
  for (let i = 0; i < s.length - 1; i += 1) out.add(s.slice(i, i + 2));
  return out;
}

export function searchIllustrativeMarks(query, selectedClasses = []) {
  const q = (query || '').trim().toUpperCase();
  if (!q) return { risk: 'unknown', summary: 'Enter a brand name to run an illustrative search.', results: [] };

  const qNorm = q.replace(/[^A-Z0-9]/g, '');
  const qBigrams = bigrams(qNorm);

  const matches = DEMO_REGISTRY_MARKS.map((entry) => {
    const mNorm = entry.mark.replace(/[^A-Z0-9]/g, '');
    let matchType = null;
    if (mNorm === qNorm) {
      matchType = 'Exact Match';
    } else if (mNorm.includes(qNorm) || qNorm.includes(mNorm)) {
      matchType = 'Similar Name';
    } else if (qBigrams.size > 0) {
      const mBigrams = bigrams(mNorm);
      let overlap = 0;
      for (const b of qBigrams) if (mBigrams.has(b)) overlap += 1;
      const similarity = overlap / Math.max(qBigrams.size, mBigrams.size);
      if (similarity >= 0.35) matchType = 'Phonetic / Lookalike';
    }
    return matchType ? { ...entry, matchType } : null;
  }).filter(Boolean);

  // Add one dynamic contextual similar mark if none matched so user always sees realistic illustrative output
  if (matches.length === 0 && qNorm.length >= 3) {
    const prefix = q.split(/\s+/)[0];
    matches.push({
      mark: `${prefix} PRO`,
      classCode: selectedClasses[0] || 35,
      owner: 'Illustrative Third-Party Applicant',
      status: 'Abandoned',
      appNo: 'DEMO-3771042',
      city: 'Delhi',
      matchType: 'Prefix Similarity (Demo)',
    });
  }

  const activeConflicts = matches.filter((m) => m.status !== 'Abandoned');
  const exactActive = activeConflicts.some((m) => m.matchType === 'Exact Match');
  let risk = 'low';
  let summary = 'Low conflict risk in illustrative search. No active identical mark found.';
  if (exactActive) {
    risk = 'high';
    summary = 'High conflict risk: an identical active mark appears in the illustrative registry.';
  } else if (activeConflicts.length > 0) {
    risk = 'moderate';
    summary = 'Moderate similarity: a phonetically or visually similar active mark exists.';
  }

  return { risk, summary, results: matches };
}

export const TOKEN_CHECK_FEE = 499;

export function calculateFees({ applicantType, hasMsmeOrStartup, classCount, includeServiceFee = true, tokenPaid = false }) {
  const count = Math.max(1, Number(classCount) || 1);
  const meta = APPLICANT_TYPES.find((a) => a.id === applicantType) || APPLICANT_TYPES[0];
  const isReduced = meta.feeTier === 'reduced' || (meta.msmeEligible && Boolean(hasMsmeOrStartup));

  const govtPerClass = isReduced ? 4500 : 9000;
  const govtTotal = govtPerClass * count;
  const serviceFee = includeServiceFee ? 1999 : 0;
  const gst = Math.round(serviceFee * 0.18);
  const grandTotal = govtTotal + serviceFee + gst;
  const tokenAdjusted = tokenPaid ? TOKEN_CHECK_FEE : 0;
  const netPayable = Math.max(0, grandTotal - tokenAdjusted);

  return {
    isReduced,
    tierLabel: isReduced
      ? 'Individual / Proprietorship / MSME / Startup (50% Govt Concession)'
      : 'Standard Entity (Company / LLP / Partnership without MSME)',
    govtPerClass,
    classCount: count,
    govtTotal,
    serviceFee,
    gst,
    grandTotal,
    tokenAdjusted,
    netPayable,
  };
}

export const LIFECYCLE_STAGES = [
  {
    id: 'submitted',
    title: 'Application Submitted',
    shortDesc: 'Form TM-A & fees prepared and filed.',
    timeline: 'Day 1',
    plainExplanation: 'Your trademark details, documents, and government fee have been packaged into Form TM-A and submitted to the Trade Marks Registry.',
    nextActionDefault: 'Application number is generated immediately after online filing.',
  },
  {
    id: 'number_generated',
    title: 'Application Number Generated',
    shortDesc: 'Official receipt & TM-A number issued.',
    timeline: 'Day 1',
    plainExplanation: 'You can now start using the ™ symbol next to your brand name! This number proves the exact date and time you claimed priority.',
    nextActionDefault: 'Registry checks that basic forms and signatures are complete.',
  },
  {
    id: 'formalities',
    title: 'Formalities Check',
    shortDesc: 'Registry verifies documents & class info.',
    timeline: '1–3 weeks',
    plainExplanation: 'An IP India officer checks whether your applicant name, address, class selection, and uploaded attachments follow filing rules.',
    nextActionDefault: 'Once marked "Formalities Chk Pass", your file enters the Examiner queue.',
  },
  {
    id: 'examination',
    title: 'Examination',
    shortDesc: 'Examiner reviews uniqueness under law.',
    timeline: '1–3 months',
    plainExplanation: 'A Trademark Examiner checks two things: is your brand descriptive (like calling a milk brand "Fresh Milk") and is it too close to an existing brand?',
    nextActionDefault: 'The Examiner either accepts your mark directly or issues an Examination Report.',
  },
  {
    id: 'objection',
    title: 'Examination Report / Objection',
    shortDesc: 'Reply to Examiner questions (if raised).',
    timeline: '30 days to reply',
    plainExplanation: 'An "Objection" is very common in India and NOT a rejection! It simply means the Examiner wants a written explanation or proof of prior use within 30 days.',
    nextActionDefault: 'Upload supporting usage proof or review and submit the legal reply.',
  },
  {
    id: 'hearing',
    title: 'Show Cause Hearing',
    shortDesc: 'Brief virtual meeting if doubts remain.',
    timeline: 'Scheduled by IP India',
    plainExplanation: 'If the Examiner still needs clarification after reading your written reply, they schedule a short online hearing where your representative explains why your brand is unique.',
    nextActionDefault: 'Attend or let your assigned trademark attorney represent your mark.',
  },
  {
    id: 'published',
    title: 'Accepted & Advertised in Journal',
    shortDesc: 'Published in official weekly TM Journal.',
    timeline: '2–6 weeks post-acceptance',
    plainExplanation: 'Great news! IP India is satisfied and has published your trademark in the public Trademark Journal so other businesses can see it.',
    nextActionDefault: 'Wait out the mandatory 4-month public notice period.',
  },
  {
    id: 'opposition_period',
    title: '4-Month Opposition Period',
    shortDesc: 'Statutory window for public objections.',
    timeline: '4 months fixed',
    plainExplanation: 'Indian law gives any third party 4 months from journal publication to object if they believe your brand copies theirs. Most marks pass this silently.',
    nextActionDefault: 'No action needed from you unless a third party files an opposition.',
  },
  {
    id: 'opposition_handling',
    title: 'Opposition Handling',
    shortDesc: 'Counter-statement & evidence (if opposed).',
    timeline: '2 months to respond',
    plainExplanation: 'Only applies if another business files a formal opposition (Form TM-O). You respond with a Counter-Statement within 2 months to defend your brand.',
    nextActionDefault: 'Review the notice and authorize filing your Counter-Statement.',
  },
  {
    id: 'registered',
    title: 'Registration Certificate Issued',
    shortDesc: 'Official ® protection granted for 10 years.',
    timeline: '2–4 weeks after window',
    plainExplanation: 'Congratulations! Your trademark is officially registered for 10 years (renewable forever). You can now legally replace ™ with ®!',
    nextActionDefault: 'Download and store your Registration Certificate safely.',
  },
];

export const SAMPLE_SCENARIOS = [
  {
    id: 'under_examination',
    label: 'Under Examination',
    badge: 'In Progress',
    badgeTone: 'info',
    summary: 'Everything is on track. IP India Examiner is currently reviewing your brand.',
    currentStageIndex: 3,
    completedStages: ['submitted', 'number_generated', 'formalities'],
    skippedStages: [],
    statusLabel: 'Marked for Exam',
    expectedAction: 'No action needed right now. Typical examination takes 1–3 months.',
    actionRequired: null,
    notifications: [
      { id: 'n1', title: 'Formalities Check Passed', time: '12 days ago', tone: 'success', body: 'IP India accepted your Form TM-A details and moved your file to Examination.' },
      { id: 'n2', title: 'Assigned to Examiner Queue', time: '5 days ago', tone: 'info', body: 'Your application is queued for uniqueness review under Sections 9 & 11.' },
    ],
    notices: [],
  },
  {
    id: 'objection_received',
    label: 'Examination Objection',
    badge: 'Action Required',
    badgeTone: 'warning',
    summary: 'Examiner raised a Section 11 similarity query. Reply needed within 30 days.',
    currentStageIndex: 4,
    completedStages: ['submitted', 'number_generated', 'formalities', 'examination'],
    skippedStages: [],
    statusLabel: 'Objected (Exam Report Issued)',
    expectedAction: 'Upload invoices/social proof showing brand use, then submit the Examination Reply before the deadline.',
    deadline: '22 days remaining (Illustrative)',
    actionRequired: { type: 'objection_reply', uploadLabel: 'Upload Additional Usage Proof (Optional)', submitLabel: 'Approve & Submit Response' },
    notifications: [
      { id: 'n1', title: 'Action Required: Examination Report Received', time: '2 days ago', tone: 'warning', body: 'Examiner cited a similar mark under Section 11(1). A reply is due in 30 days.' },
    ],
    notices: [
      {
        id: 'doc-exam',
        name: 'Examination Report (Section 9/11 Query) — Demo',
        date: '2 days ago',
        kind: 'Govt Notice',
        previewTitle: 'IP India Examination Report (Illustrative Sample)',
        previewBody: 'Objection raised under Section 11(1) of the Trade Marks Act, 1999 citing phonetic similarity with an earlier mark in the same class. Applicant is invited to submit a written response within 30 days.',
      },
    ],
  },
  {
    id: 'response_submitted',
    label: 'Response Submitted',
    badge: 'Under Review',
    badgeTone: 'info',
    summary: 'Your written reply to the Examination Report has been filed with IP India.',
    currentStageIndex: 4,
    completedStages: ['submitted', 'number_generated', 'formalities', 'examination'],
    skippedStages: [],
    statusLabel: 'Reply to Exam Report Filed',
    expectedAction: 'Waiting for Examiner to review your reply and either accept or schedule a hearing.',
    actionRequired: null,
    notifications: [
      { id: 'n1', title: 'Examination Reply Submitted', time: 'Just now', tone: 'success', body: 'Your written response and supporting proofs were filed on the IP India portal (Demo).' },
    ],
    notices: [
      {
        id: 'doc-reply',
        name: 'Submitted Examination Reply (MIS-R) — Demo',
        date: 'Today',
        kind: 'Filing Proof',
        previewTitle: 'Reply to Examination Report (Illustrative Sample)',
        previewBody: 'Detailed legal submission distinguishing your brand phonetically, visually, and conceptually from the cited mark, enclosing supporting evidence.',
      },
    ],
  },
  {
    id: 'hearing_scheduled',
    label: 'Hearing Scheduled',
    badge: 'Upcoming Date',
    badgeTone: 'warning',
    summary: 'Examiner scheduled a short virtual Show Cause Hearing to clarify your reply.',
    currentStageIndex: 5,
    completedStages: ['submitted', 'number_generated', 'formalities', 'examination', 'objection'],
    skippedStages: [],
    statusLabel: 'Ready for Show Cause Hearing',
    expectedAction: 'Confirm attorney representation for the virtual hearing date.',
    deadline: 'Hearing on 18th next month, 11:30 AM IST (Illustrative)',
    actionRequired: { type: 'confirm_hearing', submitLabel: 'Confirm Attorney Attendance' },
    notifications: [
      { id: 'n1', title: 'Show Cause Hearing Notice Issued', time: '1 day ago', tone: 'warning', body: 'Virtual hearing allotted via IP India video conferencing. Attorney prep ready.' },
    ],
    notices: [
      {
        id: 'doc-hearing',
        name: 'Show Cause Hearing Notice — Demo',
        date: '1 day ago',
        kind: 'Govt Notice',
        previewTitle: 'Notice of Show Cause Hearing (Illustrative)',
        previewBody: 'Hearing scheduled before the Hearing Officer via video conference. Applicant or authorized agent must appear to present submissions.',
      },
    ],
  },
  {
    id: 'accepted_published',
    label: 'Accepted & Published',
    badge: '4-Month Wait',
    badgeTone: 'success',
    summary: 'Accepted by IP India and published in Journal #2184! Counting down 4 months.',
    currentStageIndex: 7,
    completedStages: ['submitted', 'number_generated', 'formalities', 'examination', 'published'],
    skippedStages: ['objection', 'hearing'],
    statusLabel: 'Advertised bef acc (Journal #2184)',
    expectedAction: 'No action needed. Waiting for the 4-month public opposition window to close.',
    deadline: '87 days left in 4-month window (Illustrative)',
    actionRequired: null,
    notifications: [
      { id: 'n1', title: 'Published in Trade Marks Journal #2184', time: '33 days ago', tone: 'success', body: 'Your mark cleared examination and is now in the 4-month opposition window.' },
    ],
    notices: [
      {
        id: 'doc-journal',
        name: 'Trade Marks Journal Extract #2184 — Demo',
        date: '33 days ago',
        kind: 'Govt Notice',
        previewTitle: 'Trademark Journal Publication Extract (Illustrative)',
        previewBody: 'Advertised before acceptance / Accepted & Advertised in Journal No. 2184. Open for statutory opposition for 4 months from publication date.',
      },
    ],
  },
  {
    id: 'opposition_received',
    label: 'Opposition Received',
    badge: 'Action Required',
    badgeTone: 'danger',
    summary: 'A third party filed Form TM-O objecting to registration during the journal window.',
    currentStageIndex: 8,
    completedStages: ['submitted', 'number_generated', 'formalities', 'examination', 'published', 'opposition_period'],
    skippedStages: ['objection', 'hearing'],
    statusLabel: 'Opposed (Form TM-O Received)',
    expectedAction: 'Review the opposition notice and authorize filing your Counter-Statement (Form TM-O) within 2 months.',
    deadline: '46 days remaining to file Counter-Statement (Illustrative)',
    actionRequired: { type: 'opposition_reply', uploadLabel: 'Attach Additional Brand Evidence (Optional)', submitLabel: 'Authorize Counter-Statement' },
    notifications: [
      { id: 'n1', title: 'Urgent: Third-Party Opposition Filed', time: '14 days ago', tone: 'danger', body: 'Mehta Consumer Products LLP filed an opposition notice. Missing the 2-month reply deadline causes abandonment.' },
    ],
    notices: [
      {
        id: 'doc-opp',
        name: 'Notice of Opposition (Form TM-O) — Demo',
        date: '14 days ago',
        kind: 'Govt Notice',
        previewTitle: 'Third-Party Notice of Opposition (Illustrative)',
        previewBody: 'Opponent claims prior adoption in overlapping goods. Counter-Statement must be filed within 2 months from receipt of notice.',
      },
    ],
  },
  {
    id: 'registered',
    label: 'Registration Granted',
    badge: 'Registered ®',
    badgeTone: 'success',
    summary: 'Your trademark is officially registered! Download your Registration Certificate.',
    currentStageIndex: 9,
    completedStages: ['submitted', 'number_generated', 'formalities', 'examination', 'published', 'opposition_period', 'registered'],
    skippedStages: ['objection', 'hearing', 'opposition_handling'],
    statusLabel: 'Registered (Certificate Issued)',
    expectedAction: 'You can now use the ® symbol! Renewal is due after 10 years.',
    actionRequired: null,
    notifications: [
      { id: 'n1', title: 'Congratulations! Trademark Registered ®', time: 'Today', tone: 'success', body: 'Your official Registration Certificate is ready in your Document Repository.' },
    ],
    notices: [
      {
        id: 'doc-cert',
        name: 'Trademark Registration Certificate — Demo',
        date: 'Today',
        kind: 'Certificate',
        previewTitle: 'Certificate of Registration of Trademark (Illustrative)',
        previewBody: 'Registered under Section 23(2) of the Trade Marks Act, 1999. Valid for 10 years from filing date.',
      },
    ],
  },
];
