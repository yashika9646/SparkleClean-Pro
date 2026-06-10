/**
 * Utility to send form submissions to the configured email provider.
 * Option A (Primary): Sends directly to Formspree via frontend client fetch (no backend server required).
 * Option B (Fallback): Sends to local Node.js Express SMTP endpoint.
 * Fallback C: Outputs a mock trace in the console log.
 */
export async function sendEmailNotification(data) {
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  // 1. Try direct Formspree submission first if configured with a real Formspree endpoint
  if (formspreeEndpoint && formspreeEndpoint.includes('/f/') && !formspreeEndpoint.includes('YOUR_FORM_ID')) {
    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        console.log('Notification email successfully sent via Formspree API.');
        return { success: true, method: 'formspree' };
      } else {
        console.warn('Formspree API submission rejected with status:', response.status);
      }
    } catch (error) {
      console.error('Failed to submit directly to Formspree:', error);
    }
  }

  // 2. Fallback to local Node.js Express backend if running
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      const result = await response.json();
      console.log('Notification sent via local Express server:', result);
      return result;
    }
  } catch (error) {
    // Local Express server is offline
  }

  // 3. Fallback to developer mock trace logs
  console.log('%c[Lead Form Received (Mock)]', 'color: #00c9a7; font-weight: bold;', data);
  return { success: true, mock: true };
}
