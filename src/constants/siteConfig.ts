export const siteConfig = {
  name: import.meta.env.VITE_APP_NAME || 'Eagle GFS',
  legalName: 'Eagle GFS — Global Facility Solution Pvt. Ltd.',
  groupName: 'Eagle GFS',
  tagline: 'Global Facility Solution Pvt. Ltd.',
  description:
    'Eagle GFS — Global Facility Solution Pvt. Ltd. delivers integrated building maintenance, AMC support, and wholesale commercial material supply from Bengaluru across India.',
  phone: '+91 95389 98799',
  phoneHref: '+919538998799',
  email: 'lingam@eaglegroupsindia.com',
  address:
    '#40, 2nd Floor, Batavia Heritage, 10th Cross Road, Lakkasandra Extension, Wilson Garden, Bengaluru - 560027, Karnataka, India',
  mapsUrl:
    'https://maps.google.com/?q=Batavia+Heritage+10th+Cross+Road+Wilson+Garden+Bengaluru+560027',
  website: 'https://eagle-fms.com/',
  hours: 'Monday – Saturday, 9:30 AM – 6:30 PM',
  serviceArea: 'Bengaluru HQ · Pan-India Commercial & Industrial Support',
} as const;
