import { useState } from 'react';
import { Link } from 'react-router';
import { Search, Filter, MapPin, Shield, TrendingUp, Star } from 'lucide-react';
import { motion } from 'motion/react';

const countries = [
  {
  id: 'antigua-barbuda',
  name: 'Antigua and Barbuda',
  flag: '🇦🇬',
  region: 'Caribbean',
  visaFree: 151,
  dualCitizenship: true,
  investmentMin: 100000,
  processingTime: '3-6 months',
  pathways: ['Investment'],
  taxRate: 'No global income tax',
  rank: 28,
  matchScore: 88
},
{
  id: 'st-kitts-nevis',
  name: 'Saint Kitts and Nevis',
  flag: '🇰🇳',
  region: 'Caribbean',
  visaFree: 157,
  dualCitizenship: true,
  investmentMin: 250000,
  processingTime: '3-6 months',
  pathways: ['Investment'],
  taxRate: 'No global income tax',
  rank: 25,
  matchScore: 90
},
{
  id: 'dominica',
  name: 'Dominica',
  flag: '🇩🇲',
  region: 'Caribbean',
  visaFree: 143,
  dualCitizenship: true,
  investmentMin: 100000,
  processingTime: '3-6 months',
  pathways: ['Investment'],
  taxRate: 'No global income tax',
  rank: 32,
  matchScore: 86
},
{
  id: 'grenada',
  name: 'Grenada',
  flag: '🇬🇩',
  region: 'Caribbean',
  visaFree: 148,
  dualCitizenship: true,
  investmentMin: 150000,
  processingTime: '4-8 months',
  pathways: ['Investment'],
  taxRate: 'No global income tax',
  rank: 30,
  matchScore: 87
},
{
  id: 'st-lucia',
  name: 'Saint Lucia',
  flag: '🇱🇨',
  region: 'Caribbean',
  visaFree: 146,
  dualCitizenship: true,
  investmentMin: 100000,
  processingTime: '3-6 months',
  pathways: ['Investment'],
  taxRate: 'No global income tax',
  rank: 31,
  matchScore: 85
},
{
  id: 'malta',
  name: 'Malta',
  flag: '🇲🇹',
  region: 'Europe',
  visaFree: 189,
  dualCitizenship: true,
  investmentMin: 600000,
  processingTime: '12-36 months',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 4,
  matchScore: 93
},
{
  id: 'turkey',
  name: 'Turkey',
  flag: '🇹🇷',
  region: 'Middle East',
  visaFree: 110,
  dualCitizenship: true,
  investmentMin: 400000,
  processingTime: '6-9 months',
  pathways: ['Investment'],
  taxRate: 'Moderate',
  rank: 45,
  matchScore: 82
},
{
  id: 'vanuatu',
  name: 'Vanuatu',
  flag: '🇻🇺',
  region: 'Oceania',
  visaFree: 95,
  dualCitizenship: true,
  investmentMin: 130000,
  processingTime: '2-4 months',
  pathways: ['Investment'],
  taxRate: 'No global income tax',
  rank: 60,
  matchScore: 80
},
{
  id: 'greece',
  name: 'Greece',
  flag: '🇬🇷',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 250000,
  processingTime: '6-18 months',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 6,
  matchScore: 91
},
{
  id: 'spain',
  name: 'Spain',
  flag: '🇪🇸',
  region: 'Europe',
  visaFree: 189,
  dualCitizenship: true,
  investmentMin: 500000,
  processingTime: '12-24 months',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 3,
  matchScore: 92
},
{
  id: 'ireland',
  name: 'Ireland',
  flag: '🇮🇪',
  region: 'Europe',
  visaFree: 189,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '6-24 months',
  pathways: ['Ancestry', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 3,
  matchScore: 94
},
{
  id: 'italy',
  name: 'Italy',
  flag: '🇮🇹',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '12-36 months',
  pathways: ['Ancestry', 'Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 7,
  matchScore: 95
},
{
  id: 'poland',
  name: 'Poland',
  flag: '🇵🇱',
  region: 'Europe',
  visaFree: 187,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '12-24 months',
  pathways: ['Ancestry', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 10,
  matchScore: 89
},
{
  id: 'germany',
  name: 'Germany',
  flag: '🇩🇪',
  region: 'Europe',
  visaFree: 189,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '24-60 months',
  pathways: ['Ancestry', 'Naturalization'],
  taxRate: 'High',
  rank: 2,
  matchScore: 93
},
{
  id: 'argentina',
  name: 'Argentina',
  flag: '🇦🇷',
  region: 'South America',
  visaFree: 170,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '24 months',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 18,
  matchScore: 84
},
{
  id: 'paraguay',
  name: 'Paraguay',
  flag: '🇵🇾',
  region: 'South America',
  visaFree: 145,
  dualCitizenship: true,
  investmentMin: 5000,
  processingTime: '24-36 months',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Low',
  rank: 35,
  matchScore: 83
},
  {
  id: 'portugal',
  name: 'Portugal',
  flag: '🇵🇹',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 280000,
  processingTime: '6-12 months',
  pathways: ['Ancestry', 'Investment', 'Naturalization'],
  taxRate: 'Favorable',
  rank: 5,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'spain',
  name: 'Spain',
  flag: '🇪🇸',
  region: 'Europe',
  visaFree: 189,
  dualCitizenship: true,
  investmentMin: 500000,
  processingTime: '12-24 months',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 3,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'greece',
  name: 'Greece',
  flag: '🇬🇷',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 250000,
  processingTime: '6-18 months',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 6,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'italy',
  name: 'Italy',
  flag: '🇮🇹',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '12-36 months',
  pathways: ['Ancestry', 'Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 7,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'ireland',
  name: 'Ireland',
  flag: '🇮🇪',
  region: 'Europe',
  visaFree: 189,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '6-24 months',
  pathways: ['Ancestry', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 3,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'germany',
  name: 'Germany',
  flag: '🇩🇪',
  region: 'Europe',
  visaFree: 189,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '24-60 months',
  pathways: ['Ancestry', 'Naturalization'],
  taxRate: 'High',
  rank: 2,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'france',
  name: 'France',
  flag: '🇫🇷',
  region: 'Europe',
  visaFree: 189,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '5 years',
  pathways: ['Naturalization'],
  taxRate: 'High',
  rank: 4,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'netherlands',
  name: 'Netherlands',
  flag: '🇳🇱',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: false,
  investmentMin: 1250000,
  processingTime: '5 years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 8,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'belgium',
  name: 'Belgium',
  flag: '🇧🇪',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '5 years',
  pathways: ['Naturalization'],
  taxRate: 'High',
  rank: 9,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'switzerland',
  name: 'Switzerland',
  flag: '🇨🇭',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '10 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 11,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'malta',
  name: 'Malta',
  flag: '🇲🇹',
  region: 'Europe',
  visaFree: 189,
  dualCitizenship: true,
  investmentMin: 600000,
  processingTime: '12-36 months',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 4,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'cyprus',
  name: 'Cyprus',
  flag: '🇨🇾',
  region: 'Europe',
  visaFree: 176,
  dualCitizenship: true,
  investmentMin: 300000,
  processingTime: '6-24 months',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Favorable',
  rank: 15,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'turkey',
  name: 'Turkey',
  flag: '🇹🇷',
  region: 'Middle East',
  visaFree: 110,
  dualCitizenship: true,
  investmentMin: 400000,
  processingTime: '6-9 months',
  pathways: ['Investment'],
  taxRate: 'Moderate',
  rank: 45,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'united-arab-emirates',
  name: 'United Arab Emirates',
  flag: '🇦🇪',
  region: 'Middle East',
  visaFree: 179,
  dualCitizenship: false,
  investmentMin: 545000,
  processingTime: '6-12 months',
  pathways: ['Residency'],
  taxRate: 'No income tax',
  rank: 12,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'canada',
  name: 'Canada',
  flag: '🇨🇦',
  region: 'North America',
  visaFree: 187,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '3-5 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 7,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'australia',
  name: 'Australia',
  flag: '🇦🇺',
  region: 'Oceania',
  visaFree: 185,
  dualCitizenship: true,
  investmentMin: 1500000,
  processingTime: '4-6 years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 10,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'new-zealand',
  name: 'New Zealand',
  flag: '🇳🇿',
  region: 'Oceania',
  visaFree: 185,
  dualCitizenship: true,
  investmentMin: 3000000,
  processingTime: '5 years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 13,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'argentina',
  name: 'Argentina',
  flag: '🇦🇷',
  region: 'South America',
  visaFree: 170,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '2 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 18,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'brazil',
  name: 'Brazil',
  flag: '🇧🇷',
  region: 'South America',
  visaFree: 170,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '4 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 19,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'uruguay',
  name: 'Uruguay',
  flag: '🇺🇾',
  region: 'South America',
  visaFree: 155,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '3-5 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 27,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
  {
  id: 'andorra',
  name: 'Andorra',
  flag: '🇦🇩',
  region: 'Europe',
  visaFree: 172,
  dualCitizenship: false,
  investmentMin: 400000,
  processingTime: '10-20 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Low',
  rank: 30,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'monaco',
  name: 'Monaco',
  flag: '🇲🇨',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: false,
  investmentMin: 500000,
  processingTime: '10 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'No income tax',
  rank: 20,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'san-marino',
  name: 'San Marino',
  flag: '🇸🇲',
  region: 'Europe',
  visaFree: 170,
  dualCitizenship: 'limited',
  investmentMin: 0,
  processingTime: '30 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 50,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'liechtenstein',
  name: 'Liechtenstein',
  flag: '🇱🇮',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: 'limited',
  investmentMin: 0,
  processingTime: '30 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Low',
  rank: 22,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'luxembourg',
  name: 'Luxembourg',
  flag: '🇱🇺',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '5 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 9,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'denmark',
  name: 'Denmark',
  flag: '🇩🇰',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '9 years',
  pathways: ['Naturalization'],
  taxRate: 'High',
  rank: 8,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'sweden',
  name: 'Sweden',
  flag: '🇸🇪',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '5 years',
  pathways: ['Naturalization'],
  taxRate: 'High',
  rank: 7,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'norway',
  name: 'Norway',
  flag: '🇳🇴',
  region: 'Europe',
  visaFree: 187,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '7 years',
  pathways: ['Naturalization'],
  taxRate: 'High',
  rank: 10,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'finland',
  name: 'Finland',
  flag: '🇫🇮',
  region: 'Europe',
  visaFree: 188,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '5 years',
  pathways: ['Naturalization'],
  taxRate: 'High',
  rank: 6,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'iceland',
  name: 'Iceland',
  flag: '🇮🇸',
  region: 'Europe',
  visaFree: 187,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '7 years',
  pathways: ['Naturalization'],
  taxRate: 'High',
  rank: 11,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'croatia',
  name: 'Croatia',
  flag: '🇭🇷',
  region: 'Europe',
  visaFree: 174,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '8 years',
  pathways: ['Ancestry', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 18,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'slovenia',
  name: 'Slovenia',
  flag: '🇸🇮',
  region: 'Europe',
  visaFree: 181,
  dualCitizenship: 'limited',
  investmentMin: 0,
  processingTime: '10 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 16,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'estonia',
  name: 'Estonia',
  flag: '🇪🇪',
  region: 'Europe',
  visaFree: 181,
  dualCitizenship: false,
  investmentMin: 0,
  processingTime: '8 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 17,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'latvia',
  name: 'Latvia',
  flag: '🇱🇻',
  region: 'Europe',
  visaFree: 181,
  dualCitizenship: 'limited',
  investmentMin: 250000,
  processingTime: '10 years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 19,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'lithuania',
  name: 'Lithuania',
  flag: '🇱🇹',
  region: 'Europe',
  visaFree: 182,
  dualCitizenship: 'limited',
  investmentMin: 0,
  processingTime: '10 years',
  pathways: ['Ancestry', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 18,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},

// ASIA

{
  id: 'japan',
  name: 'Japan',
  flag: '🇯🇵',
  region: 'Asia',
  visaFree: 189,
  dualCitizenship: false,
  investmentMin: 0,
  processingTime: '5 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'High',
  rank: 2,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'south-korea',
  name: 'South Korea',
  flag: '🇰🇷',
  region: 'Asia',
  visaFree: 188,
  dualCitizenship: 'limited',
  investmentMin: 0,
  processingTime: '5 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 3,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'singapore',
  name: 'Singapore',
  flag: '🇸🇬',
  region: 'Asia',
  visaFree: 192,
  dualCitizenship: false,
  investmentMin: 2500000,
  processingTime: '2-3 years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Low',
  rank: 1,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'malaysia',
  name: 'Malaysia',
  flag: '🇲🇾',
  region: 'Asia',
  visaFree: 179,
  dualCitizenship: false,
  investmentMin: 150000,
  processingTime: '5 years',
  pathways: ['Residency'],
  taxRate: 'Low',
  rank: 14,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'thailand',
  name: 'Thailand',
  flag: '🇹🇭',
  region: 'Asia',
  visaFree: 82,
  dualCitizenship: false,
  investmentMin: 300000,
  processingTime: '5+ years',
  pathways: ['Naturalization', 'Investment'],
  taxRate: 'Moderate',
  rank: 68,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'philippines',
  name: 'Philippines',
  flag: '🇵🇭',
  region: 'Asia',
  visaFree: 67,
  dualCitizenship: true,
  investmentMin: 75000,
  processingTime: '10 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 65,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'indonesia',
  name: 'Indonesia',
  flag: '🇮🇩',
  region: 'Asia',
  visaFree: 76,
  dualCitizenship: false,
  investmentMin: 130000,
  processingTime: '5 years',
  pathways: ['Residency'],
  taxRate: 'Moderate',
  rank: 60,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'india',
  name: 'India',
  flag: '🇮🇳',
  region: 'Asia',
  visaFree: 62,
  dualCitizenship: false,
  investmentMin: 0,
  processingTime: '11 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 70,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
  {
  id: 'indonesia',
  name: 'Indonesia',
  flag: '🇮🇩',
  region: 'Asia',
  visaFree: 76,
  dualCitizenship: false,
  investmentMin: 130000,
  processingTime: '3-5 years',
  pathways: ['Naturalization', 'Marriage'],
  taxRate: 'Moderate',
  rank: 78,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'malaysia',
  name: 'Malaysia',
  flag: '🇲🇾',
  region: 'Asia',
  visaFree: 181,
  dualCitizenship: false,
  investmentMin: 125000,
  processingTime: '5-10 years',
  pathways: ['Naturalization', 'MM2H'],
  taxRate: 'Low',
  rank: 12,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'philippines',
  name: 'Philippines',
  flag: '🇵🇭',
  region: 'Asia',
  visaFree: 67,
  dualCitizenship: true,
  investmentMin: 75000,
  processingTime: '5-10 years',
  pathways: ['Naturalization', 'Marriage'],
  taxRate: 'Moderate',
  rank: 80,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'thailand',
  name: 'Thailand',
  flag: '🇹🇭',
  region: 'Asia',
  visaFree: 82,
  dualCitizenship: 'technically false',
  investmentMin: 300000,
  processingTime: '5+ years',
  pathways: ['Naturalization', 'Investment'],
  taxRate: 'Moderate',
  rank: 68,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'vietnam',
  name: 'Vietnam',
  flag: '🇻🇳',
  region: 'Asia',
  visaFree: 55,
  dualCitizenship: 'limited',
  investmentMin: 100000,
  processingTime: '5 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 90,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},{
  id: 'botswana',
  name: 'Botswana',
  flag: '🇧🇼',
  region: 'Africa',
  visaFree: 85,
  dualCitizenship: false,
  investmentMin: 250000,
  processingTime: '5 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 65,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'mauritius',
  name: 'Mauritius',
  flag: '🇲🇺',
  region: 'Africa',
  visaFree: 150,
  dualCitizenship: true,
  investmentMin: 375000,
  processingTime: '3-5 years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Low',
  rank: 32,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'namibia',
  name: 'Namibia',
  flag: '🇳🇦',
  region: 'Africa',
  visaFree: 79,
  dualCitizenship: false,
  investmentMin: 200000,
  processingTime: '5 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 72,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'seychelles',
  name: 'Seychelles',
  flag: '🇸🇨',
  region: 'Africa',
  visaFree: 156,
  dualCitizenship: 'limited',
  investmentMin: 500000,
  processingTime: '5 years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Low',
  rank: 28,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'south-africa',
  name: 'South Africa',
  flag: '🇿🇦',
  region: 'Africa',
  visaFree: 106,
  dualCitizenship: true,
  investmentMin: 200000,
  processingTime: '5 years',
  pathways: ['Naturalization', 'Investment'],
  taxRate: 'Moderate',
  rank: 52,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
  {
  id: 'bolivia',
  name: 'Bolivia',
  flag: '🇧🇴',
  region: 'Americas',
  visaFree: 79,
  dualCitizenship: true,
  investmentMin: 50000,
  processingTime: '3 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 74,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'ecuador',
  name: 'Ecuador',
  flag: '🇪🇨',
  region: 'Americas',
  visaFree: 92,
  dualCitizenship: true,
  investmentMin: 42500,
  processingTime: '3 years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Moderate',
  rank: 66,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'el-salvador',
  name: 'El Salvador',
  flag: '🇸🇻',
  region: 'Americas',
  visaFree: 134,
  dualCitizenship: true,
  investmentMin: 1000000,
  processingTime: '3-5 years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Low',
  rank: 38,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'paraguay',
  name: 'Paraguay',
  flag: '🇵🇾',
  region: 'Americas',
  visaFree: 144,
  dualCitizenship: true,
  investmentMin: 70000,
  processingTime: '3 years',
  pathways: ['Naturalization'],
  taxRate: 'Low',
  rank: 35,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'uruguay',
  name: 'Uruguay',
  flag: '🇺🇾',
  region: 'Americas',
  visaFree: 153,
  dualCitizenship: true,
  investmentMin: 0,
  processingTime: '3-5 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 29,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
  {
  id: 'andorra',
  name: 'Andorra',
  flag: '🇦🇩',
  region: 'Europe',
  visaFree: 172,
  dualCitizenship: false,
  investmentMin: 400000,
  processingTime: '10+ years',
  pathways: ['Investment', 'Naturalization'],
  taxRate: 'Low',
  rank: 18,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'monaco',
  name: 'Monaco',
  flag: '🇲🇨',
  region: 'Europe',
  visaFree: 180,
  dualCitizenship: 'limited',
  investmentMin: 500000,
  processingTime: '10 years',
  pathways: ['Residency', 'Naturalization'],
  taxRate: 'Very Low',
  rank: 14,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'san-marino',
  name: 'San Marino',
  flag: '🇸🇲',
  region: 'Europe',
  visaFree: 172,
  dualCitizenship: 'limited',
  investmentMin: 250000,
  processingTime: '10 years',
  pathways: ['Naturalization'],
  taxRate: 'Moderate',
  rank: 20,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'vatican-city',
  name: 'Vatican City',
  flag: '🇻🇦',
  region: 'Europe',
  visaFree: 0,
  dualCitizenship: false,
  investmentMin: 0,
  processingTime: 'Special appointment only',
  pathways: ['Appointment'],
  taxRate: 'NA',
  rank: 999,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
},
{
  id: 'st-kitts-nevis',
  name: 'St. Kitts & Nevis',
  flag: '🇰🇳',
  region: 'Caribbean',
  visaFree: 157,
  dualCitizenship: true,
  investmentMin: 250000,
  processingTime: '3-6 months',
  pathways: ['Investment'],
  taxRate: 'Low',
  rank: 27,
  affiliatePartner: 'NA',
  commissionTier: 'NA'
}

];

export function CountriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [dualOnly, setDualOnly] = useState(false);
  const [selectedPathway, setSelectedPathway] = useState<string>('all');

  const filteredCountries = countries.filter(country => {
    const matchesSearch = country.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || country.region === selectedRegion;
    const matchesDual = !dualOnly || country.dualCitizenship;
    const matchesPathway = selectedPathway === 'all' || country.pathways.some(p => p.toLowerCase().includes(selectedPathway.toLowerCase()));
    return matchesSearch && matchesRegion && matchesDual && matchesPathway;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#0F1B2D] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Explore Countries</h1>
          <p className="text-xl text-gray-300">
            Search and compare citizenship opportunities across 190+ countries.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-[#0F1B2D]/10 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4A5568]" />
              <input
                type="text"
                placeholder="Search countries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-[#0F1B2D]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4E8C]"
              />
            </div>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-3 bg-white border border-[#0F1B2D]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4E8C]"
            >
              <option value="all">All Regions</option>
              <option value="Europe">Europe</option>
              <option value="Americas">Americas</option>
              <option value="Asia Pacific">Asia Pacific</option>
              <option value="Middle East">Middle East</option>
              <option value="Caribbean">Caribbean</option>
              <option value="Africa">Africa</option>
            </select>
            <select
              value={selectedPathway}
              onChange={(e) => setSelectedPathway(e.target.value)}
              className="px-4 py-3 bg-white border border-[#0F1B2D]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4E8C]"
            >
              <option value="all">All Pathways</option>
              <option value="ancestry">Ancestry</option>
              <option value="investment">Investment</option>
              <option value="naturalization">Naturalization</option>
              <option value="business">Business</option>
            </select>
            <label className="flex items-center gap-2 px-4 py-3 bg-white border border-[#0F1B2D]/20 rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={dualOnly}
                onChange={(e) => setDualOnly(e.target.checked)}
                className="w-4 h-4 text-[#1F4E8C] rounded focus:ring-[#1F4E8C]"
              />
              <span className="text-sm">Dual Only</span>
            </label>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-[#0F1B2D]/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2 text-[#1F4E8C]" style={{ fontWeight: 700 }}>
                {filteredCountries.length}
              </div>
              <div className="text-sm text-[#4A5568]">Countries Found</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2 text-[#0E7C66]" style={{ fontWeight: 700 }}>
                {filteredCountries.filter(c => c.dualCitizenship).length}
              </div>
              <div className="text-sm text-[#4A5568]">Allow Dual Citizenship</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2 text-[#C6A84E]" style={{ fontWeight: 700 }}>
                $250k
              </div>
              <div className="text-sm text-[#4A5568]">Lowest Investment</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2 text-[#1F4E8C]" style={{ fontWeight: 700 }}>
                192
              </div>
              <div className="text-sm text-[#4A5568]">Max Visa-Free</div>
            </div>
          </div>
        </div>
      </section>

      {/* Country Grid */}
      <section className="py-12 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCountries.map((country, index) => (
              <motion.div
                key={country.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className="bg-white border border-[#0F1B2D]/10 rounded-xl p-6 hover:border-[#1F4E8C] hover:shadow-xl transition-all h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{country.flag}</span>
                      <div>
                        <h3 className="text-xl text-[#0F1B2D]">{country.name}</h3>
                        <p className="text-sm text-[#4A5568]">{country.region}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <div className="px-3 py-1 bg-[#F4F1EA] rounded-full text-sm" style={{ fontWeight: 600 }}>
                        #{country.rank}
                      </div>
                      
                    </div>
                  </div>

                  <div className="space-y-3 mb-4 flex-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#4A5568]">Visa-Free Access</span>
                      <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                        {country.visaFree} countries
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#4A5568]">Dual Citizenship</span>
                      <span className={country.dualCitizenship ? 'text-[#0E7C66]' : 'text-[#4A5568]'} style={{ fontWeight: 600 }}>
                        {country.dualCitizenship ? 'Allowed' : 'Not Allowed'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#4A5568]">Investment From</span>
                      <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                        ${(country.investmentMin / 1000).toFixed(0)}k
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#4A5568]">Processing Time</span>
                      <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                        {country.processingTime}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {country.pathways.slice(0, 3).map((pathway, i) => (
                        <span key={i} className="px-2 py-1 bg-[#1F4E8C]/10 text-[#1F4E8C] rounded text-xs">
                          {pathway}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#0F1B2D]/10 space-y-2">
                    <Link
                      to={`/country/${country.id}`}
                      className="block w-full text-center px-4 py-3 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-colors"
                      style={{ fontWeight: 600 }}
                    >
                      View Full Details
                    </Link>
                    <button className="w-full text-center px-4 py-2 border-2 border-[#0E7C66] text-[#0E7C66] rounded-lg hover:bg-[#0E7C66] hover:text-white transition-colors text-sm" style={{ fontWeight: 600 }}>
                      Get Matched with Agency
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredCountries.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-[#4A5568]">
                No countries found matching your criteria. Try adjusting your filters.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#0F1B2D] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Not Sure Where to Start?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Connect with a citizenship expert who can help you identify the best pathway for your situation.
          </p>
          <button className="px-8 py-4 bg-[#0E7C66] text-white rounded-lg hover:bg-[#1F4E8C] transition-colors" style={{ fontWeight: 600 }}>
            Get Expert Guidance
          </button>
        </div>
      </section>
    </div>
  );
}