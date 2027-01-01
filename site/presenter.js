(() => {
  const video = document.getElementById('presenter-video');
  const canvas = document.getElementById('presenter-canvas');
  const poster = document.getElementById('presenter-poster');
  const box = document.querySelector('.presenter');
  const play = document.getElementById('presenter-play');
  const label = document.getElementById('presenter-play-label');
  const icon = play.querySelector('.play-symbol');
  const sound = document.getElementById('presenter-sound');
  const progress = document.getElementById('presenter-progress');
  const status = document.getElementById('presenter-status');
  const original = document.getElementById('presentation-original');
  const context = canvas.getContext('2d', {willReadFrequently:true});
  const mask = document.createElement('canvas');
  mask.width=630; mask.height=540;
  const maskContext=mask.getContext('2d', {willReadFrequently:true});
  let callback=null, lastTime=-1, failed=false;

  // The lower half of the MP4 contains the opacity matte. Drawing it on a
  // canvas preserves transparency on browsers that cannot play alpha WebM.
  function draw() {
    if(video.readyState<2 || video.currentTime===lastTime || failed) return;
    try {
      context.drawImage(video,0,0,630,540,0,0,630,540);
      maskContext.drawImage(video,0,540,630,540,0,0,630,540);
      const pixels=context.getImageData(0,0,630,540);
      const alpha=maskContext.getImageData(0,0,630,540).data;
      for(let i=3;i<pixels.data.length;i+=4) pixels.data[i]=alpha[i-3];
      context.putImageData(pixels,0,0);
      canvas.hidden=false; poster.hidden=true;
      lastTime=video.currentTime;
      progress.style.width=(100*video.currentTime/(video.duration||10))+'%';
    } catch { failure(); }
  }
  function stopFrames() {
    if(callback===null)return;
    if(video.cancelVideoFrameCallback)video.cancelVideoFrameCallback(callback);
    else cancelAnimationFrame(callback);
    callback=null;
  }
  function frame() {
    draw();
    if(!video.paused&&!video.ended&&!failed) callback=video.requestVideoFrameCallback ? video.requestVideoFrameCallback(frame) : requestAnimationFrame(frame);
  }
  function update() {
    box.classList.toggle('is-playing',!video.paused&&!video.ended);
    label.textContent=video.ended?'Revoir la présentation':video.paused?(video.currentTime?'Reprendre':'Écouter en 10 secondes'):'Mettre en pause';
    icon.textContent=video.paused?'▶':'Ⅱ';
    play.setAttribute('aria-label',label.textContent);
  }
  function failure() {
    if(failed)return;
    failed=true; video.pause();stopFrames();canvas.hidden=true;poster.hidden=false;
    label.textContent='Ouvrir la vidéo'; play.disabled=false;
    status.textContent='La présentation reste disponible avec « Vidéo & texte ».';
  }
  play.addEventListener('click',async()=>{
    if(failed){openModal('presentation',play);return;}
    if(!video.paused){video.pause();return;}
    if(video.ended)video.currentTime=0;
    play.disabled=true;label.textContent='Chargement…';status.textContent='';
    try {await video.play();} catch {failure();}
    finally {play.disabled=false;}
  });
  video.addEventListener('play',()=>{original.pause();update();stopFrames();frame();});
  video.addEventListener('pause',()=>{stopFrames();update();});
  video.addEventListener('ended',()=>{draw();stopFrames();update();status.textContent='Une idée suffit pour que vos projets prennent vie.';});
  video.addEventListener('seeked',draw);
  video.addEventListener('error',failure);
  sound.addEventListener('click',()=>{
    video.muted=!video.muted;
    sound.textContent=video.muted?'Son coupé':'Son activé';
    sound.setAttribute('aria-pressed',String(video.muted));
    sound.setAttribute('aria-label',video.muted?'Activer le son':'Couper le son');
  });
  document.addEventListener('click',e=>{if(e.target.closest('[data-modal], [data-universe-link]'))video.pause();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){video.pause();original.pause();}});
  document.getElementById('presentation').addEventListener('close',()=>original.pause());
})();
