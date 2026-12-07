/* Analityka PostHog (quest Q4.3 Event Scout, decyzja Rafała 2026-12-07).
 *
 * - Działa tylko pod adresem produkcyjnym. Lokalny podgląd, podglądy Netlify i test
 *   tests/sciezka.py (Chrome bez okna, „HeadlessChrome”) nie wysyłają zdarzeń.
 * - Serwer w UE (eu.i.posthog.com), tryb bez ciasteczek (cookieless_mode: niczego nie
 *   zapisuje na urządzeniu; wymaga włączonego „Cookieless tracking” w ustawieniach projektu).
 * - Autocapture zapisuje wejścia na stronę i kliknięcia. Krok 4 wyceny (dane kontaktowe)
 *   ma klasę ph-no-autocapture, więc PostHog go pomija. Nagrywanie sesji wyłączone.
 * - Klucz phc_ jest publiczny: służy tylko do wysyłania zdarzeń, nie do odczytu danych.
 */
(function () {
  if (location.hostname !== 'landing-integrator-maszyn.netlify.app') return;
  if (/HeadlessChrome/.test(navigator.userAgent)) return;

  // Kod ładujący z instrukcji PostHoga (Web, instalacja ręczna), bez zmian.
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="sd od ld ad dd pd init Jd Qd qd zd Xd Gc Gd tv Dd ov lv av uv hv dv capture cu getExtension Zd zr Wd Vd calculateEventProperties gv mv register register_once register_for_session unregister unregister_for_session Nd bv getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys onActiveMatchingSurveysChanged renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync jd Hd wv identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset Sv shutdown setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty fv nv createPersonProfile setInternalOrTestUser pv bd md opt_in_capturing opt_out_capturing yd has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing ev debug Jc Ls getPageViewId captureTraceFeedback captureTraceMetric Od".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  posthog.init('phc_noZWuuWCx7MfJ6TFtEKASgwSEt7XuG5VWpSXxkBvWWnH', {
    api_host: 'https://eu.i.posthog.com',
    defaults: '2026-08-30',
    person_profiles: 'identified_only',
    cookieless_mode: 'always',
    disable_session_recording: true
  });
})();
