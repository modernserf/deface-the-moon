const src = "https://cdn.glitch.com/22a883dc-a45d-4257-b44c-a43b6b8cabe9%2Fmoon%20blank.png?1552656921474"
      
const domReady = new Promise((resolve) => {
  if (document.readyState !== 'loading') { resolve(document) }
  document.addEventListener('DOMContentLoaded', () => resolve(document))
})

async function loadImage (src) {
  let img = new Image(0,0)
  let loading = new Promise((resolve, reject) =>  {
    img.onload = resolve
    img.onerror = reject
  })
  img.src = src
  await loading
  img.width = img.naturalWidth
  img.height = img.naturalHeight
  return img
}
      
async function main () {
  let document = await domReady
  let img = await loadImage(src)
  let canvas = document.getElementById('moon')
  let ctx = canvas.getContext('2d')
  
  function render () {
    let { innerWidth, innerHeight } = window
    const windowRatio = innerHeight / innerWidth
    const imgRatio = img.height / img.width
    if (windowRatio > imgRatio) {
      canvas.width = innerWidth
      canvas.height = imgRatio * innerWidth
    } else {
      canvas.height = innerHeight
      canvas.width = innerHeight * imgRatio
    }
  }
  
  window.addEventListener('resize', render)
  render()
}

main()