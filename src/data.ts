import type { Analysis, Feedback } from './types';
import example from './example.json';
export const sampleFeedback: Feedback[] = [
  { id: 'F01', text: 'I invited my team but nobody knew what to do after signing up. A quick checklist would help.', source: 'Interview' },
  { id: 'F02', text: 'It took me three tries to find the project settings. Everything else feels really clean.', source: 'Support' },
  { id: 'F03', text: 'We need to export our weekly report as a CSV. Copying rows into a spreadsheet is getting old.', source: 'Survey' },
  { id: 'F04', text: 'The first screen is an empty project. I wish there was a sample to explore before starting my own.', source: 'Interview' },
  { id: 'F05', text: 'Please let me download the report. My manager does not have an account here.', source: 'Support' },
  { id: 'F06', text: 'Notifications arrive for every tiny change. I just want one daily summary.', source: 'Survey' },
  { id: 'F07', text: 'I love how fast search is. Found a note from last month in seconds.', source: 'Interview' },
  { id: 'F08', text: 'Could you add a getting-started guide? I was not sure whether to create a workspace or a project first.', source: 'Support' },
  { id: 'F09', text: 'Our team would use this more if we could export data into our existing reporting workflow.', source: 'Survey' },
  { id: 'F10', text: 'I turned off email alerts because there were too many. Now I miss the important updates.', source: 'Interview' },
  { id: 'F11', text: 'The interface is calm and the search works beautifully. Please keep it simple.', source: 'Survey' },
  { id: 'F12', text: 'I eventually found the settings behind the workspace menu. That was not where I expected them.', source: 'Support' },
];
// Actual Llama 3.3 70B output on the fictional notes above, captured on 2026-12-11.
// Keep it available without inference, credentials or a remaining daily quota.
export const sampleAnalysis = example as Analysis;
