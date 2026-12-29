// Policy Library: search box and subject filters.
// Without JavaScript the tools stay hidden and every document is still listed.
const policyTools = document.getElementById('policyTools');
if (policyTools) {
  const search = document.getElementById('policySearch');
  const count = document.getElementById('policyCount');
  const empty = document.getElementById('policyEmpty');
  const cards = [...document.querySelectorAll('#policyGrid .policy-card')];
  const buttons = [...document.querySelectorAll('.policy-filter')];
  let subject = 'all';
  policyTools.hidden = false;

  const update = () => {
    // Every word typed must appear somewhere in the document's summary
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    cards.forEach(card => {
      const inSubject = subject === 'all' || card.dataset.cats.split(' ').includes(subject);
      const matches = words.every(word => card.dataset.search.includes(word));
      card.hidden = !(inSubject && matches);
      if (!card.hidden) shown += 1;
    });
    count.textContent = shown === 1 ? '1 document' : `${shown} documents`;
    empty.hidden = shown > 0;
  };

  buttons.forEach(button => button.addEventListener('click', () => {
    subject = button.dataset.cat;
    buttons.forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    update();
  }));
  search.addEventListener('input', update);
  update();
}
