# my-first-project
我的第一个AI项目
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>魔镜颜值测试</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{--pearl:#fbf3f1;--plum:#4a2142;--rose:#e8a0b4;--gold:#c9a15b;--ink:#2b1428}
*{box-sizing:border-box}
html,body{margin:0}
body{background:var(--pearl);color:var(--ink);font-family:"Noto Serif SC","Songti SC","SimSun",serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:32px 20px 48px}
h1{font-size:28px;margin:0 0 6px;color:var(--plum);letter-spacing:.12em}
.sub{margin:0 0 28px;font-size:14px;color:#7a5a74}
.mirror{position:relative;width:min(78vw,300px);aspect-ratio:1;border-radius:50%;padding:10px;background:linear-gradient(145deg,#e6c98a,var(--gold) 45%,#8f6c2f);box-shadow:0 14px 30px rgba(74,33,66,.25);cursor:pointer}
.glass{position:relative;width:100%;height:100%;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 35% 30%,#fff,#f3dfe6 60%,#e5c3d0);display:grid;place-items:center;text-align:center;color:var(--plum)}
.glass img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none}
.hint{font-size:16px;padding:0 30px;line-height:1.6}
.scan{position:absolute;left:0;right:0;height:3px;background:var(--rose);box-shadow:0 0 14px 4px var(--rose);display:none}
.scanning .scan{display:block;animation:sweep 1.1s ease-in-out infinite alternate}
@keyframes sweep{from{top:6%}to{top:94%}}
.handle{width:26px;height:70px;margin:-4px auto 0;border-radius:0 0 14px 14px;background:linear-gradient(90deg,#8f6c2f,var(--gold),#8f6c2f)}
.btn{margin-top:22px;border:0;border-radius:999px;padding:12px 30px;font:inherit;font-size:16px;background:var(--plum);color:#fff;cursor:pointer}
.btn:focus-visible,.mirror:focus-visible{outline:3px solid var(--rose);outline-offset:3px}
.btn[hidden]{display:none}
#result{display:none;width:100%;max-width:380px;margin-top:20px;text-align:center}
#result.on{display:block}
.score{font-size:64px;font-weight:700;color:var(--plum);line-height:1}
.score small{font-size:20px;margin-left:4px}
.title{margin:10px 0 18px;font-size:18px;color:var(--gold);font-weight:700}
.bars{text-align:left;margin:0 0 18px}
.row{display:grid;grid-template-columns:5.5em 1fr 2.4em;align-items:center;gap:10px;margin:10px 0;font-size:14px}
.track{height:8px;border-radius:4px;background:#ead5dc;overflow:hidden}
.fill{height:100%;width:0;background:var(--rose);border-radius:4px;transition:width .8s ease}
.say{font-size:15px;line-height:1.8;color:#5b3a55;margin:0}
.note{margin-top:34px;max-width:340px;font-size:12px;line-height:1.7;color:#8e7287;text-align:center}
@media (prefers-reduced-motion:reduce){.scanning .scan{animation:none;top:50%}.fill{transition:none}}
</style>
</head>
<body>
<h1>魔镜颜值测试</h1>
<p class="sub">放上一张照片，看看魔镜怎么说</p>

<div class="mirror" id="mirror" role="button" tabindex="0" aria-label="点击选择照片">
  <div class="glass" id="glass">
    <span class="hint" id="hint">点这里<br>选择一张照片</span>
    <img id="photo" alt="你选的照片">
    <div class="scan"></div>
  </div>
</div>
<div class="handle"></div>
<input type="file" id="file" accept="image/*" hidden>
<button class="btn" id="again" hidden>换一张再测</button>

<section id="result" aria-live="polite">
  <div class="score"><span id="num">0</span><small>分</small></div>
  <div class="title" id="title"></div>
  <div class="bars" id="bars"></div>
  <p class="say" id="say"></p>
</section>

<p class="note">纯属娱乐：分数由随机数生成，不会分析你的长相，也不代表任何真实评价。照片只在你的浏览器里显示，不会上传。</p>

<script>
const $ = id => document.getElementById(id);
const mirror = $('mirror'), glass = $('glass'), file = $('file'), photo = $('photo');
const titles = ['魔镜点头：今天状态在线','魔镜说：气场自带滤镜','魔镜说：越看越耐看','魔镜说：笑起来最加分','魔镜说：随手一拍都好看'];
const says = ['魔镜一致认为：真正的好看，是自信的样子。','魔镜悄悄说：今天的你，比昨天多一点光。','魔镜说：多笑一笑，分数还能往上走。','魔镜说：好看这件事，从来不止一种标准。'];
const dims = ['眼神','笑容','气质','上镜度'];
const pick = a => a[Math.floor(Math.random()*a.length)];
const rand = (a,b) => Math.floor(a + Math.random()*(b-a+1));

function open(){ file.click(); }
mirror.addEventListener('click', open);
mirror.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); } });
$('again').addEventListener('click', open);

file.addEventListener('change', () => {
  const f = file.files[0];
  if(!f) return;
  const url = URL.createObjectURL(f);
  photo.onload = () => URL.revokeObjectURL(url);
  photo.src = url; photo.style.display = 'block';
  $('hint').style.display = 'none';
  $('result').classList.remove('on');
  $('again').hidden = true;
  glass.classList.add('scanning');
  setTimeout(show, 2200);
  file.value = '';
});

function show(){
  glass.classList.remove('scanning');
  const total = rand(86, 99);
  $('num').textContent = total;
  $('title').textContent = pick(titles);
  $('say').textContent = pick(says);
  $('bars').innerHTML = dims.map(d => {
    const v = rand(84, 99);
    return `<div class="row"><span>${d}</span><div class="track"><div class="fill" data-w="${v}"></div></div><span>${v}</span></div>`;
  }).join('');
  $('result').classList.add('on');
  $('again').hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll('.fill').forEach(el => el.style.width = el.dataset.w + '%');
  }));
}
</script>
</body>
</html>