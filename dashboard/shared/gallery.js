/* A small curved exhibition hall. Posters are drawn from the same original
   illustrations as the subject covers, so the gallery also works offline. */
window.createSubjectGallery = function createSubjectGallery(subjects) {
  const stage = document.querySelector('#hall-stage');
  const previous = document.querySelector('#hall-prev');
  const next = document.querySelector('#hall-next');
  const motion = document.querySelector('#hall-motion');
  const open = document.querySelector('#hall-open');
  const hint = document.querySelector('.hall-help');
  const walkHint = hint.textContent;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const turn = 2 * Math.PI;
  const count = subjects.length;
  const slot = turn / (count * 2);
  const offset = 0.245;
  const wrap = number => ((number % count) + count) % count;
  const selectedAt = angle => wrap(Math.round((offset - angle) / slot));
  let selected = -1;
  let visible = true;
  let inView = true;
  let focused = null;
  let motionPaused = reduceMotion.matches;
  let resumeAfter = 0;
  let renderer, scene, camera, frameRequest = 0;
  let fallback, drag;
  const surfaces = [];
  const walls = [];
  const visitors = [];
  const pose = { angle: offset, radius: 15.2, yaw: -.12, height: 2.04, pitch: -.05 };
  const target = { ...pose };
  const posters = subjects.map(makePoster);

  function makePoster(subject) {
    const page = document.createElement('canvas');
    page.width = 640;
    page.height = 736;
    const c = page.getContext('2d');
    const dark = subject.chapters ? subject.color : '#252c38';
    const light = subject.chapters ? subject.ink : subject.color;
    c.fillStyle = dark;
    c.fillRect(0, 0, 640, 736);
    c.fillStyle = light;
    c.font = '24px Georgia';
    c.fillText('Tingkatan 4', 32, 60);
    const titleSize = subject.name.length > 13 ? 54 : subject.name.length > 8 ? 69 : 92;
    c.font = '500 ' + titleSize + 'px Georgia';
    c.fillText(subject.name, 28, 178, 584);
    const [draw, caption] = window.SubjectArt[subject.name.toLowerCase()];
    c.save();
    c.translate(0, 217);
    c.scale(640 / 560, 640 / 560);
    c.beginPath();
    c.rect(0, 0, 560, 312);
    c.clip();
    draw(c, .11);
    c.restore();
    c.fillStyle = light;
    c.font = '25px Georgia';
    c.fillText(caption, 32, 634, 576);
    c.fillRect(32, 663, 576, 1);
    c.font = '19px sans-serif';
    c.fillText(subject.chapters ? subject.chapters + ' bab' : 'Ruang belajar', 32, 709);
    c.textAlign = 'right';
    c.fillText('KSSM', 605, 709);
    return page;
  }

  function select(index) {
    index = wrap(index);
    if (selected === index) return;
    selected = index;
    const s = subjects[index];
    document.querySelector('#hall-name').textContent = s.name;
    document.querySelector('#hall-info').textContent = s.chapters ? s.chapters + ' bab tersedia' : 'Bahan belum ditambah';
    open.href = '#' + encodeURIComponent(s.name);
    open.setAttribute('aria-label', 'Buka ' + s.name);
    if (fallback) {
      fallback.href = open.href;
      fallback.setAttribute('aria-label', 'Buka ' + s.name);
      fallback.firstChild.src = posters[index].toDataURL();
    }
  }

  function useFlatGallery() {
    if (frameRequest) cancelAnimationFrame(frameRequest);
    frameRequest = 0;
    renderer?.dispose();
    renderer = null;
    motion.hidden = true;
    fallback = document.createElement('a');
    fallback.className = 'flat-room';
    const image = new Image();
    image.alt = '';
    fallback.append(image);
    stage.replaceChildren(fallback);
    hint.textContent = 'Gunakan anak panah untuk menukar subjek, atau pilih Senarai.';
    const index = Math.max(0, selected);
    selected = -1;
    select(index);
  }

  function makeRoom() {
    const T = window.THREE;
    renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.addEventListener('webglcontextlost', event => { event.preventDefault(); useFlatGallery(); }, {once:true});
    stage.append(renderer.domElement);
    scene = new T.Scene();
    scene.background = new T.Color('#1d2449');
    scene.fog = new T.Fog('#293460', 17, 45);
    camera = new T.PerspectiveCamera(58, 1, .05, 80);

    function material(color, extra = {}) { return new T.MeshBasicMaterial({color, ...extra}); }
    function mesh(geometry, mat, parent = scene) {
      const piece = new T.Mesh(geometry, mat);
      parent.add(piece);
      return piece;
    }
    function texture(canvas) {
      const map = new T.CanvasTexture(canvas);
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      return map;
    }
    function wall(radius, inner) {
      const paper = document.createElement('canvas');
      paper.width = 256;
      paper.height = 512;
      const c = paper.getContext('2d');
      const g = c.createLinearGradient(0, 0, 0, 512);
      [[0,'#323a77'],[.1,'#48529a'],[.33,'#5967b0'],[.62,'#515fa2'],[.78,'#3c4b89'],[.79,'#27345f'],[1,'#202c50']].forEach(([n,color])=>g.addColorStop(n,color));
      c.fillStyle = g; c.fillRect(0,0,256,512);
      c.fillStyle = 'rgba(196,227,255,.045)';
      for (let y = 0; y < 405; y += 4) c.fillRect(0, y, 256, 1);
      c.strokeStyle = '#28375f'; c.lineWidth = 4; c.strokeRect(9,420,238,73);
      c.strokeStyle = '#91d8dd'; c.lineWidth = 1; c.strokeRect(14,425,228,64);
      const map = texture(paper);
      map.wrapS = T.RepeatWrapping; map.repeat.x = 54;
      const surface = mesh(new T.CylinderGeometry(radius, radius, 5.3, 144, 1, true),
        material('#ffffff',{map, side:inner ? T.FrontSide : T.BackSide}));
      surface.position.y = 2.65;
      walls.push(surface);
    }
    wall(18,false); wall(12.1,true);
    const floor = mesh(new T.RingGeometry(12,18.1,144),material('#30476b',{side:T.DoubleSide}));
    floor.rotation.x = -Math.PI / 2;
    const ceiling = mesh(new T.CircleGeometry(18.1,144),material('#26335d',{side:T.DoubleSide}));
    ceiling.rotation.x = Math.PI / 2; ceiling.position.y = 5.3;

    function inlay(radius,width,y,color) {
      const band = mesh(new T.RingGeometry(radius,radius+width,144),material(color,{side:T.DoubleSide}));
      band.rotation.x=-Math.PI/2; band.position.y=y;
    }
    [12.35,12.47,15,17.59,17.72].forEach(radius=>inlay(radius,.026,.013,'#81cfcf'));
    [12.25,17.70].forEach(radius=>inlay(radius,.07,5.27,'#ff8f98'));
    [12.48,17.48].forEach(radius=>inlay(radius,.035,5.26,'#a4ecdf'));
    const seamMat=material('#426488');
    for(let j=0;j<72;j++){
      const a=j*turn/72;
      const seam=mesh(new T.BoxGeometry(5.8,.008,.018),seamMat);
      seam.position.set(15.05*Math.cos(a),.008,15.05*Math.sin(a));
      seam.rotation.y=-a;
    }
    // Recessed ceiling panels and warm pools of light give the corridor depth.
    const ceilingPanel = material('#384778');
    const ceilingTrim = material('#88d9d5');
    const light = material('#fff0e1');
    for (let j = 0; j < 36; j++) {
      const a = j * turn / 36;
      const panel = mesh(new T.BoxGeometry(4.6, .035, .82), ceilingPanel);
      panel.position.set(15.05 * Math.cos(a), 5.25, 15.05 * Math.sin(a));
      panel.rotation.y = -a;
      const trim = mesh(new T.BoxGeometry(4.3, .04, .035), ceilingTrim);
      trim.position.set(15.05 * Math.cos(a), 5.22, 15.05 * Math.sin(a));
      trim.rotation.y = -a;
      const fixture = mesh(new T.BoxGeometry(.65, .04, .10), light);
      fixture.position.set(15.05 * Math.cos(a), 5.19, 15.05 * Math.sin(a));
      fixture.rotation.y = -a;
    }

    const haloTex=document.createElement('canvas');
    haloTex.width=256;haloTex.height=384;
    const hc=haloTex.getContext('2d');
    hc.scale(1,1.5);
    const glow=hc.createRadialGradient(128,100,3,128,120,129);
    glow.addColorStop(0,'rgba(151,230,236,.48)');
    glow.addColorStop(.52,'rgba(150,193,255,.18)');
    glow.addColorStop(1,'rgba(180,186,255,0)');
    hc.fillStyle=glow;hc.fillRect(0,0,256,256);
    const halo=material('#ffffff',{map:texture(haloTex),transparent:true,depthWrite:false});
    const bronze=material('#ffad9f'), moulding=material('#303663'), mat=material('#e3eff0'), lamp=material('#d4fff4');
    const artMaterials=posters.map(p=>material('#ffffff',{map:texture(p)}));
    const frameBox=new T.BoxGeometry(1.79,2.06,.07);
    const rim=new T.PlaneGeometry(1.74,2.01),mount=new T.PlaneGeometry(1.68,1.95),print=new T.PlaneGeometry(1.57,1.81);
    const lightBar = new T.BoxGeometry(.74,.036,.08);
    function exhibit(angle,inner,index) {
      const group=new T.Group(), r=inner?12.17:17.92;
      group.position.set(r*Math.cos(angle),2.21,r*Math.sin(angle));
      group.rotation.y= Math.PI/2-angle+(inner?0:Math.PI);
      scene.add(group);
      const aura=mesh(new T.PlaneGeometry(3.06,3.95),halo,group);
      aura.position.set(0,.23,.07);
      mesh(frameBox,bronze,group).position.z=.16;
      mesh(rim,moulding,group).position.z=.20;
      mesh(mount,mat,group).position.z=.21;
      const poster=mesh(print,artMaterials[index],group);poster.position.z=.22;
      mesh(lightBar,lamp,group).position.set(0,1.23,.23);
      const captionPlate = mesh(new T.PlaneGeometry(.55,.095), bronze, group);
      captionPlate.position.set(0,-1.16,.22);
      poster.userData={angle,inner,index};
      surfaces.push(poster);
    }
    for(let j=0;j<count*2;j++) {
      exhibit(-j*slot,false,j%count);
      exhibit(-(j+.35)*slot,true,(j+4)%count);
    }

    // A little illustrated crowd: each visitor has independently moving arms and head.
    const visitorInks = ['#ffd98c', '#ff9cad', '#a6f1da', '#e3c5ff'].map(color => material(color));
    const visitorHead = new T.SphereGeometry(.16, 16, 12);
    function limb(group, from, to, thickness, ink) {
      const start = new T.Vector3(...from), end = new T.Vector3(...to);
      const direction = end.clone().sub(start);
      const piece = mesh(new T.CylinderGeometry(thickness, thickness, direction.length(), 8), ink, group);
      piece.position.copy(start).add(end).multiplyScalar(.5);
      piece.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), direction.normalize());
    }
    function visitor(angle, inner, index) {
      const radius = inner ? 13.35 : 16.65;
      const group = new T.Group(), ink = visitorInks[index % visitorInks.length];
      group.position.set(radius * Math.cos(angle), .02, radius * Math.sin(angle));
      group.rotation.y = Math.PI / 2 - angle + (inner ? 0 : Math.PI);
      group.scale.setScalar(index % 3 === 0 ? .9 : 1);
      scene.add(group);
      const head = mesh(visitorHead, ink, group); head.position.set(0, 1.56, 0);
      limb(group, [0, 1.4, 0], [0, .77, 0], .048, ink);
      const arm = new T.Group(); arm.position.set(.02, 1.24, 0); group.add(arm);
      limb(arm, [0, 0, 0], [.21, -.13, .08], .036, ink);
      limb(arm, [.21, -.13, .08], [.14, .08, .16], .036, ink);
      limb(group, [0, 1.25, 0], [-.25, .95, .08], .036, ink);
      limb(group, [0, .77, 0], [-.18, .06, 0], .042, ink);
      limb(group, [0, .77, 0], [.18, .06, .05], .042, ink);
      visitors.push({group, arm, head, phase: index * 1.71});
    }
    // Offset visitors slightly from the frames so that artwork remains clickable.
    for (let position = 0; position < count * 2; position++) {
      const inner = position % 2 === 1;
      visitor(-(position + (inner ? .35 : 0)) * slot + .035, inner, position);
    }
    // Colourful hanging pennants turn the corridor into a playful learning gallery.
    const flags = ['#ff91a8', '#80dfda', '#ffd38a', '#baa4ef'].map(color => material(color, {side:T.DoubleSide}));
    const flagGeometry = new T.ConeGeometry(.13, .27, 3);
    for (let j = 0; j < 108; j++) {
      const a = j * turn / 108;
      const flag = mesh(flagGeometry, flags[j % flags.length]);
      flag.rotation.z = Math.PI;
      flag.position.set(15.05 * Math.cos(a), 4.92 - .09 * (j % 3), 15.05 * Math.sin(a));
    }

  }

  function render(now) {
    frameRequest=0;
    if(!renderer || !visible || !inView || document.hidden) return;
    if (reduceMotion.matches && !motion.disabled) {
      motionPaused = true;
      motion.disabled = true;
      updateMotionButton();
    }
    const elapsed=Math.min(80,now-(render.last || now-16));
    render.last=now;
    const autoMoving = !motionPaused && !reduceMotion.matches && !focused && !drag &&
      !stage.contains(document.activeElement) && now >= resumeAfter;
    if (autoMoving) {
      target.angle -= elapsed * 0.000045;
      select(selectedAt(target.angle));
    }
    const blend=reduceMotion.matches?1:1-Math.exp(-elapsed/230);
    let unsettled=false;
    for(const key of Object.keys(pose)){
      const diff=target[key]-pose[key];
      if(Math.abs(diff)>.00012){pose[key]+=diff*blend;unsettled=true;}
      else pose[key]=target[key];
    }
    if (!motionPaused && !reduceMotion.matches) {
      for (const visitor of visitors) {
        const t = now * .001 + visitor.phase;
        visitor.arm.rotation.z = .25 + Math.sin(t * 1.25) * .25;
        visitor.head.rotation.z = Math.sin(t * .8) * .12;
        visitor.head.position.x = Math.sin(t * .8) * .025;
        visitor.group.rotation.z = Math.sin(t * .65) * .018;
      }
    }
    const a=pose.angle;
    const normalX=Math.cos(a),normalZ=Math.sin(a);
    camera.position.set(pose.radius*normalX,pose.height,pose.radius*normalZ);
    const directionX=normalZ*Math.cos(pose.yaw)+normalX*Math.sin(pose.yaw);
    const directionZ=-normalX*Math.cos(pose.yaw)+normalZ*Math.sin(pose.yaw);
    camera.lookAt(camera.position.x+directionX,pose.height+pose.pitch,camera.position.z+directionZ);
    renderer.render(scene,camera);
    if(unsettled || (!motionPaused && !reduceMotion.matches)) schedule();
  }
  function schedule() {
    if(renderer && visible && inView && !document.hidden && !frameRequest) frameRequest=requestAnimationFrame(render);
  }
  function resize() {
    if(!renderer || !stage.clientWidth || !stage.clientHeight) return;
    renderer.setSize(stage.clientWidth,stage.clientHeight,false);
    camera.aspect=stage.clientWidth/stage.clientHeight;
    if (!focused) target.yaw = walkingYaw();
    camera.fov=camera.aspect<1.4?68:52;camera.updateProjectionMatrix();schedule();
  }
  function walkingYaw() {
    return stage.clientWidth / stage.clientHeight < 1.4 ? .18 : -.12;
  }
  function walk(angle) {
    resumeAfter = performance.now() + 4000;
    if (focused) hint.textContent = walkHint;
    focused=null;
    Object.assign(target,{angle,radius:15.2,yaw:walkingYaw(),height:2.04,pitch:-.05});
    select(selectedAt(angle));schedule();
  }
  function step(direction) {
    if(!renderer) {select(selected+direction);return;}
    const ideal = offset - wrap(selected + direction) * slot;
    const period = count * slot;
    walk(ideal + Math.round((target.angle - ideal) / period) * period);
  }
  function pick(event) {
    resumeAfter = performance.now() + 4000;
    const rect=stage.getBoundingClientRect();
    const cursor=new THREE.Vector2(2*(event.clientX-rect.left)/rect.width-1,1-2*(event.clientY-rect.top)/rect.height);
    const ray=new THREE.Raycaster();ray.setFromCamera(cursor,camera);
    const hit=ray.intersectObjects(surfaces,false)[0];
    const wallHit = ray.intersectObjects(walls,false)[0];
    if(!hit || (wallHit && wallHit.distance < hit.distance)) {if(focused) walk(focused.angle+offset);return;}
    if(focused===hit.object.userData){open.click();return;}
    focused=hit.object.userData;
    hint.textContent = 'Pilih bingkai sekali lagi untuk membuka subjek. Tekan Esc untuk kembali ke galeri.';
    const delta=focused.angle-pose.angle;
    Object.assign(target,{angle:pose.angle+Math.atan2(Math.sin(delta),Math.cos(delta)),radius:focused.inner?15.1:15.0,
      yaw:focused.inner?-Math.PI/2:Math.PI/2,height:2.2,pitch:0});
    select(focused.index);schedule();
  }

  function updateMotionButton() {
    const paused = motionPaused || reduceMotion.matches;
    motion.textContent = paused ? '▶' : 'Ⅱ';
    const label = paused ? 'Mainkan gerakan galeri' : 'Jeda gerakan galeri';
    motion.setAttribute('aria-label', label);
    motion.title = label;
    motion.setAttribute('aria-pressed', String(!paused));
  }
  motion.onclick = () => {
    if (reduceMotion.matches) return;
    motionPaused = !motionPaused;
    updateMotionButton();
    render.last = 0;
    schedule();
  };
  updateMotionButton();
  previous.onclick=()=>step(-1);next.onclick=()=>step(1);
  stage.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1);}
    if(e.key==='Enter' && e.target===stage) open.click();
    if(e.key==='Escape' && focused)walk(focused.angle+offset);
  };
  stage.addEventListener('pointerdown',e=>{
    if(!renderer || e.button!==0 || !e.isPrimary)return;
    stage.setPointerCapture(e.pointerId);
    drag={x:e.clientX,angle:target.angle,moved:false};
  });
  stage.addEventListener('pointermove',e=>{
    if(!drag || !e.isPrimary)return;
    const dx=e.clientX-drag.x;
    if(Math.abs(dx)>6)drag.moved=true;
    if(drag.moved)walk(drag.angle+dx*slot/170);
  });
  stage.addEventListener('pointerup',e=>{
    if(!drag || !e.isPrimary)return;
    if(!drag.moved)pick(e);
    drag=null;
  });
  stage.onpointercancel=stage.onlostpointercapture=()=>{drag=null;};
  stage.addEventListener('wheel',e=>{
    if(!renderer || e.ctrlKey)return;
    const amount=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
    e.preventDefault();walk(target.angle-amount*(e.deltaMode===1?16:1)*slot/420);
  },{passive:false});
  if (!reduceMotion.matches) pose.angle += .055;
  try {makeRoom();select(0);resize();} catch {useFlatGallery();}
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;schedule();}).observe(stage);
  document.addEventListener('visibilitychange',()=>{render.last=0;schedule();});
  reduceMotion.addEventListener('change',()=>{
    motionPaused = reduceMotion.matches;
    motion.disabled = reduceMotion.matches;
    updateMotionButton();
    render.last = 0;
    schedule();
  });
  motion.disabled = reduceMotion.matches;
  return {setVisible(value){visible=value;render.last=0;if(value)resize();}};
};
