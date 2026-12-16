const screenImage = document.querySelector('#screen');
const choices = document.querySelectorAll('#choices button');
choices.forEach(button => button.addEventListener('click', () => {
  for (const choice of choices) choice.setAttribute('aria-pressed', String(choice === button));
  screenImage.src = 'img/ui-' + button.dataset.img + '.png';
  screenImage.alt = button.firstChild.textContent;
}));
const fields = [...document.querySelectorAll('.sheet input')];
const rubles = n => new Intl.NumberFormat('ru-RU', {useGrouping:true}).format(n) + ' ₽';
function calculate() {
  const [money,bills,reserve,days] = fields.map(field => {
    const n = field.valueAsNumber;
    field.previousElementSibling.value = field.id === 'days' ? n : rubles(n);
    field.setAttribute('aria-valuetext', field.previousElementSibling.value);
    return n;
  });
  const available = money - bills - reserve;
  document.querySelector('.result span').textContent = available < 0 ? 'Не хватает' : 'На сегодня';
  document.querySelector('#sum').textContent = rubles(available < 0 ? -available : Math.floor(available / days));
}
fields.forEach(field => field.addEventListener('input', calculate));
calculate();
