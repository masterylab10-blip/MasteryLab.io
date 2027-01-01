'use strict';
window.MMRegistration = (() => {
  const receiver = 'https://script.google.com/macros/s/AKfycbzOHsD8mtyAClCwDHPQTy8fw_1SSHPffTqcU99GALtB-WoiN7TlbeUpU5C6HaqbBBr4ww/exec';
  const tickets = {
    couple:'https://buy.stripe.com/bJebJ34xU1xWdnIbHcdEs1c',
    follower:'https://buy.stripe.com/28E28t5BY1xW3N87qWdEs1d',
    leader:'https://buy.stripe.com/28E28t5BY1xW3N87qWdEs1d'
  };
  let form, select, reference;
  function validateDanceRoles() {
    const danceRole=form.querySelector('[name="dance_role"]');
    const partnerRole=form.querySelector('[name="partner_dance_role"]');
    const sameRole=select.value==='couple' && danceRole.value && partnerRole.value && danceRole.value===partnerRole.value;
    partnerRole.setCustomValidity(sameRole ? 'Couple tickets need one Leader and one Follower.' : '');
  }
  function partnerFields() {
    const couple = select.value === 'couple';
    form.querySelector('[data-partner-heading]').hidden=!couple;
    form.querySelectorAll('.partner-field').forEach(field => {
      field.hidden = !couple;
      const input = field.querySelector('input, select'); input.disabled = !couple;
      input.required = couple;
    });
    validateDanceRoles();
  }
  function choose(ticket) {
    if (!tickets[ticket] || !form) return;
    select.value = ticket;
    if(ticket!=='couple') form.querySelector('[name="dance_role"]').value=ticket==='leader'?'Leader':'Follower';
    partnerFields();
    form.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'});
    select.focus({preventScroll:true});
  }
  document.addEventListener('DOMContentLoaded', () => {
    form = document.getElementById('mm2027Registration'); if (!form) return;
    select = form.querySelector('[name="ticket"]');
    const danceRole=form.querySelector('[name="dance_role"]');
    const partnerRole=form.querySelector('[name="partner_dance_role"]');
    function syncTicketRole() {
      if(select.value!=='couple') danceRole.value=select.value==='leader'?'Leader':'Follower';
      partnerFields();
    }
    select.addEventListener('change', syncTicketRole);
    danceRole.addEventListener('change', () => {
      if(select.value!=='couple' && danceRole.value) select.value=danceRole.value==='Leader'?'leader':'follower';
      validateDanceRoles();
    });
    partnerRole.addEventListener('change', validateDanceRoles);
    syncTicketRole();
    form.addEventListener('submit', async event => {
      event.preventDefault();
      validateDanceRoles();
      if (!form.reportValidity()) return;
      const button = form.querySelector('button[type="submit"]'); if (button.disabled) return;
      reference ||= crypto.randomUUID();
      const data = new URLSearchParams(new FormData(form));
      if (select.value === 'couple') data.set('partner_name', `${data.get('partner_first_name')} ${data.get('partner_last_name')}`);
      data.set('service','mm'); data.set('submission_id', reference); data.set('event', 'M&M Technique Lab Vol. 3 — 14–16 May 2027 (Lab weekend)');
      button.dataset.idleLabel = 'CONTINUE TO STRIPE →'; button.disabled = true; button.textContent='SAVING REGISTRATION…';
      try {
        if (receiver.startsWith('__')) throw new Error('Receiver setup pending');
        const receipt=await SiteForms.submit(receiver, {body:data,requireArchive:true});
        if (!receipt.archive || receipt.submissionId!==reference) throw new Error('Archive not confirmed');
        const checkout = new URL(tickets[select.value]);
        checkout.searchParams.set('client_reference_id', reference);
        checkout.searchParams.set('prefilled_email', data.get('email'));
        window.location.assign(checkout.href);
      } catch(error) { SiteForms.error(form, button); }
    });
  });
  return {choose};
})();
