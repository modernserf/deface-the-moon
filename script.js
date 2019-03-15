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
  ctx.save()
  ctx.font = `${size}px "Comic Sans MS"`
  ctx.fillText(text, size.width * 0.4, 50);
  ctx.restore()
}

async function main() {
  let document = await domReady;
  let img = await loadImage(src);
  let canvas = document.getElementById('moon');
  let ctx = canvas.getContext('2d');

  let text = 'CHA';

  function render() {
    const size = matchAspectRatio(window, img);
    Object.assign(canvas, size);
    ctx.drawImage(img, 0, 0, size.width, size.height);
    drawMoonText(ctx, text, size)
  }

  window.addEventListener('resize', render);
  render();
}

main();
