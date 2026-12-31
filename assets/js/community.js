(() => {
  const gems = {
    red: ['#ff7776','#9c2943'], gold: ['#ffda54','#ce751e'],
    violet: ['#bc96ff','#6941c9'], aqua: ['#53d9ff','#2272bf'],
    green: ['#6be992','#138564']
  }
  function gem([light,dark]) {
    return `<svg class="item" viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges">
      <path fill="#101826" d="M5 1h6v1h2v2h1v2h1v4h-1v2h-2v1h-2v2H6v-2H4v-1H2v-2H1V6h1V4h1V2h2Z"/>
      <path fill="${dark}" d="M5 2h6v1h2v3h1v4h-2v2h-2v1H9v1H7v-1H6v-1H4v-2H2V6h1V4h2Z"/>
      <path fill="${light}" d="M5 2h6v2h2v4h-2v3H9v2H7v-2H5V8H3V5h2Z"/>
      <path fill="white" opacity=".42" d="M5 4h6v2h2v2H5Z"/>
      <path fill="white" d="M5 4h3v1H6v2H4V5h1Z"/>
      <path fill="${dark}" d="M6 8h4v2H9v2H7v-2H6Z"/>
    </svg>`
  }
  for (const slot of document.querySelectorAll('[data-pixel]')) {
    const key = slot.dataset.pixel
    slot.innerHTML = gems[key] ? gem(gems[key]) : key === 'pick' ? item(key) : art(key)
  }
  const input = document.querySelector('#rule-search')
  if (!input) return
  function filter() {
    const words = input.value.toLowerCase().trim().split(/\s+/)
    let matches = 0
    for (const section of document.querySelectorAll('.rule-section')) {
      let visible = 0
      const category = section.querySelector('h2').textContent
      for (const rule of section.querySelectorAll('.rule')) {
        const text = [category, ...Array.from(rule.querySelectorAll('span,h3,p'), el => el.textContent)].join(' ').toLowerCase()
        rule.hidden = !words.every(word => text.includes(word))
        if (!rule.hidden) visible++
      }
      section.hidden = !visible
      matches += visible
    }
    document.querySelector('#rule-count').textContent = matches + (matches === 1 ? ' rule' : ' rules')
    document.querySelector('.nothing').hidden = matches > 0
  }
  input.addEventListener('input', filter)
  document.querySelector('#reset-search').onclick = () => {
    input.value = ''
    filter()
    input.focus()
  }
  filter()
})()
