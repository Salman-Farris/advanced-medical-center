import heroConsultationImg from '../assets/images/hero-consultation.jpg';
import clinicExteriorImg from '../assets/images/clinic-exterior.jpg';
import clinicInteriorImg from '../assets/images/clinic-interior.jpg';
import pediatricCareImg from '../assets/images/pediatric-care.jpg';
import doctorPortrait1Img from '../assets/images/doctor-portrait-1.jpg';

export const CLINIC_IMAGES = {
  clinicExterior: clinicExteriorImg,
  heroConsultation: heroConsultationImg,
  clinicInterior: clinicInteriorImg,
  pediatricCare: pediatricCareImg,
  doctorPortrait1: doctorPortrait1Img,
};

export const CLINIC_INFO = {
  name: 'Advanced Medical Center',
  shortName: 'AMC Tamale',
  locationShort: 'Tamale Sanzirigu, Ghana',
  addressLine1: 'Sanzirigu Community, Tamale',
  addressLine2: 'Northern Region, Ghana',
  digitalAddressPlaceholder: '[Placeholder GhanaPost GPS: NT-0000-0000]',
  landmarkPlaceholder: '[Placeholder Landmark: Insert verified street / junction in Sanzirigu]',
  emergencyPhonePlaceholder: '[Placeholder 24/7 Emergency: +233 (0) 37 000 0000]',
  mainPhonePlaceholder: '[Placeholder Reception: +233 (0) 37 000 0001]',
  whatsappNumberRaw: '233000000000',
  whatsappDisplayPlaceholder: '[Placeholder WhatsApp: +233 00 000 0000]',
  emailPlaceholder: '[Placeholder Email: info@advancedmedicalcenter-tamale.example]',
  registrationPlaceholder: '[Placeholder: Insert verified HeFRA / Ministry of Health registration no.]',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Sanzirigu,Tamale,Northern%20Region,Ghana&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Sanzirigu+Tamale+Northern+Region+Ghana',
};

export const OPENING_HOURS = [
  {
    day: 'Monday – Friday',
    hours: '[Placeholder: 7:30 AM – 8:00 PM]',
    note: 'Outpatient Clinics, Lab & Pharmacy',
  },
  {
    day: 'Saturday',
    hours: '[Placeholder: 8:00 AM – 6:00 PM]',
    note: 'General Consultations & Diagnostics',
  },
  {
    day: 'Sunday & Public Holidays',
    hours: '[Placeholder: 9:00 AM – 4:00 PM]',
    note: 'Urgent Outpatient & Pharmacy',
  },
  {
    day: 'Emergency Care Unit',
    hours: '24 Hours / 7 Days [Confirm Hours]',
    note: 'Immediate triage & stabilization',
    highlight: true,
  },
];

export const DEPARTMENTS = [
  {
    id: 'general-medicine',
    name: 'General Medicine',
    shortDesc:
      'Comprehensive primary care, chronic disease management, and preventive health screenings for adults and families.',
    fullDesc:
      'Our General Medicine department serves as the primary clinical gateway for patients in Sanzirigu and across Tamale. Physicians evaluate acute illnesses, manage hypertension, diabetes, and infectious conditions, and coordinate specialist referrals.',
    iconName: 'Stethoscope',
    accent: 'emerald',
    schedulePlaceholder: '[Placeholder Hours: Mon–Sat, 8:00 AM – 5:00 PM]',
    highlights: [
      'Adult outpatient medical consultations',
      'Hypertension, diabetes & chronic care monitoring',
      'Preventive health checkups & travel advisories',
      'Coordinated referrals to diagnostics and pharmacy',
    ],
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    shortDesc:
      'Gentle, age-appropriate clinical care for newborns, infants, children, and adolescents in a child-friendly setting.',
    fullDesc:
      'Dedicated to the health and healthy development of children from birth through adolescence. We provide acute pediatric consultations, growth monitoring, immunization guidance, and supportive nutrition counseling for parents.',
    iconName: 'Baby',
    accent: 'green',
    image: pediatricCareImg,
    imageAlt:
      'Ghanaian female pediatrician gently examining a smiling young child seated with their mother in a bright examination room',
    schedulePlaceholder: '[Placeholder Hours: Mon–Sat, 8:00 AM – 4:30 PM]',
    highlights: [
      'Newborn & infant wellness evaluations',
      'Childhood fever, respiratory & infection care',
      'Growth monitoring & developmental checks',
      'Parent education & immunization support',
    ],
  },
  {
    id: 'maternity',
    name: 'Maternity',
    shortDesc:
      'Supportive antenatal, delivery preparation, and postnatal care focused on safe motherhood and healthy newborns.',
    fullDesc:
      'Our Maternity unit prioritizes dignity, clinical safety, and continuous support for expectant mothers and their families throughout pregnancy, childbirth readiness, and postpartum recovery.',
    iconName: 'HeartHandshake',
    accent: 'emerald',
    schedulePlaceholder: '[Placeholder Hours: Daily Antenatal & 24/7 Urgent Obstetric Triage]',
    highlights: [
      'Focused antenatal clinic visits & monitoring',
      'Maternal risk screening & lab coordination',
      'Safe delivery preparation & skilled care',
      'Postnatal maternal & newborn follow-up',
    ],
  },
  {
    id: 'laboratory',
    name: 'Laboratory',
    shortDesc:
      'Reliable on-site diagnostic testing with rapid turnaround times to support accurate clinical decision-making.',
    fullDesc:
      'Equipped to deliver timely hematology, clinical chemistry, malaria and infectious disease screening, and urinalysis so your clinician can begin targeted treatment without unnecessary delays.',
    iconName: 'Microscope',
    accent: 'green',
    schedulePlaceholder: '[Placeholder Hours: Mon–Sun, 7:30 AM – 7:00 PM]',
    highlights: [
      'Full blood count & hematology panels',
      'Malaria, typhoid & infectious disease screening',
      'Blood glucose, lipid & organ function testing',
      'Antenatal & pre-consultation diagnostic profiles',
    ],
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    shortDesc:
      'Quality-assured prescription dispensing, medication counseling, and patient safety checks right inside the clinic.',
    fullDesc:
      'Our licensed pharmacy team works directly alongside our doctors to verify prescriptions, screen for drug interactions, and explain clear dosing schedules for every patient before they head home.',
    iconName: 'Pill',
    accent: 'emerald',
    schedulePlaceholder: '[Placeholder Hours: Mon–Sun, 7:30 AM – 8:00 PM]',
    highlights: [
      'Verified prescription & essential medicines dispensing',
      'One-on-one dosage & side-effect counseling',
      'Pediatric & maternal medication guidance',
      'Chronic medication refill coordination',
    ],
  },
  {
    id: 'emergency-care',
    name: 'Emergency Care',
    shortDesc:
      'Prompt clinical triage, acute stabilization, and urgent medical attention when every minute matters.',
    fullDesc:
      'Designed to respond swiftly to acute medical emergencies, trauma stabilization, severe febrile illness, breathing difficulties, and urgent obstetric or pediatric presentations.',
    iconName: 'Ambulance',
    accent: 'green',
    schedulePlaceholder: '[Placeholder Coverage: 24/7 Urgent Triage — Confirm Availability]',
    highlights: [
      'Rapid triage upon arrival',
      'IV fluid resuscitation & oxygen therapy support',
      'Acute wound care & stabilization',
      'Direct coordination with Tamale referral hospitals when required',
    ],
  },
];

export const SERVICES = [
  {
    id: 'medical-consultations',
    title: 'Medical Consultations',
    department: 'General Medicine',
    iconName: 'Stethoscope',
    summary:
      'Thorough one-on-one evaluations with attentive physicians for acute concerns, chronic conditions, and preventive care.',
    details: [
      'Comprehensive medical history review & physical examination',
      'Individualized treatment plans and clear follow-up scheduling',
      'Management of hypertension, diabetes, respiratory & infectious illnesses',
    ],
    preparation: 'Please bring any previous clinic cards, test results, or current medications.',
  },
  {
    id: 'laboratory-investigations',
    title: 'Laboratory Investigations',
    department: 'Laboratory',
    iconName: 'FlaskConical',
    summary:
      'Accurate, quality-controlled diagnostic testing performed on-site for faster diagnosis and peace of mind.',
    details: [
      'Hematology, blood sugar, kidney & liver function testing',
      'Rapid malaria, urinalysis, stool & microbiology screening',
      'Electronic reporting coordinated directly with your attending clinician',
    ],
    preparation: 'Some metabolic panels require 8–12 hours of fasting; confirm when booking.',
  },
  {
    id: 'maternal-healthcare',
    title: 'Maternal Healthcare',
    department: 'Maternity',
    iconName: 'HeartPulse',
    summary:
      'Respectful antenatal monitoring, maternal wellness education, and postnatal support for healthy mothers and babies.',
    details: [
      'Scheduled antenatal checkups, blood pressure & fetal growth tracking',
      'Routine pregnancy screening and nutritional supplementation guidance',
      'Postpartum recovery assessment and breastfeeding support',
    ],
    preparation: 'Bring your maternal health record book on every scheduled visit.',
  },
  {
    id: 'child-healthcare',
    title: 'Child Healthcare',
    department: 'Pediatrics',
    iconName: 'Baby',
    summary:
      'Compassionate pediatric consultations, growth assessment, and childhood illness care tailored to young patients.',
    details: [
      'Evaluation of childhood fevers, coughs, ear infections & digestive illness',
      'Developmental milestone checks & nutritional counseling',
      'Gentle care environment designed to reassure both child and parent',
    ],
    preparation: 'Bring your child’s Road-to-Health / immunization record card.',
  },
  {
    id: 'pharmacy-services',
    title: 'Pharmacy Services',
    department: 'Pharmacy',
    iconName: 'Pill',
    summary:
      'Safe, reliable access to quality-verified medications accompanied by clear pharmacist counseling.',
    details: [
      'Accurate dispensing matched directly to clinic prescriptions',
      'Clear written and verbal instructions on dosage and timing',
      'Cold-chain & proper storage standards for temperature-sensitive medicines',
    ],
    preparation: 'Inform the pharmacist of any known drug allergies or pregnancy.',
  },
  {
    id: 'emergency-services',
    title: 'Emergency Services',
    department: 'Emergency Care',
    iconName: 'Siren',
    summary:
      'Immediate triage, acute stabilization, and urgent interventions for sudden illnesses and injuries.',
    details: [
      'Priority assessment for severe pain, high fever, dehydration & breathing distress',
      'Minor trauma care, suturing, and acute stabilization protocols',
      'Structured transfer coordination for tertiary-level cases if needed',
    ],
    preparation: 'For life-threatening emergencies, proceed directly to the clinic or call our emergency desk.',
  },
];

export const DOCTORS = [
  {
    id: 'doc-placeholder-1',
    name: 'Dr. [Placeholder Name 1]',
    roleTitle: 'Lead Physician — General Medicine (Placeholder)',
    department: 'General Medicine',
    speciality: 'General & Family Medicine',
    qualification: '[Placeholder Qualification: e.g., MBChB, MGCS — Verify Credentials]',
    experiencePlaceholder: '[Placeholder Experience: Insert verified years of practice]',
    availabilityPlaceholder: '[Placeholder Schedule: Mon – Fri, 8:00 AM – 4:00 PM]',
    languages: ['English', 'Dagbani [Verify]'],
    bio: 'Placeholder clinician bio: Dedicated to patient-centered primary care, chronic disease prevention, and clear health communication for families in Sanzirigu and Tamale.',
    photo: doctorPortrait1Img,
    photoAlt: 'Illustrative placeholder portrait of a Ghanaian male senior physician in a white lab coat with stethoscope',
    isSamplePhoto: true,
    initials: 'GM',
  },
  {
    id: 'doc-placeholder-2',
    name: 'Dr. [Placeholder Name 2]',
    roleTitle: 'Pediatric Clinician (Placeholder)',
    department: 'Pediatrics',
    speciality: 'Pediatrics & Child Health',
    qualification: '[Placeholder Qualification: e.g., MBChB, FWACP (Paed) — Verify Credentials]',
    experiencePlaceholder: '[Placeholder Experience: Insert verified years of practice]',
    availabilityPlaceholder: '[Placeholder Schedule: Mon – Sat, 8:30 AM – 3:30 PM]',
    languages: ['English', 'Dagbani [Verify]'],
    bio: 'Placeholder clinician bio: Focused on newborn wellness, acute pediatric care, childhood nutrition, and empathetic guidance for parents and caregivers.',
    photo: null,
    isSamplePhoto: false,
    initials: 'PD',
  },
  {
    id: 'doc-placeholder-3',
    name: 'Dr. [Placeholder Name 3]',
    roleTitle: 'Maternal Health Specialist (Placeholder)',
    department: 'Maternity',
    speciality: 'Obstetrics, Gynaecology & Maternity Care',
    qualification: '[Placeholder Qualification: e.g., MBChB, Specialist Cert. — Verify Credentials]',
    experiencePlaceholder: '[Placeholder Experience: Insert verified years of practice]',
    availabilityPlaceholder: '[Placeholder Schedule: Tue – Sat, 8:00 AM – 4:00 PM]',
    languages: ['English', 'Twi / Dagbani [Verify]'],
    bio: 'Placeholder clinician bio: Committed to respectful antenatal care, safe motherhood practices, and comprehensive postpartum support.',
    photo: null,
    isSamplePhoto: false,
    initials: 'MT',
  },
  {
    id: 'doc-placeholder-4',
    name: 'Dr. / Lead [Placeholder Name 4]',
    roleTitle: 'Emergency & Acute Care Officer (Placeholder)',
    department: 'Emergency Care',
    speciality: 'Emergency Medicine & Acute Stabilization',
    qualification: '[Placeholder Qualification: e.g., MBChB, BLS/ACLS — Verify Credentials]',
    experiencePlaceholder: '[Placeholder Experience: Insert verified years of practice]',
    availabilityPlaceholder: '[Placeholder Schedule: Rotating Emergency Shifts]',
    languages: ['English', 'Dagbani [Verify]'],
    bio: 'Placeholder clinician bio: Oversees rapid triage, acute medical stabilization, and urgent care coordination across emergency admissions.',
    photo: null,
    isSamplePhoto: false,
    initials: 'EM',
  },
  {
    id: 'doc-placeholder-5',
    name: '[Placeholder Name 5]',
    roleTitle: 'Head of Medical Laboratory (Placeholder)',
    department: 'Laboratory',
    speciality: 'Clinical Diagnostics & Medical Laboratory Science',
    qualification: '[Placeholder Qualification: e.g., BSc MLS / AHPC Reg. — Verify Credentials]',
    experiencePlaceholder: '[Placeholder Experience: Insert verified years of practice]',
    availabilityPlaceholder: '[Placeholder Schedule: Mon – Sat, 7:30 AM – 5:00 PM]',
    languages: ['English', 'Dagbani [Verify]'],
    bio: 'Placeholder clinician bio: Ensures rigorous diagnostic quality assurance, accurate hematology and microbiology workflows, and timely lab reporting.',
    photo: null,
    isSamplePhoto: false,
    initials: 'LB',
  },
  {
    id: 'doc-placeholder-6',
    name: 'Pharm. [Placeholder Name 6]',
    roleTitle: 'Superintendent Pharmacist (Placeholder)',
    department: 'Pharmacy',
    speciality: 'Clinical Pharmacy & Medication Safety',
    qualification: '[Placeholder Qualification: e.g., PharmD / MPSGH — Verify Credentials]',
    experiencePlaceholder: '[Placeholder Experience: Insert verified years of practice]',
    availabilityPlaceholder: '[Placeholder Schedule: Mon – Sat, 8:00 AM – 6:00 PM]',
    languages: ['English', 'Dagbani [Verify]'],
    bio: 'Placeholder clinician bio: Leads rational medicine dispensing, prescription safety verification, and patient counseling on safe medication adherence.',
    photo: null,
    isSamplePhoto: false,
    initials: 'PH',
  },
];

export const CORE_VALUES = [
  {
    title: 'Compassionate Dignity',
    description:
      'Every patient and family member in Tamale Sanzirigu is welcomed with warmth, active listening, and cultural respect.',
    iconName: 'Heart',
  },
  {
    title: 'Clinical Integrity',
    description:
      'Evidence-based medical decisions, transparent communication, and honest guidance in every consultation and diagnostic step.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Diagnostic Precision',
    description:
      'Integrated on-site laboratory and pharmacy workflows that reduce guesswork and accelerate safe recovery.',
    iconName: 'Microscope',
  },
  {
    title: 'Community Accessibility',
    description:
      'Dependable primary, maternal, child, and urgent care situated close to home in Sanzirigu, Tamale.',
    iconName: 'Users',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Integrated Care Under One Roof',
    description:
      'Consult with a clinician, complete laboratory tests, and collect verified prescriptions in one coordinated visit.',
  },
  {
    title: 'Dedicated Maternal & Child Focus',
    description:
      'Purpose-built pediatric and maternity pathways designed for safety, comfort, and family reassurance.',
  },
  {
    title: 'Timely Emergency Triage',
    description:
      'Structured urgent care protocols to assess, stabilize, and support patients without avoidable waiting.',
  },
  {
    title: 'Clean, Modern Clinical Environment',
    description:
      'Calm, hygienic consultation suites and diagnostic spaces engineered to high healthcare standards.',
  },
];
