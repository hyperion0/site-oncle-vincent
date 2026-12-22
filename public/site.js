const menus = document.querySelectorAll('nav button')
const groups = document.querySelectorAll('nav details')
function closeMenus() {
  menus.forEach(menu => menu.setAttribute('aria-expanded', 'false'))
  groups.forEach(group => { group.open = false })
}
menus.forEach(menu => {
  menu.hidden = false
  menu.addEventListener('click', () => {
    const expand = menu.getAttribute('aria-expanded') !== 'true'
    closeMenus()
    menu.setAttribute('aria-expanded', String(expand))
  })
})
document.addEventListener('click', event => {
  if (!event.target.closest('nav')) closeMenus()
  groups.forEach(group => {
    if (!group.contains(event.target)) group.open = false
  })
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  const group = document.querySelector('nav details[open]')
  if (group) {
    group.open = false
    group.querySelector('summary').focus()
  } else {
    document.querySelector('nav button[aria-expanded="true"]')?.focus()
    closeMenus()
  }
})

const views = document.querySelectorAll('[data-view]')
function setView(view) {
  document.documentElement.classList.toggle('old', view === 'old')
  views.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)))
}
setView(document.documentElement.classList.contains('old') ? 'old' : 'new')
document.querySelector('.version').hidden = false
views.forEach(button => {
  button.addEventListener('click', () => {
    setView(button.dataset.view)
    try { localStorage.setItem('vb-version', button.dataset.view) } catch {}
  })
})

class YouTubeVideo extends HTMLElement {
  connectedCallback() {
    const id = this.getAttribute('video-id')
    const title = this.textContent.trim()
    const button = document.createElement('button')
    button.textContent = '▶ Lire sur cette page avec YouTube'
    button.setAttribute('aria-label', button.textContent + ' — ' + title)
    button.addEventListener('click', () => {
      const player = document.createElement('iframe')
      player.title = title
      player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
      player.referrerPolicy = 'strict-origin-when-cross-origin'
      player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1'
      button.replaceWith(player)
      player.focus()
    })
    this.replaceChildren(button)
  }
}

customElements.define('youtube-video', YouTubeVideo)
