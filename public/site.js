const menu = document.querySelector('nav button')
menu.hidden = false
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'))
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
