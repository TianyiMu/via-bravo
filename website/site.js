const gallery = document.querySelector('.gallery')
const shots = Array.from(gallery.querySelectorAll('a'))
const viewer = document.querySelector('#viewer')
const build = document.querySelector('#build')
let selected = 0

function showShot(index) {
  selected = (index + shots.length) % shots.length
  const shot = shots[selected]
  viewer.querySelector('a').href = shot.href
  const image = viewer.querySelector('img')
  image.src = shot.href
  image.alt = shot.querySelector('img').alt
  viewer.querySelector('span').textContent = shot.textContent
}

function move(direction) {
  if (viewer.open) {
    showShot(selected + direction)
    return
  }
  const step = shots[1].offsetLeft - shots[0].offsetLeft
  const end = gallery.scrollWidth - gallery.clientWidth
  const position = gallery.scrollLeft
  let left = (Math.round(position / step) + direction) * step
  if (direction > 0 && position >= end - 1) left = 0
  if (direction < 0 && position <= 1) left = end
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  gallery.scrollTo({left, behavior: reduce ? 'instant' : 'smooth'})
}

shots.forEach((shot, index) => {
  shot.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    showShot(index)
    viewer.showModal()
  })
})
document.querySelectorAll('.prev').forEach(button => button.onclick = () => move(-1))
document.querySelectorAll('.next').forEach(button => button.onclick = () => move(1))
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') move(-1)
  if (event.key === 'ArrowRight') move(1)
})

document.querySelectorAll('[data-download]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault()
    build.showModal()
  })
})
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const {left, right, top, bottom} = dialog.getBoundingClientRect()
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close()
    }
  })
}
document.querySelectorAll('.browse').forEach(button => {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.getAttribute('aria-controls'))
    dialog.showModal()
    dialog.scrollTop = 0
  })
})
