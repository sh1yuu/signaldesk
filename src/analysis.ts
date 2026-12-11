import type { Analysis, Feedback, Theme } from './types';
import type { Language } from './i18n';
export function extractModelJson(raw: unknown): unknown {
  if (!raw || typeof raw !== 'object' || !('response' in raw)) throw new Error('Missing model response.');
  const response = raw.response;
  if (response && typeof response === 'object') return response;
  if (typeof response !== 'string') throw new Error('Invalid model response.');
  return JSON.parse(response.trim().replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, ''));
}
export function parseFeedback(text: string): Feedback[] {
  return text.split(/\r?\n/).map(line => line.trim()).filter(Boolean).map((line, i) => ({ id: `F${String(i + 1).padStart(2, '0')}`, text: line, source: 'Pasted note' }));
}
export function validateAnalysis(raw: unknown, feedback: Feedback[]): Analysis {
  if (!raw || typeof raw !== 'object') throw new Error('The analysis format was invalid. Please try again.');
  const value = raw as Record<string, unknown>;
  if (typeof value.summary !== 'string' || value.summary.length > 800 || !Array.isArray(value.themes) || !value.themes.length || value.themes.length > 6) throw new Error('The analysis was incomplete. Please try again.');
  const ids = new Set(feedback.map(f => f.id));
  const themes: Theme[] = value.themes.map((item: unknown) => {
    if (!item || typeof item !== 'object') throw new Error('Invalid theme.');
    const t = item as Record<string, unknown>;
    if (typeof t.title !== 'string' || !t.title.trim() || t.title.length > 160 || typeof t.summary !== 'string' || t.summary.length > 600 || typeof t.action !== 'string' || !t.action.trim() || t.action.length > 250 || (typeof t.category !== 'string' || !['Friction', 'Request', 'Delight'].includes(t.category)) || !Array.isArray(t.evidence) || !t.evidence.length || t.evidence.some(id => typeof id !== 'string' || !ids.has(id))) throw new Error('The AI returned a theme without valid source references. Please try again.');
    const evidence = [...new Set(t.evidence as string[])];
    return { id: `theme:${JSON.stringify([t.title, t.action, [...evidence].sort()])}`, title: t.title, summary: t.summary, action: t.action, category: t.category as Theme['category'], evidence };
  });
  return { summary: value.summary, themes, mode: 'live' };
}
export function makeReport(analysis: Analysis, feedback: Feedback[], language: Language = 'en'): string {
  const ru = language === 'ru';
  const provenance = analysis.mode === 'sample'
    ? ru ? 'Сохранённый AI-пример · перевод. Все демонстрационные отзывы вымышлены.' : 'Saved AI example. All sample feedback is fictional.'
    : ru ? 'Черновик, созданный AI. Проверьте выводы по исходным отзывам.' : 'AI-generated draft. Review against the original feedback.';
  return `# Signaldesk — ${ru ? 'бриф по отзывам' : 'feedback brief'}\n\n${provenance}\n\n${analysis.summary}\n\n${analysis.themes.map(t => `## ${t.title}\n${t.summary}\n\n${ru ? 'Возможный следующий шаг' : 'Suggested next step'}: ${t.action}\n\n${t.evidence.map(id => `- [${id}] ${feedback.find(f => f.id === id)?.text ?? (ru ? 'Источник недоступен' : 'Source unavailable')}`).join('\n')}`).join('\n\n')}\n`;
}
