const picker = document.querySelector('.languages');
const select = picker.querySelector('select');
const translations = Array.from(document.querySelectorAll('main > section'));

function browserLanguage() {
  for (const locale of navigator.languages || [navigator.language]) {
    const code = locale.split('-')[0].toLowerCase();
    if (code === 'pt') return 'pt-BR';
    if (code === 'zh') {
      return /^zh-(Hant|TW|HK|MO)/i.test(locale) ? 'zh-Hant' : 'zh-Hans';
    }
    if (translations.some(section => section.lang === code)) return code;
  }
  return 'en';
}

function showTranslation() {
  const fragment = location.hash.slice(1);
  const locale = fragment === 'pt' ? 'pt-BR' : (fragment || browserLanguage());
  const current = translations.find(section => section.id === locale) || translations[0];
  for (const section of translations) section.hidden = section !== current;

  document.documentElement.lang = current.lang;
  document.title = document.body.classList.contains('home')
    ? current.querySelector('h1').textContent + ' · Slide & Shine'
    : 'Prism Tide · ' + current.querySelector('h1').textContent;
  document.querySelector('.brand').hash = current.lang;
  select.value = current.lang;
  const option = select.selectedOptions[0];
  select.setAttribute('aria-label', option.dataset.label);
  picker.querySelector('span').textContent = option.text;
  picker.hidden = false;
}

select.addEventListener('change', () => { location.hash = select.value; });
window.addEventListener('hashchange', showTranslation);
window.addEventListener('pageshow', showTranslation);
showTranslation();
