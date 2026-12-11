export type Feedback = { id: string; text: string; source: string };
export type Theme = { id: string; title: string; summary: string; category: 'Friction' | 'Request' | 'Delight'; evidence: string[]; action: string };
export type Analysis = { summary: string; themes: Theme[]; mode: 'sample' | 'live' };
export type Action = { id: string; title: string; evidence: string[]; status: 'Next up' | 'In progress' | 'Done' };
