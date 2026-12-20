// Analytics tracking utility
// Usage: import { trackEvent } from '@/lib/analytics';

const ANALYTICS_API = '/api/analytics/track';
const SESSION_ID_KEY = 'portfolio_session_id';
const SESSION_STARTED_KEY = 'portfolio_session_started';
let fallbackSessionId: string | null = null;

// Generate or get session ID
function getSessionId(): string {
  if (typeof window === 'undefined') return '';

  try {
    let sessionId = window.sessionStorage.getItem(SESSION_ID_KEY);
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
      window.sessionStorage.setItem(SESSION_ID_KEY, sessionId);
    }
    return sessionId;
  } catch {
    fallbackSessionId ??= `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    return fallbackSessionId;
  }
}

interface EventData {
  [key: string]: any;
}

interface TrackOptions {
  eventData?: EventData;
  language?: string;
}

// Track any event
export async function trackEvent(
  eventType: string, 
  options: TrackOptions = {}
): Promise<boolean> {
  try {
    const sessionId = getSessionId();
    const response = await fetch(ANALYTICS_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        eventType,
        sessionId,
        language: options.language,
        eventData: options.eventData || {}
      }),
      // Don't wait for response to avoid blocking
      keepalive: true
    });
    return response.ok;
  } catch (error) {
    // Silently fail - analytics should not break the app
    console.error('Analytics tracking failed:', error);
    return false;
  }
}

export async function trackPageView(path: string): Promise<void> {
  if (typeof window === 'undefined') return;

  let sessionStarted = false;
  try {
    sessionStarted = window.sessionStorage.getItem(SESSION_STARTED_KEY) === '1';
  } catch {
    // Continue with a session start when browser storage is unavailable.
  }

  const language = document.cookie.match(/(?:^|;\s*)portfolio_locale=(fr|en)(?:;|$)/)?.[1]
    || document.documentElement.lang
    || 'fr';
  const sent = await trackEvent('page_view', {
    language,
    eventData: { path, sessionStart: !sessionStarted },
  });

  if (sent && !sessionStarted) {
    try {
      window.sessionStorage.setItem(SESSION_STARTED_KEY, '1');
    } catch {
      // The in-memory session ID still prevents repeated visitor rows this page load.
    }
  }
}

// Specific tracking functions for each event type
export const trackFirstVisit = (language: string) => 
  trackEvent('first_visit', { language });

export const trackCvDownload = () => 
  trackEvent('cv_download');

export const trackCvPrint = () => 
  trackEvent('cv_print');

export const trackCertificateView = (certificateId: string) => 
  trackEvent('certificate_view', { 
    eventData: { certificateId } 
  });

export const trackCertificateDownload = (certificateId: string) => 
  trackEvent('certificate_download', { 
    eventData: { certificateId } 
  });

export const trackProjectView = (projectId: string, projectTitle: string) => 
  trackEvent('project_view', { 
    eventData: { projectId, projectTitle } 
  });

export const trackProjectGithub = (projectId: string, projectTitle: string) => 
  trackEvent('project_click_github', { 
    eventData: { projectId, projectTitle } 
  });

export const trackProjectDemo = (projectId: string, projectTitle: string) => 
  trackEvent('project_click_demo', { 
    eventData: { projectId, projectTitle } 
  });

export const trackContactSubmit = (formData: EventData) => 
  trackEvent('contact_submit', { 
    eventData: formData 
  });

export const trackGithubVisit = () => 
  trackEvent('github_visit');
