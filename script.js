const src = 'https://cdn.glitch.com/22a883dc-a45d-4257-b44c-a43b6b8cabe9%2Fmoon%20blank.png?1552656921474';

const domReady = new Promise((resolve) => {
  if (document.readyState !== 'loading') {
    resolve(document);
  }
  document.addEventListener('DOMContentLoaded', () => resolve(document));
});

async function loadImage(src) {
  let img = new Image(0, 0);
  let loading = new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
  });
  img.setAttribute('crossOrigin', 'anonymous');
  img.src = src;
  await loading;
  img.width = img.naturalWidth;
  img.height = img.naturalHeight;
  return img;
}

function matchAspectRatio(window, img) {
  let { innerWidth, innerHeight } = window;
  const windowRatio = innerHeight / innerWidth;
  const imgRatio = img.height / img.width;
  if (windowRatio > imgRatio) {
    return {
      width: innerWidth,
      height: imgRatio * innerWidth,
    };
  } else {
    return {
      height: innerHeight,
      width: innerHeight / imgRatio,
    };
  }
}

function drawMoonText(ctx, text, size) {
  ctx.save();
  ctx.font = `${size.height * 0.09}px "Marker Felt", "Comic Sans MS"`;
  ctx.translate(size.width * 0.41, size.height * 0.4);
  ctx.rotate(-0.45);
  ctx.fillStyle = '#FFFFFF33';
  ctx.fillText(text, -2, 2);
  ctx.fillStyle = '#00003399';
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

// chrome doesn't allow you to _directly_ access data URIs anymore, but this seems to work?
function openInNewTab(dataURI) {
  let tab = window.open();
  tab.document.open();
  tab.document.write(`<img src='${dataURI}' />`);
  tab.document.close();
}

function inIframe () {
  try {
    return window.self !== window.top;
  } catch (e) {
    return true;
  }
}

async function main() {
  let document = await domReady;
  let img = await loadImage(src);
  let canvas = document.getElementById('moon');
  let ctx = canvas.getContext('2d');
  let text = document.getElementById('text');
  let save = document.getElementById('save');
  
  if (!inIframe()) {
    text.focus();
  }

  function render() {
    const size = matchAspectRatio(window, img);
    Object.assign(canvas, size);
    ctx.drawImage(img, 0, 0, size.width, size.height);
    drawMoonText(ctx, text.value.toUpperCase().slice(0,3), size);
  }

  save.addEventListener('click', () => {
    const dataURI = canvas.toDataURL('image/jpeg');
    openInNewTab(dataURI);
  });

  window.addEventListener('resize', render);
  text.addEventListener('input', render);
  canvas.addEventListener('click', () => {
    text.focus();
  });
  render();
}

main();
