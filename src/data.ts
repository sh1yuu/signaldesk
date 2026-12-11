import type { Analysis, Feedback } from './types';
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
export const sampleAnalysis: Analysis = {
  mode: 'sample',
  summary: 'The product feels fast and calm once people get going. The clearest opportunities are a better first session and getting reports out of the workspace.',
  themes: [
    { id: 'onboarding', title: 'A clearer first five minutes', summary: 'New teammates land in an empty workspace without a clear first step.', category: 'Friction', evidence: ['F01', 'F04', 'F08'], action: 'Prototype a first-project checklist with a sample workspace' },
    { id: 'exports', title: 'Good insights need a way out', summary: 'People need reports in their existing tools, not another account for their manager.', category: 'Request', evidence: ['F03', 'F05', 'F09'], action: 'Add a CSV export to the weekly report' },
    { id: 'navigation', title: 'Settings are playing hide-and-seek', summary: 'Workspace settings are not where people expect to find them.', category: 'Friction', evidence: ['F02', 'F12'], action: 'Test a visible settings entry in the main navigation' },
    { id: 'notifications', title: 'Fewer pings, better signal', summary: 'Too many small updates lead people to turn notifications off entirely.', category: 'Friction', evidence: ['F06', 'F10'], action: 'Explore an opt-in daily notification digest' },
    { id: 'search', title: 'Keep the calm. Keep the speed.', summary: 'Fast search and a simple interface are worth protecting as the product grows.', category: 'Delight', evidence: ['F07', 'F11'], action: 'Keep search speed and simplicity as design constraints' },
  ],
};
