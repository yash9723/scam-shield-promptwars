(() => {
  'use strict';
  const examples = {
    parcel: 'Final warning: your parcel is held. Pay a redelivery fee immediately. Open the link in the original message.',
    otp: 'Your account will be suspended. Reply with your OTP immediately to stop an unauthorized transfer.',
    routine: 'Your appointment is confirmed for Monday at 11 am. Check the clinic app for details. No action is required.',
  };
  const labels = {
    high: ['High risk signals', 'Don’t click, pay, reply, or share a code. Verify the request independently.'],
    check: ['Needs a closer look', 'There’s a warning sign or not enough familiar language. Verify the sender independently.'],
    low: ['No strong warning detected', 'This is not a safety guarantee. Be cautious with unexpected links or requests.'],
  };
  const form = document.getElementById('checker'), input = document.getElementById('message');
  const result = document.getElementById('result'), count = document.getElementById('count');
  const blank = result.firstElementChild.cloneNode(true);
  function element(tag, text, className) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  function refresh() { count.textContent = input.value.length + ' / 4000'; }
  function display() {
    if (!input.value.trim()) {
      input.setCustomValidity('Paste a message or choose an example first.');
      input.reportValidity();
      return;
    }
    const report = ShieldModel.analyze(input.value);
    const [label, detail] = labels[report.level];
    const heading = element('div', null, 'result-head');
    heading.append(element('strong', label, report.level), element('p', detail));
    const list = element('ul', null, 'signals');
    const items = report.signals.length ? report.signals : [{
      label: 'No specific checklist match',
      detail: report.known < 3 ? 'The wording is too short or unfamiliar for the English prototype.' : 'The checklist didn’t recognize a specific pattern. Check the context and the sender yourself.',
    }];
    for (const signal of items) {
      const li = element('li');
      li.append(element('strong', signal.label), element('p', signal.detail));
      list.append(li);
    }
    const action = element('div', null, 'actions');
    action.append(element('strong', 'Safest next step'),
      element('p', 'Open the official app or find a contact you already trust. If you already shared information or sent money, contact your bank or payment provider right away.'));
    result.replaceChildren(heading, list, action);
    if (matchMedia('(max-width: 750px)').matches) result.scrollIntoView({block: 'nearest'});
  }
  input.addEventListener('input', () => { input.setCustomValidity(''); refresh(); result.replaceChildren(blank.cloneNode(true)); });
  form.addEventListener('submit', event => { event.preventDefault(); display(); });
  document.getElementById('clear').addEventListener('click', () => {
    form.reset(); input.setCustomValidity(''); refresh(); result.replaceChildren(blank.cloneNode(true)); input.focus();
  });
  document.querySelectorAll('[data-example]').forEach(button => button.addEventListener('click', () => {
    input.value = examples[button.dataset.example]; input.setCustomValidity(''); refresh(); display();
  }));
})();
