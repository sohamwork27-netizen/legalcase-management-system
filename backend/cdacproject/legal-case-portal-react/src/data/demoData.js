export const demoCases = [
  { id: 'LC-2026-0142', title: 'Sharma vs. Northstar Developers', client: 'Aarav Sharma', type: 'Property dispute', court: 'District Civil Court', nextHearing: '18 Dec 2026', status: 'Hearing scheduled', lawyer: 'Adv. Meera Kapoor' },
  { id: 'LC-2026-0138', title: 'Patel Family Trust', client: 'Nisha Patel', type: 'Family law', court: 'Family Court, Pune', nextHearing: '22 Dec 2026', status: 'In progress', lawyer: 'Adv. Rohan Desai' },
  { id: 'LC-2026-0121', title: 'Verma vs. Verma', client: 'Kunal Verma', type: 'Civil litigation', court: 'Pune District Court', nextHearing: '04 Jan 2027', status: 'Documents pending', lawyer: 'Adv. Meera Kapoor' },
  { id: 'LC-2026-0109', title: 'Brightline Technologies Contract', client: 'Brightline Technologies', type: 'Commercial', court: 'Commercial Court', nextHearing: '09 Jan 2027', status: 'In progress', lawyer: 'Adv. Sana Khan' },
  { id: 'LC-2026-0096', title: 'Estate of R. Kulkarni', client: 'Anaya Kulkarni', type: 'Succession', court: 'Civil Court, Pune', nextHearing: '—', status: 'Closed', lawyer: 'Adv. Rohan Desai' },
];

export const demoHearings = [
  { id: 1, caseId: 'LC-2026-0142', caseTitle: 'Sharma vs. Northstar Developers', date: '18 Dec 2026', time: '10:30 AM', court: 'District Civil Court, Pune', note: 'Submit the updated property valuation and witness affidavit.', status: 'Upcoming' },
  { id: 2, caseId: 'LC-2026-0138', caseTitle: 'Patel Family Trust', date: '22 Dec 2026', time: '12:00 PM', court: 'Family Court, Pune', note: 'Mediation follow-up. Client to bring signed settlement draft.', status: 'Upcoming' },
  { id: 3, caseId: 'LC-2026-0121', caseTitle: 'Verma vs. Verma', date: '04 Jan 2027', time: '11:15 AM', court: 'Pune District Court', note: 'Awaiting certified copies from the registry.', status: 'Upcoming' },
];

export const demoInvoices = [
  { id: 'INV-2026-081', client: 'Aarav Sharma', matter: 'Sharma vs. Northstar Developers', issueDate: '02 Dec 2026', dueDate: '16 Dec 2026', amount: '₹18,500', status: 'Due' },
  { id: 'INV-2026-078', client: 'Nisha Patel', matter: 'Patel Family Trust', issueDate: '25 Nov 2026', dueDate: '09 Dec 2026', amount: '₹12,000', status: 'Overdue' },
  { id: 'INV-2026-074', client: 'Brightline Technologies', matter: 'Contract review', issueDate: '18 Nov 2026', dueDate: '02 Dec 2026', amount: '₹32,000', status: 'Paid' },
  { id: 'INV-2026-069', client: 'Kunal Verma', matter: 'Verma vs. Verma', issueDate: '10 Nov 2026', dueDate: '24 Nov 2026', amount: '₹9,500', status: 'Paid' },
];

export const demoMessages = [
  { id: 1, initials: 'AS', name: 'Aarav Sharma', subject: 'Updated property documents', preview: 'I have attached the revised property papers...', time: '10:42 AM', unread: true, color: 'bg-emerald-100 text-emerald-800', messages: ['Hello, I have attached the revised property papers for the upcoming hearing.', 'Please let me know if you need any additional documents.'] },
  { id: 2, initials: 'NP', name: 'Nisha Patel', subject: 'Mediation meeting', preview: 'Can we schedule a quick call before...', time: 'Yesterday', unread: true, color: 'bg-violet-100 text-violet-800', messages: ['Can we schedule a quick call before the mediation meeting next week?'] },
  { id: 3, initials: 'RK', name: 'Registry Office', subject: 'Certified copy request', preview: 'Your request has been received...', time: 'Tue', unread: false, color: 'bg-amber-100 text-amber-800', messages: ['Your request for certified copies has been received. We will notify you when they are ready.'] },
  { id: 4, initials: 'SK', name: 'Adv. Sana Khan', subject: 'Contract review notes', preview: 'I have reviewed clause 8 and added...', time: 'Mon', unread: false, color: 'bg-sky-100 text-sky-800', messages: ['I have reviewed clause 8 and added comments to the shared draft.'] },
];
