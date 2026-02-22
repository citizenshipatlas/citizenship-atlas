import { useParams, Link } from 'react-router';
import { ArrowLeft, MapPin, DollarSign, Clock, Shield, TrendingUp, Users, Home, Plane, FileText, CheckCircle, Star } from 'lucide-react';
import { motion } from 'motion/react';
import veniceImage from 'figma:asset/c96e47cc82f0f39c1b9b6bfe64adfa7bb3c64eb1.png';

export function CountryProfilePage() {
  const { id } = useParams();
  
  console.log('Country ID from URL:', id);

  // Mock data - in a real app, this would come from an API
  const countries = [
  {
  id: 'singapore',
  name: 'Singapore',
  flag: '🇸🇬',
  region: 'Asia',
  capital: 'Singapore',
  population: '5.9M',
  language: 'English, Malay, Mandarin, Tamil',
  currency: 'SGD',
  visaFree: 193,
  rank: 1,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Low to moderate',
  heroImage: veniceImage,
  description: 'Singapore is a highly developed city-state with top-tier infrastructure and global business opportunities. Citizenship is highly restricted, but permanent residency is achievable for skilled professionals.',
  bestFor: ['Business professionals', 'Investors', 'Global mobility seekers', 'Expats in finance and tech']
},
{
  id: 'japan',
  name: 'Japan',
  flag: '🇯🇵',
  region: 'Asia',
  capital: 'Tokyo',
  population: '125.7M',
  language: 'Japanese',
  currency: 'JPY',
  visaFree: 193,
  rank: 4,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Progressive',
  description: 'Japan has one of the world’s strongest passports but strict naturalization and immigration requirements. Citizenship-by-investment is not available.',
  bestFor: ['Professionals in tech & finance', 'High-income expats seeking stability', 'Students pursuing long-term careers']
},
{
  id: 'south-korea',
  name: 'South Korea',
  flag: '🇰🇷',
  region: 'Asia',
  capital: 'Seoul',
  population: '51.7M',
  language: 'Korean',
  currency: 'KRW',
  visaFree: 191,
  rank: 6,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Progressive',
  description: 'South Korea provides strong global mobility via its passport and selective pathways for skilled professionals seeking residency. No formal citizenship-by-investment program exists.',
  bestFor: ['Tech and education professionals', 'Expats seeking urban lifestyle', 'Long-term investors']
},
{
  id: 'malaysia',
  name: 'Malaysia',
  flag: '🇲🇾',
  region: 'Asia',
  capital: 'Kuala Lumpur',
  population: '33.6M',
  language: 'Malay',
  currency: 'MYR',
  visaFree: 181,
  rank: 14,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Low to moderate',
  description: 'Malaysia offers a friendly environment for long-term residency and high quality of life, though citizenship is restrictive. Programs like Malaysia My Second Home allow long-term stays.',
  bestFor: ['Retirees', 'Digital nomads', 'Expat families', 'Business owners']
},
{
  id: 'new-zealand',
  name: 'New Zealand',
  flag: '🇳🇿',
  region: 'Oceania',
  capital: 'Wellington',
  population: '5.1M',
  language: 'English, Māori',
  currency: 'NZD',
  visaFree: 189,
  rank: 3,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'New Zealand is ideal for professionals and families seeking quality of life, stable governance, and straightforward pathways to residency. Citizenship-by-investment is not offered.',
  bestFor: ['Families', 'Skilled migrants', 'Entrepreneurs', 'Nature lovers']
},
  {
  id: 'france',
  name: 'France',
  flag: '🇫🇷',
  region: 'Europe',
  capital: 'Paris',
  population: '67.4M',
  language: 'French',
  currency: 'EUR',
  visaFree: 189,
  rank: 3,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Progressive',
  description: 'France boasts one of the world’s strongest passports, granting extensive visa‑free access worldwide. It offers rich culture, high quality of life, and strong global mobility, though there is no citizenship‑by‑investment program.',
  bestFor: ['EU access seekers', 'Professionals in global markets', 'Students aiming for international education', 'Families desiring social benefits']
},
{
  id: 'germany',
  name: 'Germany',
  flag: '🇩🇪',
  region: 'Europe',
  capital: 'Berlin',
  population: '83.2M',
  language: 'German',
  currency: 'EUR',
  visaFree: 189,
  rank: 3,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Progressive',
  description: 'Germany’s passport is among the most powerful globally, offering broad visa‑free travel. It is a cornerstone of the EU with strong economic opportunity, though citizenship‑by‑investment isn’t available.',
  bestFor: ['Professionals in engineering & tech', 'EU mobility seekers', 'Families seeking stability', 'Higher education students']
},
{
  id: 'italy',
  name: 'Italy',
  flag: '🇮🇹',
  region: 'Europe',
  capital: 'Rome',
  population: '59.3M',
  language: 'Italian',
  currency: 'EUR',
  visaFree: 189,
  rank: 3,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Progressive',
  heroImage: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  heroImageDescription: 'Italy’s strong passport offers extensive travel freedom and access across the EU. While it doesn’t have a direct citizenship‑by‑investment program, its deep cultural legacy and global ties appeal widely.',
  description: 'Italy’s strong passport offers extensive travel freedom and access across the EU. While it doesn’t have a direct citizenship‑by‑investment program, its deep cultural legacy and global ties appeal widely.',
  bestFor: ['EU residents', 'Heritage seekers', 'Cultural and language enthusiasts', 'Business owners']
},
{
  id: 'spain',
  name: 'Spain',
  flag: '🇪🇸',
  region: 'Europe',
  capital: 'Madrid',
  population: '47.6M',
  language: 'Spanish',
  currency: 'EUR',
  visaFree: 189,
  rank: 3,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'Spain offers one of Europe’s most respected passports with robust visa‑free access. It is known for its lifestyle, climate, and Mediterranean culture, though no citizenship‑by‑investment pathway exists.',
  bestFor: ['Lifestyle and culture lovers', 'Retirees seeking temperate climate', 'EU job market entrants', 'Language immersion']
},
{
  id: 'sweden',
  name: 'Sweden',
  flag: '🇸🇪',
  region: 'Europe',
  capital: 'Stockholm',
  population: '10.5M',
  language: 'Swedish',
  currency: 'SEK',
  visaFree: 188,
  rank: 4,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'High',
  description: 'Sweden’s passport ranks high globally with excellent travel freedom. Known for quality of life, social services, and innovation, it does not offer a citizenship‑by‑investment program.',
  bestFor: ['Tech professionals', 'Families seeking welfare support', 'EU mobility seekers', 'Education opportunities']
},
{
  id: 'finland',
  name: 'Finland',
  flag: '🇫🇮',
  region: 'Europe',
  capital: 'Helsinki',
  population: '5.6M',
  language: 'Finnish, Swedish',
  currency: 'EUR',
  visaFree: 189,
  rank: 3,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'High',
  description: 'Finland’s passport provides exceptional travel freedom and residents enjoy strong social infrastructure. Citizenship‑by‑investment programs are not available, but permanent residency pathways exist.',
  bestFor: ['Families seeking social support', 'Nature and wellness lovers', 'EU workers', 'Students pursuing high‑quality education']
},
{
  id: 'denmark',
  name: 'Denmark',
  flag: '🇩🇰',
  region: 'Europe',
  capital: 'Copenhagen',
  population: '5.9M',
  language: 'Danish',
  currency: 'DKK',
  visaFree: 188,
  rank: 4,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'High',
  description: 'Denmark’s passport grants extensive visa‑free access and the country is known for quality of life and governance. There’s no formal investment‑to‑citizenship route.',
  bestFor: ['Quality of life advocates', 'EU job seekers', 'Social infrastructure explorers', 'Cycling and outdoor enthusiasts']
},
{
  id: 'belgium',
  name: 'Belgium',
  flag: '🇧🇪',
  region: 'Europe',
  capital: 'Brussels',
  population: '11.6M',
  language: 'Dutch, French, German',
  currency: 'EUR',
  visaFree: 188,
  rank: 4,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'Belgium’s passport offers strong travel liberties and EU integration, anchored by its role in European institutions. It doesn’t provide a specific citizenship‑by‑investment program.',
  bestFor: ['EU movers', 'International professionals', 'Multilingual families', 'Urban lifestyles']
},
  {
  id: 'netherlands',
  name: 'Netherlands',
  flag: '🇳🇱',
  region: 'Europe',
  capital: 'Amsterdam',
  population: '17.6M',
  language: 'Dutch',
  currency: 'EUR',
  visaFree: 188,
  rank: 4,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'The Netherlands passport provides excellent travel freedom and EU mobility. Citizenship-by-investment is not available, but skilled professionals and entrepreneurs have PR pathways.',
  bestFor: ['EU professionals', 'Expats seeking stability', 'Entrepreneurs', 'Families pursuing education opportunities']
},
{
  id: 'luxembourg',
  name: 'Luxembourg',
  flag: '🇱🇺',
  region: 'Europe',
  capital: 'Luxembourg City',
  population: '645K',
  language: 'Luxembourgish, French, German',
  currency: 'EUR',
  visaFree: 188,
  rank: 4,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'Luxembourg offers one of Europe’s most strategic passports with excellent global mobility. There is no formal citizenship-by-investment program, but the country is highly attractive to finance professionals.',
  bestFor: ['Finance professionals', 'EU mobility seekers', 'Multilingual expats', 'Small-country advantages']
},
{
  id: 'norway',
  name: 'Norway',
  flag: '🇳🇴',
  region: 'Europe',
  capital: 'Oslo',
  population: '5.5M',
  language: 'Norwegian',
  currency: 'NOK',
  visaFree: 188,
  rank: 4,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'High',
  description: 'Norway’s passport is strong globally, offering excellent travel freedom. While no citizenship-by-investment program exists, PR and work opportunities are available for skilled professionals.',
  bestFor: ['Tech and energy professionals', 'Families seeking social benefits', 'EU/EEA mobility seekers', 'Nature and outdoor enthusiasts']
},
{
  id: 'greece',
  name: 'Greece',
  flag: '🇬🇷',
  region: 'Europe',
  capital: 'Athens',
  population: '10.4M',
  language: 'Greek',
  currency: 'EUR',
  visaFree: 186,
  rank: 8,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Greece offers a respected passport with wide travel access and a Mediterranean lifestyle. There is no formal citizenship-by-investment program, though residence and investment schemes exist.',
  bestFor: ['Investors seeking lifestyle benefits', 'EU mobility seekers', 'Retirees', 'Families enjoying warm climate and culture']
},
{
  id: 'malta',
  name: 'Malta',
  flag: '🇲🇹',
  region: 'Europe',
  capital: 'Valletta',
  population: '514K',
  language: 'Maltese, English',
  currency: 'EUR',
  visaFree: 187,
  rank: 7,
  dualCitizenship: true,
  investmentMin: 750000,
  processingTime: '12-24 months',
  taxRate: 'Favorable',
  description: 'Malta offers a formal citizenship-by-investment program with strong EU mobility, tax advantages, and a Mediterranean lifestyle.',
  bestFor: ['Investors seeking EU access', 'Retirees', 'Business owners', 'Digital nomads seeking tax efficiency']
},
{
  id: 'switzerland',
  name: 'Switzerland',
  flag: '🇨🇭',
  region: 'Europe',
  capital: 'Bern',
  population: '8.9M',
  language: 'German, French, Italian, Romansh',
  currency: 'CHF',
  visaFree: 188,
  rank: 5,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'Switzerland offers one of the world’s strongest passports and exceptional quality of life. No formal CBI program exists, but wealthy investors and skilled professionals can gain residency via other channels.',
  bestFor: ['Finance professionals', 'Luxury lifestyle seekers', 'Families', 'Skilled professionals seeking EU mobility']
},
{
  id: 'austria',
  name: 'Austria',
  flag: '🇦🇹',
  region: 'Europe',
  capital: 'Vienna',
  population: '9.1M',
  language: 'German',
  currency: 'EUR',
  visaFree: 187,
  rank: 7,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'High',
  description: 'Austria provides strong passport benefits, excellent EU access, and high quality of life. Citizenship-by-investment is not generally available, though exceptions exist for extraordinary investors.',
  bestFor: ['Business investors', 'EU mobility seekers', 'Culture and history enthusiasts', 'Families seeking safety and education']
},
  {
  id: 'ireland',
  name: 'Ireland',
  flag: '🇮🇪',
  region: 'Europe',
  capital: 'Dublin',
  population: '5.1M',
  language: 'English, Irish',
  currency: 'EUR',
  visaFree: 187,
  rank: 7,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Ireland offers a strong passport with excellent global mobility. While it has no formal citizenship-by-investment program, residence programs exist for investors and entrepreneurs.',
  bestFor: ['Business professionals', 'EU mobility seekers', 'English-speaking expats', 'Families seeking education and safety']
},
{
  id: 'czechia',
  name: 'Czechia',
  flag: '🇨🇿',
  region: 'Europe',
  capital: 'Prague',
  population: '10.7M',
  language: 'Czech',
  currency: 'CZK',
  visaFree: 187,
  rank: 7,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Czechia provides EU passport benefits and strong visa-free access globally. Citizenship-by-investment is not available, but residency via work or investment is possible.',
  bestFor: ['EU professionals', 'Entrepreneurs', 'Families seeking affordable living', 'Cultural enthusiasts']
},
{
  id: 'slovakia',
  name: 'Slovakia',
  flag: '🇸🇰',
  region: 'Europe',
  capital: 'Bratislava',
  population: '5.5M',
  language: 'Slovak',
  currency: 'EUR',
  visaFree: 187,
  rank: 7,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Slovakia offers EU passport advantages and strong visa-free access. No formal CBI exists, but residency for skilled professionals is possible.',
  bestFor: ['EU job seekers', 'Families', 'Students', 'Entrepreneurs seeking affordable markets']
},
{
  id: 'slovenia',
  name: 'Slovenia',
  flag: '🇸🇮',
  region: 'Europe',
  capital: 'Ljubljana',
  population: '2.1M',
  language: 'Slovene',
  currency: 'EUR',
  visaFree: 187,
  rank: 7,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Slovenia provides EU passport benefits and high-quality living conditions. Citizenship-by-investment is not available, but skilled professionals can access residency permits.',
  bestFor: ['Families seeking safe environments', 'Entrepreneurs', 'EU mobility seekers', 'Nature and cultural enthusiasts']
},
{
  id: 'poland',
  name: 'Poland',
  flag: '🇵🇱',
  region: 'Europe',
  capital: 'Warsaw',
  population: '37.7M',
  language: 'Polish',
  currency: 'PLN',
  visaFree: 186,
  rank: 8,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Poland offers a strong passport for EU mobility and broad visa-free access globally. There is no citizenship-by-investment program, though business and skilled worker residency paths exist.',
  bestFor: ['EU professionals', 'Families', 'Cultural explorers', 'Investors seeking EU integration']
},
{
  id: 'united-kingdom',
  name: 'United Kingdom',
  flag: '🇬🇧',
  region: 'Europe',
  capital: 'London',
  population: '67.2M',
  language: 'English',
  currency: 'GBP',
  visaFree: 188,
  rank: 5,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'The UK passport offers strong global mobility and access to English-speaking countries worldwide. There is no formal citizenship-by-investment program, though residency visas for investors and skilled professionals exist.',
  bestFor: ['Business professionals', 'English-speaking expats', 'Families seeking international education', 'Entrepreneurs seeking UK market access']
},
  {
  id: 'canada',
  name: 'Canada',
  flag: '🇨🇦',
  region: 'North America',
  capital: 'Ottawa',
  population: '40.7M',
  language: 'English, French',
  currency: 'CAD',
  visaFree: 187,
  rank: 7,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Progressive',
  description: 'Canada provides a strong passport with broad global mobility. No formal citizenship-by-investment program exists, but skilled worker and investor residency pathways are available.',
  bestFor: ['Families seeking stability', 'Skilled professionals', 'Entrepreneurs', 'Students seeking high-quality education']
},
{
  id: 'united-states',
  name: 'United States',
  flag: '🇺🇸',
  region: 'North America',
  capital: 'Washington, D.C.',
  population: '334M',
  language: 'English',
  currency: 'USD',
  visaFree: 187,
  rank: 7,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Progressive',
  description: 'The U.S. passport provides extensive visa-free travel and global mobility. While direct citizenship-by-investment is not available, the EB-5 program allows residency via investment.',
  bestFor: ['Business professionals', 'Investors', 'Families seeking education and stability', 'Entrepreneurs']
},
{
  id: 'mexico',
  name: 'Mexico',
  flag: '🇲🇽',
  region: 'North America',
  capital: 'Mexico City',
  population: '128.9M',
  language: 'Spanish',
  currency: 'MXN',
  visaFree: 160,
  rank: 24,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Mexico offers moderate visa-free access globally. No formal citizenship-by-investment program exists, though permanent residency is attainable via work, family, or investment routes.',
  bestFor: ['Expats seeking warm climate', 'Families', 'Entrepreneurs', 'Retirees']
},
{
  id: 'brazil',
  name: 'Brazil',
  flag: '🇧🇷',
  region: 'South America',
  capital: 'Brasília',
  population: '217.6M',
  language: 'Portuguese',
  currency: 'BRL',
  visaFree: 171,
  rank: 17,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Brazilian passport holders enjoy moderate global mobility. Citizenship-by-investment is not available, though permanent residency can be achieved via investment, family, or employment.',
  bestFor: ['Entrepreneurs', 'Expats seeking Latin American lifestyle', 'Families', 'Digital nomads']
},
{
  id: 'argentina',
  name: 'Argentina',
  flag: '🇦🇷',
  region: 'South America',
  capital: 'Buenos Aires',
  population: '45.8M',
  language: 'Spanish',
  currency: 'ARS',
  visaFree: 169,
  rank: 18,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Argentina provides moderate visa-free travel and standard paths to residency for professionals and investors. No formal citizenship-by-investment program exists.',
  bestFor: ['Entrepreneurs', 'Families', 'Retirees seeking lifestyle', 'Digital nomads']
},
{
  id: 'chile',
  name: 'Chile',
  flag: '🇨🇱',
  region: 'South America',
  capital: 'Santiago',
  population: '19.7M',
  language: 'Spanish',
  currency: 'CLP',
  visaFree: 174,
  rank: 15,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Chile offers moderate passport strength with visa-free access to many countries. No formal citizenship-by-investment exists, but residency for skilled workers and investors is achievable.',
  bestFor: ['Families', 'Business professionals', 'Entrepreneurs', 'Retirees seeking stable economy']
},
  {
  id: 'barbados',
  name: 'Barbados',
  flag: '🇧🇧',
  region: 'Caribbean',
  capital: 'Bridgetown',
  population: '287K',
  language: 'English',
  currency: 'BBD',
  visaFree: 158,
  rank: 37,
  dualCitizenship: true,
  investmentMin: 200000,
  processingTime: '3-6 months',
  taxRate: 'Favorable',
  description: 'Barbados offers a citizenship-by-investment program with relatively fast processing and strong lifestyle appeal in the Caribbean.',
  bestFor: ['Investors seeking Caribbean residence', 'Retirees', 'High-net-worth individuals', 'Business owners']
},
{
  id: 'st-kitts-and-nevis',
  name: 'St. Kitts and Nevis',
  flag: '🇰🇳',
  region: 'Caribbean',
  capital: 'Basseterre',
  population: '53K',
  language: 'English',
  currency: 'XCD',
  visaFree: 156,
  rank: 39,
  dualCitizenship: true,
  investmentMin: 150000,
  processingTime: '3-6 months',
  taxRate: 'Favorable',
  description: 'St. Kitts and Nevis is famous for its CBI program, offering one of the fastest paths to citizenship in the Caribbean.',
  bestFor: ['Investors', 'High-net-worth individuals', 'Families seeking fast citizenship', 'Caribbean lifestyle seekers']
},
{
  id: 'antigua-and-barbuda',
  name: 'Antigua and Barbuda',
  flag: '🇦🇬',
  region: 'Caribbean',
  capital: 'St. John’s',
  population: '99K',
  language: 'English',
  currency: 'XCD',
  visaFree: 155,
  rank: 40,
  dualCitizenship: true,
  investmentMin: 200000,
  processingTime: '3-6 months',
  taxRate: 'Favorable',
  description: 'Antigua and Barbuda offers a well-established citizenship-by-investment program with attractive Caribbean benefits.',
  bestFor: ['Investors', 'Retirees', 'Families seeking safe Caribbean residence', 'Business owners']
},
{
  id: 'grenada',
  name: 'Grenada',
  flag: '🇬🇩',
  region: 'Caribbean',
  capital: 'St. George’s',
  population: '113K',
  language: 'English',
  currency: 'XCD',
  visaFree: 152,
  rank: 43,
  dualCitizenship: true,
  investmentMin: 150000,
  processingTime: '3-6 months',
  taxRate: 'Favorable',
  description: 'Grenada offers a citizenship-by-investment program known for its E-2 treaty benefits with the USA and strong Caribbean lifestyle.',
  bestFor: ['Investors', 'Entrepreneurs', 'Families seeking Caribbean residence', 'Business owners accessing USA markets']
},
{
  id: 'st-lucia',
  name: 'St. Lucia',
  flag: '🇱🇨',
  region: 'Caribbean',
  capital: 'Castries',
  population: '183K',
  language: 'English',
  currency: 'XCD',
  visaFree: 146,
  rank: 49,
  dualCitizenship: true,
  investmentMin: 100000,
  processingTime: '3-6 months',
  taxRate: 'Favorable',
  description: 'St. Lucia provides a fast and cost-effective citizenship-by-investment program with appealing Caribbean advantages.',
  bestFor: ['Investors', 'Retirees', 'Families', 'High-net-worth individuals']
},
{
  id: 'panama',
  name: 'Panama',
  flag: '🇵🇦',
  region: 'Central America',
  capital: 'Panama City',
  population: '4.5M',
  language: 'Spanish',
  currency: 'PAB',
  visaFree: 141,
  rank: 57,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Favorable',
  description: 'Panama offers easy residency through its Friendly Nations visa and other investment programs, though there is no formal citizenship-by-investment program.',
  bestFor: ['Investors', 'Retirees', 'Digital nomads', 'Expats seeking low tax regimes']
},
{
  id: 'costa-rica',
  name: 'Costa Rica',
  flag: '🇨🇷',
  region: 'Central America',
  capital: 'San José',
  population: '5.3M',
  language: 'Spanish',
  currency: 'CRC',
  visaFree: 150,
  rank: 48,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Costa Rica provides accessible residency through pension, investor, and business programs. No formal citizenship-by-investment is available.',
  bestFor: ['Retirees', 'Digital nomads', 'Families seeking safety', 'Eco-lifestyle enthusiasts']
},
  {
  id: 'uruguay',
  name: 'Uruguay',
  flag: '🇺🇾',
  region: 'South America',
  capital: 'Montevideo',
  population: '3.6M',
  language: 'Spanish',
  currency: 'UYU',
  visaFree: 153,
  rank: 45,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Uruguay offers accessible residency programs and moderate visa-free travel. There is no formal citizenship-by-investment program.',
  bestFor: ['Retirees', 'Expats seeking safety and stability', 'Families', 'Digital nomads']
},
{
  id: 'paraguay',
  name: 'Paraguay',
  flag: '🇵🇾',
  region: 'South America',
  capital: 'Asunción',
  population: '7.3M',
  language: 'Spanish, Guaraní',
  currency: 'PYG',
  visaFree: 142,
  rank: 56,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Paraguay offers easy residency via investment and moderate visa-free travel. No formal citizenship-by-investment program exists.',
  bestFor: ['Investors', 'Families seeking affordable living', 'Retirees', 'Expats exploring Latin America']
},
{
  id: 'chile',
  name: 'Chile',
  flag: '🇨🇱',
  region: 'South America',
  capital: 'Santiago',
  population: '19.7M',
  language: 'Spanish',
  currency: 'CLP',
  visaFree: 174,
  rank: 15,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Chile offers moderate passport strength with visa-free access to many countries. No formal citizenship-by-investment exists, but residency for skilled workers and investors is achievable.',
  bestFor: ['Families', 'Business professionals', 'Entrepreneurs', 'Retirees seeking stable economy']
},
{
  id: 'ecuador',
  name: 'Ecuador',
  flag: '🇪🇨',
  region: 'South America',
  capital: 'Quito',
  population: '18.3M',
  language: 'Spanish',
  currency: 'USD',
  visaFree: 150,
  rank: 48,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Ecuador provides residency through investment and retirement programs, though there is no formal citizenship-by-investment program.',
  bestFor: ['Retirees', 'Digital nomads', 'Families', 'Expats seeking affordable living']
},
{
  id: 'colombia',
  name: 'Colombia',
  flag: '🇨🇴',
  region: 'South America',
  capital: 'Bogotá',
  population: '51.7M',
  language: 'Spanish',
  currency: 'COP',
  visaFree: 152,
  rank: 46,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Colombia offers residency through investment, retirement, and work programs. No formal citizenship-by-investment program exists.',
  bestFor: ['Investors', 'Families', 'Expats seeking Latin American lifestyle', 'Digital nomads']
},
{
  id: 'peru',
  name: 'Peru',
  flag: '🇵🇪',
  region: 'South America',
  capital: 'Lima',
  population: '34.0M',
  language: 'Spanish',
  currency: 'PEN',
  visaFree: 141,
  rank: 57,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Peru provides residency options for investors and skilled professionals. There is no formal citizenship-by-investment program.',
  bestFor: ['Investors', 'Families', 'Expats', 'Entrepreneurs seeking Latin American markets']
},
{
  id: 'venezuela',
  name: 'Venezuela',
  flag: '🇻🇪',
  region: 'South America',
  capital: 'Caracas',
  population: '28.5M',
  language: 'Spanish',
  currency: 'VES',
  visaFree: 129,
  rank: 71,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'Venezuela offers limited passport strength and residency is typically obtained via family or work routes. No formal citizenship-by-investment program exists.',
  bestFor: ['Families', 'Business professionals', 'Expats familiar with region', 'Investors']
},
  {
  id: 'singapore',
  name: 'Singapore',
  flag: '🇸🇬',
  region: 'Asia',
  capital: 'Singapore',
  population: '5.9M',
  language: 'English, Malay, Mandarin, Tamil',
  currency: 'SGD',
  visaFree: 192,
  rank: 1,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Low to moderate',
  description: 'Singapore offers the world’s strongest passport for global mobility. Citizenship is difficult to obtain and dual citizenship is not allowed.',
  bestFor: ['Business professionals', 'Entrepreneurs', 'Expats seeking high quality of life', 'Tech and finance professionals']
},
{
  id: 'japan',
  name: 'Japan',
  flag: '🇯🇵',
  region: 'Asia',
  capital: 'Tokyo',
  population: '124.6M',
  language: 'Japanese',
  currency: 'JPY',
  visaFree: 192,
  rank: 1,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'Japan provides one of the strongest passports globally. Citizenship is rarely granted to foreigners and dual citizenship is prohibited.',
  bestFor: ['Business professionals', 'Skilled workers', 'Expats seeking safety and culture', 'Long-term residents pursuing permanent residency']
},
{
  id: 'south-korea',
  name: 'South Korea',
  flag: '🇰🇷',
  region: 'Asia',
  capital: 'Seoul',
  population: '51.7M',
  language: 'Korean',
  currency: 'KRW',
  visaFree: 191,
  rank: 2,
  dualCitizenship: 'Yes (with restrictions)',
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'South Korea offers strong visa-free travel and limited dual citizenship. Citizenship is generally granted via birth, marriage, or special merit programs.',
  bestFor: ['Business professionals', 'Tech workers', 'Families seeking education opportunities', 'Expats']
},
{
  id: 'malaysia',
  name: 'Malaysia',
  flag: '🇲🇾',
  region: 'Asia',
  capital: 'Kuala Lumpur',
  population: '33.3M',
  language: 'Malay',
  currency: 'MYR',
  visaFree: 180,
  rank: 12,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Low to moderate',
  description: 'Malaysia offers moderate passport strength and no dual citizenship. Permanent residency is achievable via employment, investment, or professional programs.',
  bestFor: ['Business professionals', 'Digital nomads', 'Families', 'Expats seeking tropical lifestyle']
},
{
  id: 'hong-kong',
  name: 'Hong Kong',
  flag: '🇭🇰',
  region: 'Asia',
  capital: 'Hong Kong',
  population: '7.6M',
  language: 'Chinese, English',
  currency: 'HKD',
  visaFree: 170,
  rank: 17,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Low',
  description: 'Hong Kong provides strong visa-free access globally. Citizenship is not easily granted and dual citizenship is not permitted.',
  bestFor: ['Business professionals', 'Finance and trade experts', 'Entrepreneurs', 'Expats seeking English-friendly environment']
},
{
  id: 'taiwan',
  name: 'Taiwan',
  flag: '🇹🇼',
  region: 'Asia',
  capital: 'Taipei',
  population: '23.6M',
  language: 'Mandarin',
  currency: 'TWD',
  visaFree: 146,
  rank: 49,
  dualCitizenship: 'Yes (with restrictions)',
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Taiwan offers moderate passport strength and limited dual citizenship. Residency and eventual citizenship are available through employment, marriage, or investment.',
  bestFor: ['Business professionals', 'Tech and education sectors', 'Expats', 'Families seeking stability']
},
  {
  id: 'united-arab-emirates',
  name: 'United Arab Emirates',
  flag: '🇦🇪',
  region: 'Middle East',
  capital: 'Abu Dhabi',
  population: '10.1M',
  language: 'Arabic',
  currency: 'AED',
  visaFree: 177,
  rank: 13,
  dualCitizenship: false,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Low',
  description: 'UAE passport offers moderate travel freedom. Citizenship is rarely granted and primarily available to exceptional investors or professionals. Dual citizenship is not allowed.',
  bestFor: ['Business professionals', 'Investors', 'Expats seeking tax-free environment', 'High-net-worth individuals']
},
{
  id: 'israel',
  name: 'Israel',
  flag: '🇮🇱',
  region: 'Middle East',
  capital: 'Jerusalem',
  population: '9.7M',
  language: 'Hebrew, Arabic',
  currency: 'ILS',
  visaFree: 160,
  rank: 25,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Israeli passport holders have moderate global mobility. Citizenship is available through law of return, birth, or marriage; no formal CBI exists.',
  bestFor: ['Jewish diaspora', 'Investors', 'Families', 'Expats seeking strong regional ties']
},
{
  id: 'south-africa',
  name: 'South Africa',
  flag: '🇿🇦',
  region: 'Africa',
  capital: 'Pretoria',
  population: '61.9M',
  language: '11 official languages',
  currency: 'ZAR',
  visaFree: 103,
  rank: 91,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'South Africa offers moderate visa-free access. Citizenship is obtained mainly through birth, descent, or naturalization; no formal citizenship-by-investment program exists.',
  bestFor: ['Investors', 'Families', 'Expats seeking natural beauty', 'Entrepreneurs']
},
{
  id: 'australia',
  name: 'Australia',
  flag: '🇦🇺',
  region: 'Oceania',
  capital: 'Canberra',
  population: '26.0M',
  language: 'English',
  currency: 'AUD',
  visaFree: 185,
  rank: 6,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate to high',
  description: 'Australia provides strong passport power and global mobility. No formal citizenship-by-investment exists, though investor visas and skilled migration pathways are available.',
  bestFor: ['Skilled professionals', 'Investors', 'Families', 'Entrepreneurs']
},
{
  id: 'new-zealand',
  name: 'New Zealand',
  flag: '🇳🇿',
  region: 'Oceania',
  capital: 'Wellington',
  population: '5.2M',
  language: 'English, Māori',
  currency: 'NZD',
  visaFree: 185,
  rank: 6,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'New Zealand offers strong passport benefits, excellent global mobility, and residency pathways for skilled professionals and investors. No formal CBI program exists.',
  bestFor: ['Families', 'Investors', 'Skilled workers', 'Expats seeking safe, English-speaking countries']
},
  {
  id: 'fiji',
  name: 'Fiji',
  flag: '🇫🇯',
  region: 'Oceania',
  capital: 'Suva',
  population: '909K',
  language: 'English, Fijian, Hindi',
  currency: 'FJD',
  visaFree: 88,
  rank: 106,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Fiji offers limited global mobility. Citizenship is mainly via birth, descent, or naturalization; no formal CBI program exists.',
  bestFor: ['Investors', 'Retirees', 'Expats seeking tropical lifestyle', 'Entrepreneurs']
},
{
  id: 'samoa',
  name: 'Samoa',
  flag: '🇼🇸',
  region: 'Oceania',
  capital: 'Apia',
  population: '199K',
  language: 'Samoan, English',
  currency: 'WST',
  visaFree: 129,
  rank: 72,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'Moderate',
  description: 'Samoa offers moderate visa-free access. Citizenship is primarily granted via birth or descent; no formal CBI exists.',
  bestFor: ['Retirees', 'Investors', 'Families', 'Expats seeking Pacific island life']
},
{
  id: 'nauru',
  name: 'Nauru',
  flag: '🇳🇷',
  region: 'Oceania',
  capital: 'Yaren',
  population: '10K',
  language: 'English, Nauruan',
  currency: 'AUD',
  visaFree: 125,
  rank: 77,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'No data available',
  description: 'Nauru has limited passport power and no formal citizenship-by-investment program.',
  bestFor: ['Investors', 'Special projects', 'Expats seeking remote Pacific life']
},
{
  id: 'marshall-islands',
  name: 'Marshall Islands',
  flag: '🇲🇭',
  region: 'Oceania',
  capital: 'Majuro',
  population: '59K',
  language: 'Marshallese, English',
  currency: 'USD',
  visaFree: 123,
  rank: 79,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'No data available',
  description: 'Marshall Islands citizenship is limited and mostly acquired by birth or descent; no CBI exists.',
  bestFor: ['Investors', 'Expats', 'Special projects', 'Families seeking remote locations']
},
{
  id: 'tonga',
  name: 'Tonga',
  flag: '🇹🇴',
  region: 'Oceania',
  capital: 'Nukuʻalofa',
  population: '105K',
  language: 'Tongan, English',
  currency: 'TOP',
  visaFree: 124,
  rank: 80,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'No data available',
  description: 'Tonga offers limited passport power. Citizenship is mainly via birth or descent, with no formal investment programs.',
  bestFor: ['Investors', 'Expats', 'Retirees seeking Pacific islands', 'Families']
},
{
  id: 'tuvalu',
  name: 'Tuvalu',
  flag: '🇹🇻',
  region: 'Oceania',
  capital: 'Funafuti',
  population: '12K',
  language: 'Tuvaluan, English',
  currency: 'AUD',
  visaFree: 127,
  rank: 75,
  dualCitizenship: true,
  investmentMin: 'No data available',
  processingTime: 'No data available',
  taxRate: 'No data available',
  description: 'Tuvalu passport holders have limited travel freedom. Citizenship is primarily via birth or descent; no formal CBI exists.',
  bestFor: ['Expats', 'Investors', 'Remote lifestyle seekers', 'Special projects']
},
{
  id: 'vanuatu',
  name: 'Vanuatu',
  flag: '🇻🇺',
  region: 'Oceania',
  capital: 'Port Vila',
  population: '307K',
  language: 'Bislama, English, French',
  currency: 'VUV',
  visaFree: 130,
  rank: 74,
  dualCitizenship: true,
  investmentMin: 130000,
  processingTime: '3-6 months',
  taxRate: 'Favorable',
  description: 'Vanuatu offers one of the fastest citizenship-by-investment programs in the world with Caribbean-like benefits for investors.',
  bestFor: ['Investors', 'High-net-worth individuals', 'Expats seeking tax advantages', 'Families seeking Pacific residence']
},
    {
  id: 'antigua-and-barbuda',
  name: 'Antigua and Barbuda',
  flag: '🇦🇬',
  region: 'Caribbean',
  capital: 'St. John’s',
  population: '99K',
  language: 'English',
  currency: 'XCD',
  visaFree: 155,
  rank: 40,
  dualCitizenship: true,
  investmentMin: 200000,
  processingTime: '3-6 months',
  taxRate: 'Favorable',
  description: 'Antigua and Barbuda offers a well-established citizenship-by-investment program with attractive Caribbean benefits.',
  bestFor: ['Investors', 'Retirees', 'Families seeking safe Caribbean residence', 'Business owners']
},
{
  id: 'st-kitts-and-nevis',
  name: 'Saint Kitts and Nevis',
  flag: '🇰🇳',
  region: 'Caribbean',
  capital: 'Basseterre',
  population: '53K',
  language: 'English',
  currency: 'XCD',
  visaFree: 156,
  rank: 39,
  dualCitizenship: true,
  investmentMin: 150000,
  processingTime: '3-6 months',
  taxRate: 'Favorable',
  description: 'Saint Kitts and Nevis is famous for its CBI program, offering one of the fastest paths to citizenship in the Caribbean.',
  bestFor: ['Investors', 'High-net-worth individuals', 'Families seeking fast citizenship', 'Caribbean lifestyle seekers']
},
{
  id: 'dominica',
  name: 'Dominica',
  flag: '🇩🇲',
  region: 'Caribbean',
  capital: 'Roseau',
  population: '73K',
  language: 'English',
  currency: 'XCD',
  visaFree: 144,
  rank: 54,
  dualCitizenship: true,
  investmentMin: 100000,
  processingTime: '3-6 months',
  taxRate: 'Favorable',
  description: 'Dominica offers one of the most affordable and efficient citizenship-by-investment programs in the Caribbean.',
  bestFor: ['Investors', 'Retirees', 'Families', 'Expats seeking Caribbean residence']
},
{
  id: 'turkey',
  name: 'Türkiye',
  flag: '🇹🇷',
  region: 'Middle East / Europe',
  capital: 'Ankara',
  population: '86.0M',
  language: 'Turkish',
  currency: 'TRY',
  visaFree: 110,
  rank: 87,
  dualCitizenship: true,
  investmentMin: 400000,
  processingTime: '3-6 months',
  taxRate: 'Moderate',
  description: 'Türkiye offers a citizenship-by-investment program focused on real estate and business investment, providing strategic access to Europe and Asia.',
  bestFor: ['Investors', 'Entrepreneurs', 'Families seeking strategic residence', 'Business professionals']
}
];

  const country = countries.find(c => c.id === id);
  
  console.log('Looking for country with id:', id);
  console.log('Found country:', country);
  console.log('Available country IDs:', countries.map(c => c.id));
  
  if (!country) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4 text-[#0F1B2D]">Country Not Found</h1>
          <p className="text-xl text-[#4A5568] mb-8">
            We don't have detailed information for this country yet.
          </p>
          <Link
            to="/countries"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Countries
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="relative bg-[#0F1B2D] text-white py-12 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-center bg-no-repeat bg-cover pointer-events-none"
          role="img"
          aria-label={country.heroImageDescription || `${country.name} scenic view`}
          style={{
            backgroundImage: `url('${country.heroImage || veniceImage}')`,
          }}
        />
        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black opacity-10 pointer-events-none" />
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/countries"
            className="inline-flex items-center gap-2 text-[#0E7C66] hover:text-[#C6A84E] mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Countries
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">{country.flag}</span>
            <div>
              <h1 className="text-5xl mb-2">{country.name}</h1>
              <p className="text-xl text-gray-300">{country.region}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{country.capital}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{country.population}</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>Rank #{country.rank}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="border-b border-[#0F1B2D]/10 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6">
              <Plane className="w-8 h-8 text-[#1F4E8C] mb-2" />
              <div className="text-3xl mb-1 text-[#0F1B2D]" style={{ fontWeight: 700 }}>
                {country.visaFree}
              </div>
              <div className="text-sm text-[#4A5568]">Visa-Free Countries</div>
            </div>
            <div className="bg-white rounded-lg p-6">
              <DollarSign className="w-8 h-8 text-[#0E7C66] mb-2" />
              <div className="text-3xl mb-1 text-[#0F1B2D]" style={{ fontWeight: 700 }}>
                ${(country.investmentMin / 1000).toFixed(0)}k
              </div>
              <div className="text-sm text-[#4A5568]">From</div>
            </div>
            <div className="bg-white rounded-lg p-6">
              <Clock className="w-8 h-8 text-[#C6A84E] mb-2" />
              <div className="text-2xl mb-1 text-[#0F1B2D]" style={{ fontWeight: 700 }}>
                {country.processingTime}
              </div>
              <div className="text-sm text-[#4A5568]">Processing Time</div>
            </div>
            <div className="bg-white rounded-lg p-6">
              <Shield className="w-8 h-8 text-[#1F4E8C] mb-2" />
              <div className="text-2xl mb-1 text-[#0F1B2D]" style={{ fontWeight: 700 }}>
                {country.dualCitizenship ? 'Yes' : 'No'}
              </div>
              <div className="text-sm text-[#4A5568]">Dual Citizenship</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-3xl mb-4 text-[#0F1B2D]">Overview</h2>
              <p className="text-lg text-[#4A5568] leading-relaxed mb-6">
                {country.description}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#F4F1EA] rounded-lg">
                  <div className="text-sm text-[#4A5568] mb-1">Language</div>
                  <div className="text-lg text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                    {country.language}
                  </div>
                </div>
                <div className="p-4 bg-[#F4F1EA] rounded-lg">
                  <div className="text-sm text-[#4A5568] mb-1">Currency</div>
                  <div className="text-lg text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                    {country.currency}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Who This Is Best For */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-3xl mb-6 text-[#0F1B2D]">Who This Is Best For</h2>
              <div className="space-y-3">
                {country.bestFor.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-[#F4F1EA] rounded-lg">
                    <CheckCircle className="w-5 h-5 text-[#0E7C66] flex-shrink-0 mt-0.5" />
                    <span className="text-[#0F1B2D]">{item}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Eligibility Pathways */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl mb-6 text-[#0F1B2D]">Eligibility Pathways</h2>
              <div className="space-y-4">
                <div className="border border-[#0F1B2D]/10 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F4E8C] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <DollarSign className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl mb-2 text-[#0F1B2D]">Golden Visa (Investment)</h3>
                      <p className="text-[#4A5568] mb-4">
                        Invest €280,000+ in property, business, or investment funds to qualify for residency 
                        leading to citizenship.
                      </p>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-[#4A5568]">Min. Investment:</span>
                          <span className="ml-2 text-[#0F1B2D]" style={{ fontWeight: 600 }}>€280,000</span>
                        </div>
                        <div>
                          <span className="text-[#4A5568]">Timeline:</span>
                          <span className="ml-2 text-[#0F1B2D]" style={{ fontWeight: 600 }}>5+ years</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border border-[#0F1B2D]/10 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#0E7C66] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl mb-2 text-[#0F1B2D]">Ancestry / Descent</h3>
                      <p className="text-[#4A5568] mb-4">
                        If you have Portuguese ancestors (parents, grandparents, or in some cases great-grandparents), 
                        you may be eligible for citizenship by descent.
                      </p>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-[#4A5568]">Generation Limit:</span>
                          <span className="ml-2 text-[#0F1B2D]" style={{ fontWeight: 600 }}>3rd generation</span>
                        </div>
                        <div>
                          <span className="text-[#4A5568]">Timeline:</span>
                          <span className="ml-2 text-[#0F1B2D]" style={{ fontWeight: 600 }}>12-24 months</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border border-[#0F1B2D]/10 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#C6A84E] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <Home className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl mb-2 text-[#0F1B2D]">Naturalization</h3>
                      <p className="text-[#4A5568] mb-4">
                        Live in Portugal legally for 5 years, demonstrate language proficiency, and apply for citizenship.
                      </p>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-[#4A5568]">Residency Required:</span>
                          <span className="ml-2 text-[#0F1B2D]" style={{ fontWeight: 600 }}>5 years</span>
                        </div>
                        <div>
                          <span className="text-[#4A5568]">Language Test:</span>
                          <span className="ml-2 text-[#0F1B2D]" style={{ fontWeight: 600 }}>A2 Portuguese</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Dual Citizenship Rules */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-3xl mb-6 text-[#0F1B2D]">Dual Citizenship Rules</h2>
              <div className="bg-[#0E7C66]/10 border border-[#0E7C66] rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-[#0E7C66] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg mb-2 text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                      Dual Citizenship Allowed
                    </h3>
                    <p className="text-[#4A5568]">
                      Portugal allows dual (and multiple) citizenship. You do not need to renounce your current 
                      citizenship(s) when becoming Portuguese. Portugal also recognizes the right of Portuguese 
                      citizens to hold other nationalities.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Estimated Costs */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-3xl mb-6 text-[#0F1B2D]">Estimated Costs</h2>
              <div className="bg-[#F4F1EA] rounded-lg p-6">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-[#4A5568]">Investment Minimum</span>
                    <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>€280,000+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4A5568]">Government Fees</span>
                    <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>€5,000 - €10,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4A5568]">Legal & Agency Fees</span>
                    <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>€15,000 - €30,000</span>
                  </div>
                  <div className="pt-4 border-t border-[#0F1B2D]/10">
                    <div className="flex justify-between">
                      <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>Total Estimated Range</span>
                      <span className="text-[#1F4E8C] text-xl" style={{ fontWeight: 700 }}>€300,000 - €325,000</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#4A5568] mt-4">
                  *Estimates only. Actual costs vary by pathway and individual circumstances.
                </p>
              </div>
            </motion.section>

            {/* Work With a Trusted Partner - Main Conversion Section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-[#0F1B2D] to-[#1F4E8C] text-white rounded-2xl p-10"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-[#C6A84E] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Star className="w-8 h-8 text-[#0F1B2D]" />
                </div>
                <div>
                  <h2 className="text-3xl mb-3">Work With a Trusted Partner</h2>
                  <p className="text-xl text-gray-300">
                    Citizenship Atlas partners with experienced agencies who specialize in Portugal's citizenship programs.
                  </p>
                </div>
              </div>
              
              <div className="mb-6 space-y-3">
                {[
                  'Expert guidance through the entire application process',
                  'Document preparation and submission support',
                  'Direct government liaison and follow-up',
                  'Transparent pricing with no hidden fees'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0E7C66]" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <button className="w-full px-8 py-5 bg-[#0E7C66] text-white rounded-lg hover:bg-[#C6A84E] hover:text-[#0F1B2D] transition-all shadow-lg text-xl mb-4" style={{ fontWeight: 600 }}>
                Get Matched With an Agency
              </button>

              <p className="text-sm text-gray-400 text-center">
                Citizenship Atlas is not a law firm and does not provide legal advice.
              </p>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Quick CTA Card */}
              <div className="bg-[#0F1B2D] text-white rounded-xl p-6">
                <h3 className="text-xl mb-4">Ready to Start?</h3>
                <p className="text-gray-300 mb-6">
                  Connect with a vetted agency that specializes in {country.name}.
                </p>
                <button className="block w-full text-center px-6 py-3 bg-[#0E7C66] text-white rounded-lg hover:bg-[#1F4E8C] transition-colors mb-3" style={{ fontWeight: 600 }}>
                  Get Matched
                </button>
                <p className="text-xs text-gray-400 text-center">
                  Free consultation. No obligation.
                </p>
              </div>

              {/* Tax Information */}
              <div className="border border-[#0F1B2D]/10 rounded-xl p-6">
                <h3 className="text-lg mb-4 text-[#0F1B2D]">Tax Environment</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-[#4A5568] mb-1">Personal Income Tax</div>
                    <div className="text-lg text-[#0F1B2D]" style={{ fontWeight: 600 }}>14.5% - 48%</div>
                  </div>
                  <div>
                    <div className="text-sm text-[#4A5568] mb-1">NHR Program</div>
                    <div className="text-sm text-[#0F1B2D]">
                      Non-Habitual Resident regime offers significant tax benefits for 10 years
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-[#4A5568] mb-1">Tax Residency</div>
                    <div className="text-sm text-[#0F1B2D]">
                      183+ days per year
                    </div>
                  </div>
                </div>
              </div>

              {/* Quality of Life */}
              <div className="border border-[#0F1B2D]/10 rounded-xl p-6">
                <h3 className="text-lg mb-4 text-[#0F1B2D]">Quality of Life</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#4A5568]">Safety Index</span>
                    <span className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>High</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#4A5568]">Healthcare</span>
                    <span className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>Excellent</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#4A5568]">Climate</span>
                    <span className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>Mediterranean</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#4A5568]">Cost of Living</span>
                    <span className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>Moderate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
