function card(story, index) {
  const picture = index < 3 ? `<div class="picture art${index}"></div>` : ''
  return `<a class="panel story" href="${story.id}.html" id="${story.id.slice(5)}">
    ${picture}
    <div class="storytext">
      <div class="meta"><span>${story.type}</span>${story.date}</div>
      <h3>${story.title}</h3><p>${story.desc}</p>
    </div>
  </a>`
}

function guideCard(guide) {
  return `<a class="panel story" href="${guide.id}.html">
    <div class="storytext">
      <div class="meta"><span>${guide.tag}</span></div>
      <h3>${guide.title}</h3><p>${guide.desc}</p><small>${guide.version}</small>
    </div>
  </a>`
}

function avatar(member, alt = '') {
  return member.src
    ? `<img src="assets/player_heads/${member.src}" alt="${alt}">`
    : `<span class="placeholder">${member.name[0]}</span>`
}

function memberCard(member) {
  return `<button class="member panel" data-member="${members.indexOf(member)}">
    ${avatar(member)}<span>${member.name}<small>${member.role}</small></span>
  </button>`
}

function directoryData(id) {
  if (id === 'members') return members
  if (id === 'plugins-wiki') return guides
  return news
}

function collection(id) {
  const roster = id === 'members'
  const wiki = id === 'plugins-wiki'
  const list = directoryData(id)
  const title = roster ? 'Members' : wiki ? 'Plugin wiki' : 'Server news'
  const hint = roster
    ? list.filter(m => m.role !== 'Banned').length + ' members including de-whitelisted players. Banned players are listed separately.'
    : wiki ? 'Player guides for Paper 26.4.1 · Reviewed December 29, 2026'
           : 'Updates, events and announcements from Pinnacle SMP.'
  const label = 'Search ' + (wiki ? 'plugins' : title.toLowerCase())
  const options = [...new Set(list.map(v => v.role || v.type).filter(Boolean))]
  const dropdown = options.length ? `
    <label class="select">
      <select aria-label="Filter by ${roster ? 'role' : 'category'}" id="filter">
        <option value="">${roster ? 'All members' : 'All categories'}</option>
        ${options.map(o => '<option>' + o + '</option>').join('')}
      </select>${icon('down')}
    </label>` : ''

  return `<div class="crumbs"><a href="index.html">Home</a>${icon('next')}<span>${title}</span></div>
    <h1>${title}</h1><p class="lead">${hint}</p>
    <div class="filters">
      <label class="search">${icon('search')}<input type="search" id="search" placeholder="${label}" aria-label="${label}"></label>
      ${dropdown}
    </div>
    <div id="results" aria-live="polite"></div>`
}

function renderResults(id) {
  const query = $('#search').value.trim().toLowerCase()
  const filter = $('#filter')?.value
  const roster = id === 'members'
  const result = directoryData(id).filter(v => {
    const included = filter ? (v.role || v.type) === filter : v.role !== 'Banned'
    const text = [v.name, v.aliases, v.title, v.desc, v.tag, v.date, v.type].join(' ')
    return included && text.toLowerCase().includes(query)
  })
  const render = roster ? memberCard : id === 'plugins-wiki' ? guideCard : v => card(v, news.indexOf(v))
  $('#results').innerHTML = result.length
    ? `<div class="${roster ? 'roster' : 'grid'}">${result.map(render).join('')}</div>`
    : '<p class="lead">No matches. Try a different search or filter.</p>'
  if (roster) memberProfiles.bindRoster(result)
}

if (page === 'index') {
  $('#stories').innerHTML = news.slice(0, 3).map(card).join('')
  $('.faces').innerHTML = members.filter(m => m.src).slice(0, 7).map(m =>
    `<a href="members.html#members/${encodeURIComponent(m.name)}" title="${m.name}">${avatar(m, m.name)}</a>`
  ).join('')
} else {
  $('#directory').innerHTML = collection(page)
  $('#search').oninput = () => renderResults(page)
  if ($('#filter')) $('#filter').onchange = () => renderResults(page)
  renderResults(page)
  if (page === 'members') {
    function sync() {
      const target = memberProfiles.route()
      const missing = location.hash.startsWith('#members/') && !target
      $('#unknown-member').hidden = !missing
      if (missing) $('#directory').querySelector('h1').after($('#unknown-member'))
      memberProfiles.sync(target)
    }
    window.addEventListener('hashchange', sync)
    sync()
  }
  if (page === 'news' && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
