/* Resume request: writes an email for the visitor. Nothing is stored or sent from this page. */
(() => {
  const $ = (id) => document.getElementById(id), form = $('request'), said = $('request-said');
  const mail = window.CONTACT.email;
  const text = () => [
    'Hi Owen,', '',
    'I would like to ask for your resume.', '',
    `Name: ${$('who').value.trim()}`,
    `Company or business: ${$('firm').value.trim()}`,
    `Position or project: ${$('job').value.trim()}`,
    `Kind of work: ${form.elements.kind.value}`,
    ...($('site').value.trim() ? [`Website or page: ${$('site').value.trim()}`] : []),
    '', 'About the offer:', $('offer').value.trim()
  ].join('\n');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    location.href = `mailto:${mail}?subject=${encodeURIComponent(`Resume request: ${$('job').value.trim()}, ${$('firm').value.trim()}`)}&body=${encodeURIComponent(text())}`;
    said.textContent = `If your email app did not open, copy the request and send it to ${mail}.`;
  });
  $('copy-request').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    try { await navigator.clipboard.writeText(text()); said.textContent = `Request copied. Send it to ${mail}.`; }
    catch { said.textContent = `Copy did not work here. Please write to ${mail}.`; }
  });
})();
