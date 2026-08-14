export type DuesStatus = 'Paid' | 'Due soon' | 'Overdue'
export type Channel = 'SMS' | 'WhatsApp' | 'Email'
export type CampaignStatus = 'Sent' | 'Scheduled' | 'Draft'

export interface Member {
  id: string
  name: string
  phone: string
  email: string
  region: string
  crop: string
  duesStatus: DuesStatus
  amountDue: number
  joined: string
  channels: Channel[]
}

export interface Campaign {
  id: string
  title: string
  type: 'Dues reminder' | 'AGM notice' | 'Recommendation' | 'Announcement'
  status: CampaignStatus
  channels: Channel[]
  audience: string
  recipients: number
  deliveryRate: number
  scheduledAt: string
  message: string
}

export interface Event {
  id: string
  title: string
  date: string
  venue: string
  invited: number
  attending: number
  pending: number
}

export interface Advisory {
  id: string
  title: string
  crop: string
  region: string
  summary: string
  published: string
}

export const members: Member[] = [
  { id: 'MBR-2041', name: 'Amina Diallo', phone: '+233 24 551 3920', email: 'amina.d@example.org', region: 'Northern', crop: 'Maize', duesStatus: 'Paid', amountDue: 0, joined: '12 Feb 2022', channels: ['SMS', 'WhatsApp'] },
  { id: 'MBR-2038', name: 'Kwame Mensah', phone: '+233 55 104 8271', email: 'kwame.m@example.org', region: 'Ashanti', crop: 'Cocoa', duesStatus: 'Overdue', amountDue: 240, joined: '05 Jun 2021', channels: ['SMS', 'Email'] },
  { id: 'MBR-2034', name: 'Fatima Abubakar', phone: '+233 20 773 1134', email: 'fatima.a@example.org', region: 'Upper East', crop: 'Rice', duesStatus: 'Due soon', amountDue: 180, joined: '21 Aug 2023', channels: ['WhatsApp'] },
  { id: 'MBR-2029', name: 'Kofi Owusu', phone: '+233 27 992 4085', email: 'kofi.o@example.org', region: 'Eastern', crop: 'Cassava', duesStatus: 'Paid', amountDue: 0, joined: '18 Jan 2020', channels: ['SMS', 'WhatsApp', 'Email'] },
  { id: 'MBR-2025', name: 'Akosua Boateng', phone: '+233 50 367 2281', email: 'akosua.b@example.org', region: 'Western North', crop: 'Cocoa', duesStatus: 'Overdue', amountDue: 240, joined: '30 Sep 2022', channels: ['SMS'] },
  { id: 'MBR-2017', name: 'Ibrahim Sulemana', phone: '+233 24 185 6629', email: 'ibrahim.s@example.org', region: 'Northern', crop: 'Soybean', duesStatus: 'Due soon', amountDue: 180, joined: '14 Mar 2024', channels: ['SMS', 'WhatsApp'] },
  { id: 'MBR-2012', name: 'Grace Asante', phone: '+233 54 410 3308', email: 'grace.a@example.org', region: 'Bono East', crop: 'Cashew', duesStatus: 'Paid', amountDue: 0, joined: '03 Nov 2021', channels: ['Email', 'WhatsApp'] },
  { id: 'MBR-2008', name: 'Yaw Addo', phone: '+233 59 214 7702', email: 'yaw.a@example.org', region: 'Volta', crop: 'Vegetables', duesStatus: 'Overdue', amountDue: 120, joined: '11 Jul 2023', channels: ['SMS'] },
]

export const campaigns: Campaign[] = [
  { id: 'CMP-1048', title: 'August dues reminder', type: 'Dues reminder', status: 'Sent', channels: ['SMS', 'WhatsApp'], audience: 'Members with overdue dues', recipients: 284, deliveryRate: 96.8, scheduledAt: '12 Aug 2026, 09:00', message: 'Hello {{first_name}}, your union dues of GHS {{amount}} are outstanding. Please pay by 31 August.' },
  { id: 'CMP-1047', title: '2026 Annual General Meeting', type: 'AGM notice', status: 'Sent', channels: ['SMS', 'Email'], audience: 'All active members', recipients: 1248, deliveryRate: 94.2, scheduledAt: '08 Aug 2026, 08:30', message: 'You are invited to our 2026 AGM on 28 August at Tamale Community Hall. Reply YES to attend.' },
  { id: 'CMP-1046', title: 'Fall armyworm field alert', type: 'Recommendation', status: 'Sent', channels: ['WhatsApp'], audience: 'Maize farmers · Northern', recipients: 316, deliveryRate: 98.1, scheduledAt: '03 Aug 2026, 15:15', message: 'Field alert: scout maize plants for fall armyworm. Check whorls early morning and report outbreaks.' },
  { id: 'CMP-1045', title: 'Market price bulletin', type: 'Announcement', status: 'Scheduled', channels: ['SMS', 'WhatsApp'], audience: 'All active members', recipients: 1248, deliveryRate: 0, scheduledAt: '17 Aug 2026, 07:00', message: 'This week’s verified market prices are now available. Contact your regional officer for details.' },
]

export const events: Event[] = [
  { id: 'EVT-26-03', title: '2026 Annual General Meeting', date: '28 Aug 2026 · 09:00', venue: 'Tamale Community Hall', invited: 1248, attending: 687, pending: 411 },
  { id: 'EVT-26-04', title: 'Cocoa quality workshop', date: '12 Sep 2026 · 10:30', venue: 'Kumasi Farmer Centre', invited: 210, attending: 98, pending: 112 },
]

export const advisories: Advisory[] = [
  { id: 'ADV-088', title: 'Early fall armyworm detection', crop: 'Maize', region: 'Northern', summary: 'Scout fields twice weekly from emergence to tasselling. Focus on fresh leaf damage and frass in the whorl.', published: '3 Aug 2026' },
  { id: 'ADV-087', title: 'Black pod prevention before heavy rain', crop: 'Cocoa', region: 'Western North', summary: 'Improve drainage, remove infected pods and maintain recommended canopy spacing before peak rainfall.', published: '29 Jul 2026' },
  { id: 'ADV-086', title: 'Rice water management checklist', crop: 'Rice', region: 'Upper East', summary: 'Maintain shallow flooding during establishment and drain fields 10–14 days before harvest.', published: '24 Jul 2026' },
  { id: 'ADV-085', title: 'Safe grain storage practices', crop: 'All crops', region: 'All regions', summary: 'Dry grain to safe moisture levels, clean storage structures and inspect bags every two weeks.', published: '18 Jul 2026' },
]

export const trendData = [
  { month: 'Mar', sent: 1840, delivered: 1710 },
  { month: 'Apr', sent: 2210, delivered: 2090 },
  { month: 'May', sent: 1980, delivered: 1875 },
  { month: 'Jun', sent: 2650, delivered: 2510 },
  { month: 'Jul', sent: 3040, delivered: 2890 },
  { month: 'Aug', sent: 2894, delivered: 2781 },
]
