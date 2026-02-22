import { useState } from 'react';
import { Plus, X, Check, Minus } from 'lucide-react';
import { motion } from 'motion/react';

const availableCountries = [
  { id: 'albania', name: 'Albania', flag: '🇦🇱' },
  { id: 'andorra', name: 'Andorra', flag: '🇦🇩' },
  { id: 'argentina', name: 'Argentina', flag: '🇦🇷' },
  { id: 'armenia', name: 'Armenia', flag: '🇦🇲' },
  { id: 'australia', name: 'Australia', flag: '🇦🇺' },
  { id: 'austria', name: 'Austria', flag: '🇦🇹' },
  { id: 'azerbaijan', name: 'Azerbaijan', flag: '🇦🇿' },
  { id: 'bahamas', name: 'Bahamas', flag: '🇧🇸' },
  { id: 'bahrain', name: 'Bahrain', flag: '🇧🇭' },
  { id: 'barbados', name: 'Barbados', flag: '🇧🇧' },
  { id: 'belarus', name: 'Belarus', flag: '🇧🇾' },
  { id: 'belgium', name: 'Belgium', flag: '🇧🇪' },
  { id: 'belize', name: 'Belize', flag: '🇧🇿' },
  { id: 'bhutan', name: 'Bhutan', flag: '🇧🇹' },
  { id: 'bolivia', name: 'Bolivia', flag: '🇧🇴' },
  { id: 'bosnia-and-herzegovina', name: 'Bosnia and Herzegovina', flag: '🇧🇦' },
  { id: 'botswana', name: 'Botswana', flag: '🇧🇼' },
  { id: 'brazil', name: 'Brazil', flag: '🇧🇷' },
  { id: 'brunei', name: 'Brunei', flag: '🇧🇳' },
  { id: 'bulgaria', name: 'Bulgaria', flag: '🇧🇬' },
  { id: 'canada', name: 'Canada', flag: '🇨🇦' },
  { id: 'chile', name: 'Chile', flag: '🇨🇱' },
  { id: 'china', name: 'China', flag: '🇨🇳' },
  { id: 'colombia', name: 'Colombia', flag: '🇨🇴' },
  { id: 'croatia', name: 'Croatia', flag: '🇭🇷' },
  { id: 'cyprus', name: 'Cyprus', flag: '🇨🇾' },
  { id: 'czechia', name: 'Czechia', flag: '🇨🇿' },
  { id: 'denmark', name: 'Denmark', flag: '🇩🇰' },
  { id: 'djibouti', name: 'Djibouti', flag: '🇩🇯' },
  { id: 'dominica', name: 'Dominica', flag: '🇩🇲' },
  { id: 'dominican-republic', name: 'Dominican Republic', flag: '🇩🇴' },
  { id: 'ecuador', name: 'Ecuador', flag: '🇪🇨' },
  { id: 'egypt', name: 'Egypt', flag: '🇪🇬' },
  { id: 'el-salvador', name: 'El Salvador', flag: '🇸🇻' },
  { id: 'equatorial-guinea', name: 'Equatorial Guinea', flag: '🇬🇶' },
  { id: 'eritrea', name: 'Eritrea', flag: '🇪🇷' },
  { id: 'estonia', name: 'Estonia', flag: '🇪🇪' },
  { id: 'eswatini', name: 'Eswatini', flag: '🇸🇿' },
  { id: 'ethiopia', name: 'Ethiopia', flag: '🇪🇹' },
  { id: 'fiji', name: 'Fiji', flag: '🇫🇯' },
  { id: 'finland', name: 'Finland', flag: '🇫🇮' },
  { id: 'france', name: 'France', flag: '🇫🇷' },
  { id: 'gabon', name: 'Gabon', flag: '🇬🇦' },
  { id: 'gambia', name: 'Gambia', flag: '🇬🇲' },
  { id: 'georgia', name: 'Georgia', flag: '🇬🇪' },
  { id: 'germany', name: 'Germany', flag: '🇩🇪' },
  { id: 'ghana', name: 'Ghana', flag: '🇬🇭' },
  { id: 'greece', name: 'Greece', flag: '🇬🇷' },
  { id: 'grenada', name: 'Grenada', flag: '🇬🇩' },
  { id: 'guinea', name: 'Guinea', flag: '🇬🇳' },
  { id: 'guinea-bissau', name: 'Guinea-Bissau', flag: '🇬🇼' },
  { id: 'guyana', name: 'Guyana', flag: '🇬🇾' },
  { id: 'haiti', name: 'Haiti', flag: '🇭🇹' },
  { id: 'honduras', name: 'Honduras', flag: '🇭🇳' },
  { id: 'hungary', name: 'Hungary', flag: '🇭🇺' },
  { id: 'iceland', name: 'Iceland', flag: '🇮🇸' },
  { id: 'india', name: 'India', flag: '🇮🇳' },
  { id: 'indonesia', name: 'Indonesia', flag: '🇮🇩' },
  { id: 'ireland', name: 'Ireland', flag: '🇮🇪' },
  { id: 'iraq', name: 'Iraq', flag: '🇮🇶' },
  { id: 'israel', name: 'Israel', flag: '🇮🇱' },
  { id: 'italy', name: 'Italy', flag: '🇮🇹' },
  { id: 'jamaica', name: 'Jamaica', flag: '🇯🇲' },
  { id: 'japan', name: 'Japan', flag: '🇯🇵' },
  { id: 'jordan', name: 'Jordan', flag: '🇯🇴' },
  { id: 'kazakhstan', name: 'Kazakhstan', flag: '🇰🇿' },
  { id: 'kenya', name: 'Kenya', flag: '🇰🇪' },
  { id: 'kuwait', name: 'Kuwait', flag: '🇰🇼' },
  { id: 'kyrgyzstan', name: 'Kyrgyzstan', flag: '🇰🇬' },
  { id: 'laos', name: 'Laos', flag: '🇱🇦' },
  { id: 'latvia', name: 'Latvia', flag: '🇱🇻' },
  { id: 'lebanon', name: 'Lebanon', flag: '🇱🇧' },
  { id: 'lesotho', name: 'Lesotho', flag: '🇱🇸' },
  { id: 'liberia', name: 'Liberia', flag: '🇱🇷' },
  { id: 'libya', name: 'Libya', flag: '🇱🇾' },
  { id: 'lithuania', name: 'Lithuania', flag: '🇱🇹' },
  { id: 'luxembourg', name: 'Luxembourg', flag: '🇱🇺' },
  { id: 'madagascar', name: 'Madagascar', flag: '🇲🇬' },
  { id: 'maldives', name: 'Maldives', flag: '🇲🇻' },
  { id: 'mali', name: 'Mali', flag: '🇲🇱' },
  { id: 'malta', name: 'Malta', flag: '🇲🇹' },
  { id: 'mexico', name: 'Mexico', flag: '🇲🇽' },
  { id: 'micronesia', name: 'Micronesia', flag: '🇫🇲' },
  { id: 'mongolia', name: 'Mongolia', flag: '🇲🇳' },
  { id: 'namibia', name: 'Namibia', flag: '🇳🇦' },
  { id: 'nepal', name: 'Nepal', flag: '🇳🇵' },
  { id: 'netherlands', name: 'Netherlands', flag: '🇳🇱' },
  { id: 'new-zealand', name: 'New Zealand', flag: '🇳🇿' },
  { id: 'nicaragua', name: 'Nicaragua', flag: '🇳🇮' },
  { id: 'niger', name: 'Niger', flag: '🇳🇪' },
  { id: 'north-korea', name: 'North Korea', flag: '🇰🇵' },
  { id: 'norway', name: 'Norway', flag: '🇳🇴' },
  { id: 'oman', name: 'Oman', flag: '🇴🇲' },
  { id: 'panama', name: 'Panama', flag: '🇵🇦' },
  { id: 'papua-new-guinea', name: 'Papua New Guinea', flag: '🇵🇬' },
  { id: 'paraguay', name: 'Paraguay', flag: '🇵🇾' },
  { id: 'peru', name: 'Peru', flag: '🇵🇪' },
  { id: 'philippines', name: 'Philippines', flag: '🇵🇭' },
  { id: 'poland', name: 'Poland', flag: '🇵🇱' },
  { id: 'portugal', name: 'Portugal', flag: '🇵🇹' },
  { id: 'qatar', name: 'Qatar', flag: '🇶🇦' },
  { id: 'romania', name: 'Romania', flag: '🇷🇴' },
  { id: 'rwanda', name: 'Rwanda', flag: '🇷🇼' },
  { id: 'saudi-arabia', name: 'Saudi Arabia', flag: '🇸🇦' },
  { id: 'senegal', name: 'Senegal', flag: '🇸🇳' },
  { id: 'seychelles', name: 'Seychelles', flag: '🇸🇨' },
  { id: 'sierra-leone', name: 'Sierra Leone', flag: '🇸🇱' },
  { id: 'singapore', name: 'Singapore', flag: '🇸🇬' },
  { id: 'slovakia', name: 'Slovakia', flag: '🇸🇰' },
  { id: 'slovenia', name: 'Slovenia', flag: '🇸🇮' },
  { id: 'somalia', name: 'Somalia', flag: '🇸🇴' },
  { id: 'south-africa', name: 'South Africa', flag: '🇿🇦' },
  { id: 'south-korea', name: 'South Korea', flag: '🇰🇷' },
  { id: 'spain', name: 'Spain', flag: '🇪🇸' },
  { id: 'sudan', name: 'Sudan', flag: '🇸🇩' },
  { id: 'suriname', name: 'Suriname', flag: '🇸🇷' },
  { id: 'sweden', name: 'Sweden', flag: '🇸🇪' },
  { id: 'switzerland', name: 'Switzerland', flag: '🇨🇭' },
  { id: 'syria', name: 'Syria', flag: '🇸🇾' },
  { id: 'tajikistan', name: 'Tajikistan', flag: '🇹🇯' },
  { id: 'tanzania', name: 'Tanzania', flag: '🇹🇿' },
  { id: 'thailand', name: 'Thailand', flag: '🇹🇭' },
  { id: 'timor-leste', name: 'Timor-Leste', flag: '🇹🇱' },
  { id: 'togo', name: 'Togo', flag: '🇹🇬' },
  { id: 'tunisia', name: 'Tunisia', flag: '🇹🇳' },
  { id: 'turkey', name: 'Turkey', flag: '🇹🇷' },
  { id: 'turkmenistan', name: 'Turkmenistan', flag: '🇹🇲' },
  { id: 'uae', name: 'UAE', flag: '🇦🇪' },
  { id: 'uganda', name: 'Uganda', flag: '🇺🇬' },
  { id: 'ukraine', name: 'Ukraine', flag: '🇺🇦' },
  { id: 'united-kingdom', name: 'United Kingdom', flag: '🇬🇧' },
  { id: 'united-states', name: 'United States', flag: '🇺🇸' },
  { id: 'uruguay', name: 'Uruguay', flag: '🇺🇾' },
  { id: 'uzbekistan', name: 'Uzbekistan', flag: '🇺🇿' },
  { id: 'vietnam', name: 'Vietnam', flag: '🇻🇳' },
  { id: 'yemen', name: 'Yemen', flag: '🇾🇪' },
  { id: 'zambia', name: 'Zambia', flag: '🇿🇲' },
  { id: 'zimbabwe', name: 'Zimbabwe', flag: '🇿🇼' }
];

const countryData: Record<string, any> = {
  Singapore: {
    visaFree: 192,
    dualCitizenship: false, // Singapore generally restricts dual citizenship
    residencyRequired: 'Standard permanent residence law',
    languageTest: 'English/Malay/Mandarin/Tamil (not specifically for citizenship)',
    ancestryPath: 'No',
    healthcare: 'Excellent'
  },

Japan: {
    visaFree: 188,
    dualCitizenship: false, // Japan does not generally allow dual citizenship
    residencyRequired: '5 years standard naturalization',
    languageTest: 'Japanese language requirement for naturalization',
    healthcare: 'Excellent'
  },

SouthKorea: {
    visaFree: 188,
    dualCitizenship: true, // Some dual citizenship allowed under conditions
    residencyRequired: '5 years standard naturalization',
    languageTest: 'Korean requirement for naturalization',
    healthcare: 'Excellent'
  },

Denmark: {
    visaFree: 186,
    dualCitizenship: true,
    residencyRequired: '9 years standard naturalization',
    languageTest: 'Danish language requirement',
    ancestryPath: 'Some descent pathways exist',
    healthcare: 'Excellent'
  },

Luxembourg: {
    visaFree: 186,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'Luxembourgish language requirement',
    ancestryPath: 'Possible descent routes',
    healthcare: 'Excellent'
  },


Sweden: {
    visaFree: 186,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'Swedish language requirements evolving',
    healthcare: 'Excellent'
  },

Switzerland: {
    visaFree: 186,
    dualCitizenship: true,
    residencyRequired: '10 years standard naturalization',
    languageTest: 'National language requirement by canton',
    healthcare: 'Excellent'
  },

Austria: {
    visaFree: 185,
    dualCitizenship: 'Restricted', // Generally restricted
    residencyRequired: '10 years standard naturalization',
    languageTest: 'German B1 (approx)',
    ancestryPath: 'Specific descent cases possible',
    healthcare: 'Excellent'
  },

Belgium: {
    visaFree: 185,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'Dutch/French/German requirement',
    healthcare: 'Excellent'
  },

Finland: {
    visaFree: 185,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'Finnish/Swedish requirement',
    healthcare: 'Excellent'
  },

France: {
    visaFree: 185,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'French language requirement',
    healthcare: 'Excellent'
  },

Germany: {
    visaFree: 185,
    dualCitizenship: true, // Recent reform eases dual citizenship restrictions for many applicants :contentReference[oaicite:1]{index=1}
    residencyRequired: '5 years standard naturalization',
    languageTest: 'German B1 typically',
    healthcare: 'Excellent'
  },


Ireland: {
    visaFree: 185,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'None formal',
    ancestryPath: 'Yes (grandparent route)',
    healthcare: 'Good'
  },

Italy: {
    visaFree: 185,
    dualCitizenship: true,
    residencyRequired: '10 years standard naturalization',
    languageTest: 'Italian B1',
    ancestryPath: 'Yes (jure sanguinis)',
    healthcare: 'Excellent'
  },

Netherlands: {
    visaFree: 185,
    dualCitizenship: 'Limited', // Limited
    residencyRequired: '5 years standard naturalization',
    languageTest: 'Dutch requirement',
    healthcare: 'Excellent'
  },

Norway: {
    visaFree: 185,
    dualCitizenship: true,
    residencyRequired: '7 years standard naturalization',
    languageTest: 'Norwegian requirement',
    healthcare: 'Excellent'
  },



Slovakia: {
    visaFree: 184,
    dualCitizenship: 'Restricted', // Restricted
    residencyRequired: '8 years standard naturalization',
    languageTest: 'Slovak requirement',
    healthcare: 'Good'
  },

Slovenia: {
    visaFree: 184,
    dualCitizenship: true,
    residencyRequired: '10 years standard naturalization',
    languageTest: 'Slovene requirement',
    healthcare: 'Good to Excellent'
  },


Croatia: {
    visaFree: 183,
    dualCitizenship: true,
    residencyRequired: '8 years standard naturalization',
    languageTest: 'Croatian requirement',
    healthcare: 'Good to Excellent'
  },

Czechia: {
    visaFree: 183,
    dualCitizenship: 'Restricted', // Restricted
    residencyRequired: '5 years standard naturalization',
    languageTest: 'Czech requirement',
    healthcare: 'Good'
  },

Estonia: {
    visaFree: 183,
    dualCitizenship: 'Restricted', // Restricted
    residencyRequired: '8 years standard naturalization',
    languageTest: 'Estonian requirement',
    healthcare: 'Good'
  },

NewZealand: {
    visaFree: 183,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'English requirement',
    healthcare: 'Excellent'
  },

Poland: {
    visaFree: 183,
    dualCitizenship: true,
    residencyRequired: '3 years with integration',
    languageTest: 'Polish requirement',
    healthcare: 'Good'
  },

Australia: {
    visaFree: 182,
    dualCitizenship: true,
    residencyRequired: '4 years standard naturalization',
    languageTest: 'English requirement',
    healthcare: 'Excellent'
  },

Latvia: {
    visaFree: 182,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'Latvian requirement',
    healthcare: 'Good'
  },

Liechtenstein: {
    visaFree: 182,
    dualCitizenship: true,
    residencyRequired: '30 years standard naturalization (very strict)',
    healthcare: 'Excellent'
  },

UnitedKingdom: {
    visaFree: 182,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'English requirement (Life in the UK test)',
    healthcare: 'Excellent'
  },


Iceland: {
    visaFree: 181,
    dualCitizenship: true,
    residencyRequired: '7 years standard naturalization',
    languageTest: 'Icelandic requirement',
    healthcare: 'Excellent'
  },

Lithuania: {
    visaFree: 181,
    dualCitizenship: true,
    residencyRequired: '10 years standard naturalization',
    languageTest: 'Lithuanian requirement',
    healthcare: 'Good to Excellent'
  },


UnitedStates: {
    visaFree: 179,
    dualCitizenship: true,
    residencyRequired: '5 years standard naturalization',
    languageTest: 'English/Civics requirement',
    healthcare: 'Good to Excellent'
  },
  Malta: {
    visaFree: 183,
    dualCitizenship: true,
    investmentMin: '€600k–€750k contribution + property',
    processingTime: '12–36 months',
    taxRate: 'Remittance basis available',
    residencyRequired: '1–3 years',
    languageTest: 'Basic English or Maltese',
    ancestryPath: 'Limited',
    healthcare: 'Excellent'
  },

Greece: {
    visaFree: 185,
    dualCitizenship: true,
    investmentMin: '€250k–€800k real estate',
    processingTime: '2–7 years to citizenship',
    taxRate: 'Moderate; non-dom regime available',
    residencyRequired: '7 years for citizenship',
    languageTest: 'Greek exam required',
    ancestryPath: 'Yes',
    healthcare: 'Good to Excellent'
  },

Cyprus: {
    visaFree: 179,
    dualCitizenship: true,
    investmentMin: 'Residency via €300k property',
    processingTime: '6–12 months (PR)',
    taxRate: 'Favorable non-dom regime',
    residencyRequired: '7 years for citizenship',
    languageTest: 'Greek (citizenship stage)',
    ancestryPath: 'Yes',
    healthcare: 'Good'
  },

Hungary: {
    visaFree: 184,
    dualCitizenship: true,
    investmentMin: '€250k+ guest investor program',
    processingTime: '6–12 months (residency)',
    taxRate: 'Flat 15% income tax',
    residencyRequired: '8 years for citizenship',
    languageTest: 'Hungarian required',
    ancestryPath: 'Yes',
    healthcare: 'Good'
  },

Portugal: {
    visaFree: 184,
    dualCitizenship: true,
    investmentMin: '€250k+ (fund route)',
    processingTime: '12–24 months (residency)',
    taxRate: 'Standard progressive (NHR closed)',
    residencyRequired: '5 years',
    languageTest: 'A2 Portuguese',
    ancestryPath: 'Yes',
    healthcare: 'Excellent'
  },

Spain: {
    visaFree: 186,
    dualCitizenship: 'Limited', // Limited
    investmentMin: 'Golden Visa ended 2024',
    processingTime: '10 years standard citizenship',
    taxRate: 'High progressive',
    residencyRequired: '10 years',
    languageTest: 'A2 Spanish + CCSE',
    ancestryPath: 'Yes (historic law routes)',
    healthcare: 'Excellent'
  },

UnitedArabEmirates: {
    visaFree: 184,
    dualCitizenship: false,
    investmentMin: 'AED 2M property (Golden Visa)',
    processingTime: '3–6 months',
    taxRate: '0% personal income tax',
    residencyRequired: 'Residency renewable; citizenship rare',
    languageTest: 'N/A',
    ancestryPath: 'No',
    healthcare: 'Excellent'
  },

Türkiye: {
    visaFree: 110,
    dualCitizenship: true,
    investmentMin: '$400k real estate',
    processingTime: '6–9 months',
    taxRate: 'Moderate progressive',
    residencyRequired: 'Immediate via CBI',
    languageTest: 'None for CBI',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

StKittsAndNevis: {
    visaFree: 157,
    dualCitizenship: true,
    investmentMin: '$250k donation',
    processingTime: '3–6 months',
    taxRate: 'No personal income tax',
    residencyRequired: 'None',
    languageTest: 'None',
    ancestryPath: 'No',
    healthcare: 'Limited'
  },

AntiguaAndBarbuda: {
    visaFree: 152,
    dualCitizenship: true,
    investmentMin: '$230k donation',
    processingTime: '3–6 months',
    taxRate: 'Low/territorial',
    residencyRequired: '5 days over 5 years',
    languageTest: 'None',
    ancestryPath: 'No',
    healthcare: 'Limited'
  },



StLucia: {
    visaFree: 146,
    dualCitizenship: true,
    investmentMin: '$240k donation',
    processingTime: '3–6 months',
    taxRate: 'Territorial',
    residencyRequired: 'None',
    languageTest: 'None',
    ancestryPath: 'No',
    healthcare: 'Limited'
  },

Vanuatu: {
    visaFree: 94,
    dualCitizenship: true,
    investmentMin: '$130k donation',
    processingTime: '1–3 months',
    taxRate: 'No income tax',
    residencyRequired: 'None',
    languageTest: 'None',
    ancestryPath: 'No',
    healthcare: 'Limited'
  },

Mauritius: {
    visaFree: 150,
    dualCitizenship: true,
    investmentMin: '$375k property',
    processingTime: '6–12 months',
    taxRate: '15% flat tax',
    residencyRequired: '7 years for citizenship',
    languageTest: 'English/French commonly used',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },


Uruguay: {
    visaFree: 153,
    dualCitizenship: true,
    investmentMin: 'No formal CBI',
    processingTime: '3–5 years residency',
    taxRate: 'Territorial with exemptions',
    residencyRequired: '3–5 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },



Malaysia: {
    visaFree: 180,
    dualCitizenship: false,
    investmentMin: 'MM2H program (financial thresholds apply)',
    processingTime: '6–12 months',
    taxRate: 'Territorial system',
    residencyRequired: 'Long-term visa only',
    languageTest: 'Malay for citizenship',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Thailand: {
    visaFree: 82,
    dualCitizenship: 'Limited cases', // Limited cases
    investmentMin: 'Elite Visa program',
    processingTime: '3–6 months',
    taxRate: 'Moderate progressive',
    residencyRequired: 'Long-term visa only',
    languageTest: 'Thai for citizenship',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },
  Albania: {
    visaFree: 124,
    dualCitizenship: true,
    investmentMin: 'N/A',
    processingTime: '5 years residency',
    taxRate: 'Flat 15%',
    residencyRequired: '5 years',
    languageTest: 'Albanian required',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Andorra: {
    visaFree: 171,
    dualCitizenship: false,
    investmentMin: '€600k residency program',
    processingTime: '10–20 years for citizenship',
    taxRate: 'Low (10% max)',
    residencyRequired: '20 years standard',
    languageTest: 'Catalan required',
    ancestryPath: 'No',
    healthcare: 'Excellent'
  },

Argentina: {
    visaFree: 170,
    dualCitizenship: true,
    investmentMin: 'Investor visa available',
    processingTime: '2 years residency',
    taxRate: 'Progressive',
    residencyRequired: '2 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Armenia: {
    visaFree: 73,
    dualCitizenship: true,
    investmentMin: 'Investor residency route',
    processingTime: '3 years',
    taxRate: 'Flat 20%',
    residencyRequired: '3 years',
    languageTest: 'Armenian required',
    ancestryPath: 'Yes (ethnic Armenians)',
    healthcare: 'Limited'
  },

Azerbaijan: {
    visaFree: 72,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Flat 14–25%',
    residencyRequired: '5 years',
    languageTest: 'Azerbaijani required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Bahamas: {
    visaFree: 157,
    dualCitizenship: true,
    investmentMin: '$750k residency route',
    processingTime: '10 years for citizenship',
    taxRate: 'No income tax',
    residencyRequired: '10 years',
    languageTest: 'English informal',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Bahrain: {
    visaFree: 87,
    dualCitizenship: false,
    investmentMin: 'Residency via property',
    processingTime: '25 years standard',
    taxRate: 'No personal income tax',
    residencyRequired: '25 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Barbados: {
    visaFree: 161,
    dualCitizenship: true,
    investmentMin: 'Special Entry Permit program',
    processingTime: '5 years',
    taxRate: 'Moderate progressive',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Belarus: {
    visaFree: 79,
    dualCitizenship: false,
    investmentMin: 'N/A',
    processingTime: '7 years',
    taxRate: 'Flat 13%',
    residencyRequired: '7 years',
    languageTest: 'Belarusian/Russian',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Belize: {
    visaFree: 102,
    dualCitizenship: true,
    investmentMin: 'Qualified Retired Persons program',
    processingTime: '5 years',
    taxRate: 'Territorial',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Bhutan: {
    visaFree: 52,
    dualCitizenship: false,
    investmentMin: 'N/A',
    processingTime: '20 years',
    taxRate: 'Moderate',
    residencyRequired: '20 years',
    languageTest: 'Dzongkha required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Bolivia: {
    visaFree: 81,
    dualCitizenship: true,
    investmentMin: 'Investor visa available',
    processingTime: '3 years',
    taxRate: 'Moderate',
    residencyRequired: '3 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

BosniaAndHerzegovina: {
    visaFree: 123,
    dualCitizenship: true,
    investmentMin: 'N/A',
    processingTime: '8 years',
    taxRate: 'Flat 10%',
    residencyRequired: '8 years',
    languageTest: 'Bosnian/Croatian/Serbian',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Botswana: {
    visaFree: 86,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '10 years',
    taxRate: 'Moderate',
    residencyRequired: '10 years',
    languageTest: 'English/Setswana',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Brazil: {
    visaFree: 170,
    dualCitizenship: true,
    investmentMin: 'Investor visa program',
    processingTime: '4 years',
    taxRate: 'Progressive',
    residencyRequired: '4 years',
    languageTest: 'Portuguese required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Brunei: {
    visaFree: 167,
    dualCitizenship: false,
    investmentMin: 'N/A',
    processingTime: '15 years',
    taxRate: 'No personal income tax',
    residencyRequired: '15 years',
    languageTest: 'Malay required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Bulgaria: {
    visaFree: 179,
    dualCitizenship: true,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Flat 10%',
    residencyRequired: '5 years',
    languageTest: 'Bulgarian required',
    ancestryPath: 'Yes (ethnic descent)',
    healthcare: 'Good'
  },
  Cambodia: {
    visaFree: 55,
    dualCitizenship: true,
    investmentMin: 'Citizenship via substantial investment (case-by-case)',
    processingTime: 'Varies',
    taxRate: 'Progressive up to 20%',
    residencyRequired: '7 years standard',
    languageTest: 'Khmer required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Cameroon: {
    visaFree: 49,
    dualCitizenship: false,
    investmentMin: 'N/A',
    processingTime: '10 years',
    taxRate: 'Progressive',
    residencyRequired: '10 years',
    languageTest: 'French/English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Canada: {
    visaFree: 181,
    dualCitizenship: true,
    investmentMin: 'Provincial investor programs',
    processingTime: '3 years physical presence',
    taxRate: 'Progressive',
    residencyRequired: '3 years',
    languageTest: 'English/French CLB 4',
    ancestryPath: 'Limited (1st gen cap)',
    healthcare: 'Excellent'
  },

Chile: {
    visaFree: 174,
    dualCitizenship: true,
    investmentMin: 'Investor residency available',
    processingTime: '5 years',
    taxRate: 'Progressive',
    residencyRequired: '5 years',
    languageTest: 'Spanish',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

China: {
    visaFree: 85,
    dualCitizenship: false,
    investmentMin: 'Permanent residence via high investment',
    processingTime: '5–10 years',
    taxRate: 'Progressive up to 45%',
    residencyRequired: '5+ years',
    languageTest: 'Chinese required',
    ancestryPath: 'No',
    healthcare: 'Good (urban)'
  },

Colombia: {
    visaFree: 136,
    dualCitizenship: true,
    investmentMin: 'Migrant investor visa',
    processingTime: '5 years',
    taxRate: 'Progressive',
    residencyRequired: '5 years',
    languageTest: 'Spanish',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

CostaRica: {
    visaFree: 150,
    dualCitizenship: true,
    investmentMin: '$150k investor visa',
    processingTime: '7 years',
    taxRate: 'Territorial',
    residencyRequired: '7 years',
    languageTest: 'Spanish',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Cuba: {
    visaFree: 62,
    dualCitizenship: 'Limited',
    investmentMin: 'N/A',
    processingTime: '5 years',
    taxRate: 'State controlled',
    residencyRequired: '5 years',
    languageTest: 'Spanish',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },




Guatemala: {
    visaFree: 136,
    dualCitizenship: true,
    investmentMin: 'N/A',
    processingTime: '5 years',
    taxRate: 'Territorial',
    residencyRequired: '5 years',
    languageTest: 'Spanish',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

HongKong: {
    visaFree: 170,
    dualCitizenship: 'Not allowed', // PRC nationality law applies
    investmentMin: 'Capital Investment Entrant Scheme',
    processingTime: '7 years for PR',
    taxRate: 'Low progressive',
    residencyRequired: '7 years',
    languageTest: 'Chinese/English',
    ancestryPath: 'No',
    healthcare: 'Excellent'
  },

India: {
    visaFree: 60,
    dualCitizenship: 'Not allowed', // OCI scheme instead
    investmentMin: 'N/A',
    processingTime: '12 years',
    taxRate: 'Progressive',
    residencyRequired: '12 years',
    languageTest: 'Hindi/English',
    ancestryPath: 'OCI for diaspora',
    healthcare: 'Mixed'
  },

Indonesia: {
    visaFree: 76,
    dualCitizenship: false,
    investmentMin: 'Second Home visa',
    processingTime: '5 years',
    taxRate: 'Progressive',
    residencyRequired: '5 years',
    languageTest: 'Indonesian',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },
  Djibouti: {
    visaFree: 48,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '10 years',
    taxRate: 'Territorial',
    residencyRequired: '10 years',
    languageTest: 'French/Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Dominica: {
    visaFree: 143,
    dualCitizenship: true,
    investmentMin: '$100k donation (CBI)',
    processingTime: '3–6 months',
    taxRate: 'Territorial',
    residencyRequired: 'None for CBI',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

DominicanRepublic: {
    visaFree: 74,
    dualCitizenship: true,
    investmentMin: '$200k investor route',
    processingTime: '2 years',
    taxRate: 'Territorial',
    residencyRequired: '2 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Ecuador: {
    visaFree: 93,
    dualCitizenship: true,
    investmentMin: '$45k–$100k investor visa',
    processingTime: '3 years',
    taxRate: 'Territorial',
    residencyRequired: '3 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Egypt: {
    visaFree: 54,
    dualCitizenship: true,
    investmentMin: '$250k donation (CBI)',
    processingTime: '6–12 months',
    taxRate: 'Progressive',
    residencyRequired: 'None for CBI',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

ElSalvador: {
    visaFree: 91,
    dualCitizenship: true,
    investmentMin: 'Investor visa available',
    processingTime: '5 years',
    taxRate: 'Territorial',
    residencyRequired: '5 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

EquatorialGuinea: {
    visaFree: 57,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '10 years',
    taxRate: 'Moderate',
    residencyRequired: '10 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Eritrea: {
    visaFree: 42,
    dualCitizenship: 'Limited',
    processingTime: 'Indefinite/rare naturalization',
    taxRate: 'State-controlled economy',
    residencyRequired: 'Undefined',
    languageTest: 'Tigrinya/Arabic',
    ancestryPath: 'Yes (descent)',
    healthcare: 'Limited'
  },

Eswatini: {
    visaFree: 79,
    dualCitizenship: false,
    investmentMin: 'Residency route available',
    processingTime: '10 years',
    taxRate: 'Moderate',
    residencyRequired: '10 years',
    languageTest: 'English/Swati',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Ethiopia: {
    visaFree: 45,
    dualCitizenship: false,
    investmentMin: 'Investment residency',
    processingTime: '4 years',
    taxRate: 'Progressive',
    residencyRequired: '4 years',
    languageTest: 'Amharic required',
    ancestryPath: 'Yes (Ethiopian origin ID)',
    healthcare: 'Limited'
  },

Fiji: {
    visaFree: 89,
    dualCitizenship: true,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Gabon: {
    visaFree: 60,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '10 years',
    taxRate: 'Moderate',
    residencyRequired: '10 years',
    languageTest: 'French required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Gambia: {
    visaFree: 70,
    dualCitizenship: true,
    investmentMin: 'N/A',
    processingTime: '7 years',
    taxRate: 'Moderate',
    residencyRequired: '7 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Georgia: {
    visaFree: 122,
    dualCitizenship: 'Limited',
    investmentMin: '$100k+ fast-track option',
    processingTime: '5 years standard',
    taxRate: 'Flat 20% / low small-business regime',
    residencyRequired: '5 years',
    languageTest: 'Georgian required',
    ancestryPath: 'Yes (ethnic Georgians)',
    healthcare: 'Good'
  },

Ghana: {
    visaFree: 67,
    dualCitizenship: true,
    investmentMin: 'Residency by investment',
    processingTime: '5 years',
    taxRate: 'Progressive',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Yes (Right of Abode for diaspora)',
    healthcare: 'Limited'
  },

Grenada: {
    visaFree: 148,
    dualCitizenship: true,
    investmentMin: '$150k donation (CBI)',
    processingTime: '3–6 months',
    taxRate: 'Territorial',
    residencyRequired: 'None for CBI',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },
  Guinea: {
    visaFree: 62,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '7 years',
    taxRate: 'Moderate',
    residencyRequired: '7 years',
    languageTest: 'French required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

GuineaBissau: {
    visaFree: 58,
    dualCitizenship: true,
    investmentMin: 'Residency route available',
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'Portuguese required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Guyana: {
    visaFree: 90,
    dualCitizenship: true,
    investmentMin: 'Investor residency available',
    processingTime: '5 years',
    taxRate: 'Territorial',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Haiti: {
    visaFree: 52,
    dualCitizenship: true,
    investmentMin: 'N/A',
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'French/Creole required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Honduras: {
    visaFree: 86,
    dualCitizenship: true,
    investmentMin: '$50k–$100k investor route',
    processingTime: '3 years',
    taxRate: 'Territorial',
    residencyRequired: '3 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Iraq: {
    visaFree: 30,
    dualCitizenship: true,
    investmentMin: 'Residency route limited',
    processingTime: '10 years',
    taxRate: 'Moderate',
    residencyRequired: '10 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Jamaica: {
    visaFree: 94,
    dualCitizenship: true,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Jordan: {
    visaFree: 53,
    dualCitizenship: false,
    investmentMin: '$750k investment option',
    processingTime: '3–6 months (investment)',
    taxRate: 'Progressive',
    residencyRequired: 'None for investment route',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Kazakhstan: {
    visaFree: 79,
    dualCitizenship: false,
    investmentMin: 'Residency by investment',
    processingTime: '5 years',
    taxRate: 'Flat 10%',
    residencyRequired: '5 years',
    languageTest: 'Kazakh or Russian required',
    ancestryPath: 'Yes (ethnic Kazakhs)',
    healthcare: 'Limited to Good'
  },

Kenya: {
    visaFree: 77,
    dualCitizenship: true,
    investmentMin: 'Residency via investment',
    processingTime: '7 years',
    taxRate: 'Progressive',
    residencyRequired: '7 years',
    languageTest: 'English/Swahili',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Kuwait: {
    visaFree: 96,
    dualCitizenship: false,
    processingTime: '20+ years',
    taxRate: 'No personal income tax',
    residencyRequired: '20+ years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Kyrgyzstan: {
    visaFree: 63,
    dualCitizenship: 'Limited',
    investmentMin: 'Residency route available',
    processingTime: '5 years',
    taxRate: 'Flat 10%',
    residencyRequired: '5 years',
    languageTest: 'Kyrgyz or Russian required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Laos: {
    visaFree: 51,
    dualCitizenship: false,
    investmentMin: 'Residency by investment',
    processingTime: '10 years',
    taxRate: 'Progressive',
    residencyRequired: '10 years',
    languageTest: 'Lao required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Lebanon: {
    visaFree: 40,
    dualCitizenship: true,
    investmentMin: 'Residency route available',
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Yes (Lebanese descent)',
    healthcare: 'Limited to Good'
  },

Lesotho: {
    visaFree: 79,
    dualCitizenship: false,
    investmentMin: 'Residency available',
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'English/Sesotho',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },
  Liberia: {
    visaFree: 52,
    dualCitizenship: true,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Libya: {
    visaFree: 40,
    dualCitizenship: false,
    processingTime: '10+ years',
    taxRate: 'State-controlled economy',
    residencyRequired: '10+ years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Madagascar: {
    visaFree: 52,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'Malagasy/French',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Maldives: {
    visaFree: 93,
    dualCitizenship: false,
    processingTime: '12 years',
    taxRate: 'No personal income tax',
    residencyRequired: '12 years',
    languageTest: 'Dhivehi required',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Mali: {
    visaFree: 60,
    dualCitizenship: true,
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'French required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Mauritania: {
    visaFree: 57,
    dualCitizenship: false,
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Micronesia: {
    visaFree: 123,
    dualCitizenship: false,
    processingTime: '5 years',
    taxRate: 'Territorial',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Mongolia: {
    visaFree: 66,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Flat 10%',
    residencyRequired: '5 years',
    languageTest: 'Mongolian required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Namibia: {
    visaFree: 79,
    dualCitizenship: 'Limited',
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Progressive',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Nepal: {
    visaFree: 40,
    dualCitizenship: false,
    processingTime: '15 years',
    taxRate: 'Progressive',
    residencyRequired: '15 years',
    languageTest: 'Nepali required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Nicaragua: {
    visaFree: 85,
    dualCitizenship: true,
    investmentMin: '$30k–$50k investor route',
    processingTime: '2 years',
    taxRate: 'Territorial',
    residencyRequired: '2 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Niger: {
    visaFree: 60,
    dualCitizenship: false,
    processingTime: '10 years',
    taxRate: 'Moderate',
    residencyRequired: '10 years',
    languageTest: 'French required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

NorthKorea: {
    visaFree: 39,
    dualCitizenship: false,
    processingTime: 'Extremely restricted',
    taxRate: 'State-controlled',
    residencyRequired: 'Highly restricted',
    languageTest: 'Korean',
    ancestryPath: 'Limited',
    healthcare: 'State-controlled'
  },

Oman: {
    visaFree: 89,
    dualCitizenship: false,
    investmentMin: '$650k investor option',
    processingTime: '20 years standard',
    taxRate: 'No personal income tax',
    residencyRequired: '20 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Panama: {
    visaFree: 147,
    dualCitizenship: 'Limited',
    investmentMin: '$200k Friendly Nations route',
    processingTime: '5 years',
    taxRate: 'Territorial',
    residencyRequired: '5 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

PapuaNewGuinea: {
    visaFree: 86,
    dualCitizenship: 'Limited',
    processingTime: '8 years',
    taxRate: 'Moderate',
    residencyRequired: '8 years',
    languageTest: 'English/Tok Pisin',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Paraguay: {
    visaFree: 144,
    dualCitizenship: true,
    investmentMin: 'Residency deposit route',
    processingTime: '3 years',
    taxRate: 'Territorial',
    residencyRequired: '3 years',
    languageTest: 'Spanish required',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Qatar: {
    visaFree: 106,
    dualCitizenship: false,
    investmentMin: '$1m residency option',
    processingTime: '25 years standard',
    taxRate: 'No personal income tax',
    residencyRequired: '25 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Excellent'
  },

Rwanda: {
    visaFree: 66,
    dualCitizenship: true,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Progressive',
    residencyRequired: '5 years',
    languageTest: 'Kinyarwanda/English/French',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Senegal: {
    visaFree: 69,
    dualCitizenship: true,
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'French required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Seychelles: {
    visaFree: 156,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '11 years',
    taxRate: 'Territorial',
    residencyRequired: '11 years',
    languageTest: 'English/French/Creole',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

SierraLeone: {
    visaFree: 62,
    dualCitizenship: true,
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Somalia: {
    visaFree: 35,
    dualCitizenship: true,
    processingTime: '7 years',
    taxRate: 'Minimal formal taxation',
    residencyRequired: '7 years',
    languageTest: 'Somali/Arabic',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Sudan: {
    visaFree: 40,
    dualCitizenship: 'Limited',
    processingTime: '10 years',
    taxRate: 'Moderate',
    residencyRequired: '10 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Suriname: {
    visaFree: 80,
    dualCitizenship: false,
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'Dutch required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Syria: {
    visaFree: 29,
    dualCitizenship: true,
    processingTime: '10 years',
    taxRate: 'State-controlled economy',
    residencyRequired: '10 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Tajikistan: {
    visaFree: 60,
    dualCitizenship: 'Limited',
    processingTime: '5 years',
    taxRate: 'Flat 13%',
    residencyRequired: '5 years',
    languageTest: 'Tajik required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Tanzania: {
    visaFree: 73,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Progressive',
    residencyRequired: '5 years',
    languageTest: 'Swahili required',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

TimorLeste: {
    visaFree: 60,
    dualCitizenship: false,
    processingTime: '10 years',
    taxRate: 'Moderate',
    residencyRequired: '10 years',
    languageTest: 'Tetum/Portuguese',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Togo: {
    visaFree: 60,
    dualCitizenship: false,
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'French required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Tunisia: {
    visaFree: 71,
    dualCitizenship: true,
    processingTime: '5 years',
    taxRate: 'Progressive',
    residencyRequired: '5 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Good'
  },

Turkmenistan: {
    visaFree: 52,
    dualCitizenship: false,
    processingTime: '7 years',
    taxRate: 'State-controlled',
    residencyRequired: '7 years',
    languageTest: 'Turkmen required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Uganda: {
    visaFree: 65,
    dualCitizenship: true,
    investmentMin: 'Residency via investment',
    processingTime: '10 years',
    taxRate: 'Progressive',
    residencyRequired: '10 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Uzbekistan: {
    visaFree: 85,
    dualCitizenship: false,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Flat 12%',
    residencyRequired: '5 years',
    languageTest: 'Uzbek required',
    ancestryPath: 'Limited'
  },

Yemen: {
    visaFree: 34,
    dualCitizenship: 'Limited',
    processingTime: '10 years',
    taxRate: 'Moderate',
    residencyRequired: '10 years',
    languageTest: 'Arabic required',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  },

Zambia: {
    visaFree: 72,
    dualCitizenship: true,
    investmentMin: 'Residency via investment',
    processingTime: '10 years',
    taxRate: 'Progressive',
    residencyRequired: '10 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited to Good'
  },

Zimbabwe: {
    visaFree: 66,
    dualCitizenship: true,
    investmentMin: 'Residency via investment',
    processingTime: '5 years',
    taxRate: 'Moderate',
    residencyRequired: '5 years',
    languageTest: 'English',
    ancestryPath: 'Limited',
    healthcare: 'Limited'
  }
};

export function ComparePage() {
  const [selectedCountries, setSelectedCountries] = useState<string[]>(['portugal', 'canada', 'singapore']);
  const [showAddMenu, setShowAddMenu] = useState(false);

  // Helper function to convert lowercase ID to countryData key
  const getCountryDataKey = (id: string): string => {
    const country = availableCountries.find(c => c.id === id);
    if (!country) return id;
    // Remove spaces and keep capitalization from name
    return country.name.replace(/\s+/g, '');
  };

  const addCountry = (id: string) => {
    if (selectedCountries.length < 4 && !selectedCountries.includes(id)) {
      setSelectedCountries([...selectedCountries, id]);
      setShowAddMenu(false);
    }
  };

  const removeCountry = (id: string) => {
    setSelectedCountries(selectedCountries.filter(c => c !== id));
  };

  const renderValue = (value: any) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-[#0E7C66] mx-auto" />
      ) : (
        <X className="w-5 h-5 text-[#4A5568] mx-auto" />
      );
    }
    return <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>{value}</span>;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#0F1B2D] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Compare Countries</h1>
          <p className="text-xl text-gray-300">
            Side-by-side comparison of citizenship and residency programs.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Country Selection */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 items-center">
            {selectedCountries.map((id) => {
              const country = availableCountries.find(c => c.id === id);
              return country ? (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 px-4 py-2 bg-[#F4F1EA] rounded-lg"
                >
                  <span className="text-2xl">{country.flag}</span>
                  <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>{country.name}</span>
                  <button
                    onClick={() => removeCountry(id)}
                    className="ml-2 text-[#4A5568] hover:text-[#0F1B2D]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : null;
            })}
            {selectedCountries.length < 4 && (
              <div className="relative">
                <button
                  onClick={() => setShowAddMenu(!showAddMenu)}
                  className="flex items-center gap-2 px-4 py-2 border-2 border-dashed border-[#1F4E8C] text-[#1F4E8C] rounded-lg hover:bg-[#1F4E8C]/10 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Add Country
                </button>
                {showAddMenu && (
                  <div className="absolute top-full left-0 mt-2 bg-white border border-[#0F1B2D]/10 rounded-lg shadow-lg p-2 min-w-[200px] max-h-[320px] overflow-y-auto z-10">
                    {availableCountries
                      .filter(c => !selectedCountries.includes(c.id))
                      .map(country => (
                        <button
                          key={country.id}
                          onClick={() => addCountry(country.id)}
                          className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[#F4F1EA] rounded text-left"
                        >
                          <span className="text-xl">{country.flag}</span>
                          <span className="text-[#0F1B2D]">{country.name}</span>
                        </button>
                      ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#0F1B2D] text-white">
                <th className="text-left p-4 rounded-tl-lg">Criteria</th>
                {selectedCountries.map((id, index) => {
                  const country = availableCountries.find(c => c.id === id);
                  return (
                    <th
                      key={id}
                      className={`p-4 text-center ${
                        index === selectedCountries.length - 1 ? 'rounded-tr-lg' : ''
                      }`}
                    >
                      <div className="text-3xl mb-2">{country?.flag}</div>
                      <div>{country?.name}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Visa-Free Access', key: 'visaFree' },
                { label: 'Dual Citizenship', key: 'dualCitizenship' },
                { label: 'Minimum Investment', key: 'investmentMin' },
                { label: 'Processing Time', key: 'processingTime' },
                { label: 'Tax Environment', key: 'taxRate' },
                { label: 'Residency Required', key: 'residencyRequired' },
                { label: 'Language Test', key: 'languageTest' },
                { label: 'Ancestry Path', key: 'ancestryPath' },
                { label: 'Healthcare Quality', key: 'healthcare' }
              ].map((row, rowIndex) => (
                <tr key={row.key} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}>
                  <td className="p-4 text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                    {row.label}
                  </td>
                  {selectedCountries.map(id => (
                    <td key={id} className="p-4 text-center">
                      {renderValue(countryData[getCountryDataKey(id)]?.[row.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="mt-8 p-6 bg-[#F4F1EA] rounded-lg">
          <h3 className="mb-4 text-[#0F1B2D]">Understanding the Comparison</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[#4A5568]">
                <strong className="text-[#0F1B2D]">Visa-Free Access:</strong> Number of countries you can visit without a visa
              </p>
            </div>
            <div>
              <p className="text-[#4A5568]">
                <strong className="text-[#0F1B2D]">Dual Citizenship:</strong> Whether the country allows holding multiple citizenships
              </p>
            </div>
            <div>
              <p className="text-[#4A5568]">
                <strong className="text-[#0F1B2D]">Minimum Investment:</strong> Starting investment amount for citizenship/residency programs
              </p>
            </div>
            <div>
              <p className="text-[#4A5568]">
                <strong className="text-[#0F1B2D]">Processing Time:</strong> Typical time from application to approval
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        
      </div>
    </div>
  );
}
