const upl = document.querySelector('#upl')
const fl = document.querySelector('#fl')
const h1 = document.querySelector('#h1')
const ico = document.querySelector('#ico')
const vd = document.querySelector('#vd')
const cv = document.querySelector('#cv')
const cx = cv.getContext('2d')

window.onload = () => {
  upl.style.paddingLeft = parseFloat(getComputedStyle(upl).fontSize) + 2 * parseFloat(getComputedStyle(upl).padding) + 'px'
  upl.style.backgroundSize = parseFloat(window.getComputedStyle(upl).fontSize) + 'px'
  upl.style.backgroundPositionX = parseFloat(window.getComputedStyle(upl).padding) + 'px'
  upl.style.top = (window.innerHeight - upl.offsetHeight)/2 + 'px'
  upl.style.left = (window.innerWidth - upl.offsetWidth)/2 + 'px'
  setTimeout(() => {
    upl.style.left = (window.innerWidth - upl.offsetWidth)/2 + 'px'
  }, 500)
  const w = h1.offsetWidth
  h1.style.height = h1.offsetHeight + 'px'
  ico.style.height = upl.offsetTop - h1.offsetHeight - 3 * parseFloat(getComputedStyle(h1).marginTop) + 'px'
  ico.style.width = ico.style.height
  ico.style.marginLeft = (window.innerWidth - ico.offsetHeight)/2 + 'px'
  h1.style. width = '0px'
  h1.style.visibility = 'visible'
  requestAnimationFrame(() => h1.style.width = w + 'px')
}

fl.onchange = (e) => {
  console.log(e.target.files[0])
  const uri = URL.createObjectURL(e.target.files[0])
  vd.src = uri
  vd.load()
  vd.onloadeddata = () => {
    vd.play()
  }
}
vd.onplay = () => {
  vd.pause()
  vd.currentTime = vd.duration
  vd.onseeked = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        cv.width = vd.videoWidth
        cv.height = vd.videoHeight
        cx.drawImage(vd, 0, 0)
        cv.toBlob(blob => {
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = Date.now() + 'img.png'
          document.body.appendChild(a)
          a.click()
          document.body.removeChild(a)
        }, 'image/png')
    })
   }) 
  }
}
const up = () => {
  fl.click()
}
upl.addEventListener('click', up) 