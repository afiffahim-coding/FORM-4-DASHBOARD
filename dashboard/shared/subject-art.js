/* Scenes use a 560 by 312 drawing surface. Phase runs from 0 to 1 per loop. */
window.SubjectArt = (() => {
  const turn = 2 * Math.PI;
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const between = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));

  function path(c, points, fill, stroke, width = 1) {
    c.beginPath();
    points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
    if (fill) { c.closePath(); c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  }
  function circle(c, x, y, radius, fill, stroke, width = 1) {
    c.beginPath(); c.arc(x, y, radius, 0, turn);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.lineWidth = width; c.strokeStyle = stroke; c.stroke(); }
  }
  function background(c, top, bottom) {
    const sky = c.createLinearGradient(0, 0, 0, 312);
    sky.addColorStop(0, top); sky.addColorStop(1, bottom);
    c.fillStyle = sky; c.fillRect(0, 0, 560, 312);
  }
  function label(c, str, x, y, color, size = 13, align = 'left') {
    c.fillStyle = color; c.font = size + 'px Consolas, monospace';
    c.textAlign = align; c.fillText(str, x, y); c.textAlign = 'left';
  }
  function grid(c, spacing, color) {
    for (let x = 0; x < 560; x += spacing) path(c, [[x,0],[x,312]], null, color);
    for (let y = 0; y < 312; y += spacing) path(c, [[0,y],[560,y]], null, color);
  }
  function ball(c, x, y, radius, light, mid, dark) {
    const shade = c.createRadialGradient(x-radius*.35,y-radius*.45,0,x,y,radius);
    shade.addColorStop(0,light); shade.addColorStop(.48,mid); shade.addColorStop(1,dark);
    circle(c,x,y,radius,shade);
  }

  function chemistry(c, t) {
    background(c,'#12355c','#07172e'); grid(c,28,'#8fceff13');
    const center = [294,141], angle = 52.25 * Math.PI / 180;
    const theta = turn * t, reach = 112 * Math.sin(angle);
    const atoms = [-1,1].map(side => ({
      x:center[0]+side*reach*Math.cos(theta), y:center[1]+112*Math.cos(angle)+side*reach*Math.sin(theta)*.23,
      depth:side*Math.sin(theta)
    })).sort((a,b)=>a.depth-b.depth);
    function hydrogen(a) {
      path(c,[center,[a.x,a.y]],null,'#91b3c8',15);
      ball(c,a.x,a.y,24+a.depth*3,'#fff','#e2edee','#6d889a');
    }
    hydrogen(atoms[0]);
    ball(c,...center,51,'#ffd7a7','#fc845d','#ac3546');
    const front=atoms[1], dx=front.x-center[0], dy=front.y-center[1], len=Math.hypot(dx,dy);
    path(c,[[center[0]+dx/len*45,center[1]+dy/len*45],[front.x,front.y]],null,'#d3dfe1',13);
    ball(c,front.x,front.y,25+front.depth*3,'#fff','#e2edee','#6d889a');
    path(c,[[263,105],[231,67],[137,67]],null,'#96cfe5'); label(c,'Oksigen',137,58,'#cbf1ff');
    path(c,[[front.x+16,front.y+14],[422,239],[492,239]],null,'#96cfe5');
    label(c,'Hidrogen',425,230,'#cbf1ff'); label(c,'H₂O',35,268,'#ffab84',35);
    for(let x=30;x<535;x+=10) path(c,[[x,288],[x,288-(x%50===30?9:4)]],null,'#87a5b9');
  }

  function history(c,t) {
    background(c,'#f09679','#ffe5aa'); circle(c,408,96,49,'#ffebad');
    // Fine horizontal ink marks give the sky and water different printed textures.
    c.save();c.beginPath();c.arc(408,96,49,0,turn);c.clip();
    for(let i=0;i<8;i++)path(c,[[353,111+i*4],[465,111+i*4]],null,'#ecac8566',1+i*.13);
    c.restore();
    for(let i=0;i<8;i++){
      const x=57+i*7+7*Math.sin(turn*t+i), y=68-i%3*5+3*Math.sin(turn*t*2+i);
      path(c,[[x-3,y-1],[x,y+1],[x+4,y-2]],null,'#745361',1.2);
    }
    const ridge = [[0,192],[34,176],[84,169],[127,143],[162,147],[206,166],[244,151],[298,167],[347,146],[400,158],[454,125],[493,118],[560,156],[560,214],[0,214]];
    path(c,ridge,'#aa747a'); path(c,[[0,193],[73,164],[138,176],[204,168],[274,190],[332,176],[385,170],[443,182],[494,151],[560,166],[560,214],[0,214]],'#645d70');
    c.fillStyle='#34556a'; c.fillRect(0,198,560,114);
    path(c,[[0,178],[44,181],[76,187],[130,189],[149,193],[107,200],[63,203],[0,208]],'#434658');
    // Timber port buildings and a jetty along the shore.
    for(const [x,y,k] of [[3,182,1.05],[44,184,.76],[76,188,.62]]){
      c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#634758';c.fillRect(-4,-12,37,17);
      path(c,[[-11,-12],[-2,-16],[12,-29],[28,-16],[40,-12]],'#3c394a');
      for(let j=1;j<5;j++)c.fillRect(j*6-5,4,2,6);
      c.restore();
    }
    for(let i=0;i<110;i++) {
      const y=202+(i*17)%108,x=((i*83+t*48)%600)-24;
      path(c,[[x,y],[x+8+i%24,y-1]],null,i%4?'#72919c':'#f5c395',1.25);
    }
    for(let i=0;i<32;i++){
      const y=205+i*3,w=(30-i*.6)*(1+.4*Math.sin(2.4*i+turn*t));
      path(c,[[409-w,y],[408+w,y]],null,'#e9b48659',1.5);
    }
    c.save(); c.translate(251+43*Math.sin(turn*t),193+2*Math.cos(2*turn*t)); c.rotate(.015*Math.sin(2*turn*t));
    c.scale(1.15,1.15);
    path(c,[[-95,-12],[-56,2],[64,1],[102,-17],[80,8],[57,16],[-54,17],[-81,8]],'#322e3b');
    path(c,[[-80,-5],[-50,6],[65,5],[94,-9]],null,'#f9cc79',3);
    path(c,[[-64,7],[-46,11],[55,11],[76,6]],null,'#996a62',2);
    path(c,[[-66,0],[-61,-14],[-42,-16],[-37,1]],'#795259','#49394b');
    path(c,[[-70,-13],[-58,-22],[-41,-22],[-32,-14]],'#423749');
    for(let x=-26;x<54;x+=11)circle(c,x,8,1.5,'#e2a668');
    for(const [x,h,w] of [[-24,112,67],[39,80,42]]) {
      path(c,[[x,3],[x,-h-8]],null,'#48364a',3);
      path(c,[[x-2,-h],[x+w,-23],[x+45,-17],[x-16,-19]],'#fff0c1','#654457',1.5);
      path(c,[[x-2,-h],[x+11,-40],[x+w,-23],[x+45,-17],[x-16,-19]],'#e2b47980');
      for(let i=1;i<=5;i++){const f=i/6;path(c,[[x-2-14*f,-h+(h-19)*f],[x-2+(w+2)*f,-h+(h-23)*f]],null,'#b47c67',1.5);}
      path(c,[[x,-h-8],[x-22,-h-5],[x,-h]],'#a54a40');
      path(c,[[x,-h],[-82,0]],null,'#48364a',.8);
    }
    c.restore();
  }

  function science(c,t) {
    background(c,'#c4d7ab','#7fa68f');
    const x = 278,y=276;
    c.save(); c.translate(x,y); c.rotate(-.22+.045*Math.sin(t*turn));
    for(let i=0;i<24;i++){
      const f=i/24, base=-i*10, offset=15*Math.sin(f*2.3);
      const span=87*Math.pow(1-f,.65)*Math.min(1,.35+f*5);
      for(const side of [-1,1]){
        const tip=[offset+span*side,base-36*(1-f)-4];
        path(c,[[offset,base],[offset+span*side*.45,base-18],tip,[offset+span*side*.58,base-4]],i%2?'#205a40':'#317451');
        for(let j=1;j<10;j++){
          const u=j/10, xx=lerp(offset,tip[0],u), yy=lerp(base,tip[1],u);
          path(c,[[xx,yy],[xx+side*(9-5*u),yy-13*(1-u)],[xx+side*10,yy-5],[xx,yy+2]],'#194e38');
        }
      }
    }
    path(c,Array.from({length:25},(_,i)=>[15*Math.sin(i/24*2.3),-i*10]),null,'#d4cb83',2);
    c.restore();
    for(let i=0;i<19;i++){path(c,[[50,51+i*11],[50+(i%3?5:12),51+i*11]],null,'#385d4c');}
    path(c,[[310,187],[384,160],[485,160]],null,'#275942');label(c,'Anak daun',389,151,'#123c2b');
    label(c,'Paku pakis',45,286,'#153d30',18);
  }

  function physics(c,t){
    background(c,'#19223e','#24365b');
    const a=.57*Math.cos(turn*t),pivot=[280,37],length=186;
    c.beginPath();c.arc(...pivot,length,Math.PI/2-.57,Math.PI/2+.57);c.strokeStyle='#8190ac';c.setLineDash([3,6]);c.stroke();c.setLineDash([]);
    path(c,[[164,33],[396,33]],null,'#a2b7d9',6);
    for(let i=0;i<15;i++)path(c,[[165+16*i,30],[174+16*i,17]],null,'#8499b8');
    for(const direction of [-1,1]){circle(c,280+direction*Math.sin(.57)*length,37+Math.cos(.57)*length,15,null,'#9aaac16a');}
    const bob=[280+Math.sin(a)*length,37+Math.cos(a)*length];
    path(c,[pivot,bob],null,'#e1e3d7',2);circle(c,...pivot,6,'#ffb46c');ball(c,...bob,21,'#fff0cd','#ffb468','#a4544c');
    const potential=(1-Math.cos(a))/(1-Math.cos(.57));
    [[potential,'Keupayaan','#ffc482'],[1-potential,'Kinetik','#8cded7']].forEach(([v,n,color],i)=>{
      const x=47+i*246;label(c,n,x,265,'#edf2ff');path(c,[[x,279],[x+204,279]],null,'#4c5e80',7);
      if(v>.002)path(c,[[x,279],[x+204*v,279]],null,color,7);
    });
  }

  function malay(c,t){
    background(c,'#e8c2d0','#d394ae');
    const move=smooth((1-Math.cos(turn*t))/2);
    const tiles=[['ber',73+69*move,'#61334d','#ffe7ce'],['main',286-36*move,'#f8ebce','#432635']];
    tiles.forEach(([word,x,fill,ink],i)=>{
      const y=103+(1-move)*(i?7:-7),w=i?147:108;
      c.fillStyle='#754257';c.fillRect(x+4,y+8,w,92);c.fillStyle=fill;c.fillRect(x,y,w,92);
      c.fillStyle=ink;c.font='bold 41px Georgia';c.textAlign='center';c.fillText(word,x+w/2,y+59);c.textAlign='left';
      path(c,[[x+8,y+78],[x+w-8,y+78]],null,ink);
      label(c,i?'kata dasar':'awalan',x,y-14,'#4c233b');
    });
    path(c,[[70,240],[490,240]],null,'#a16b7d');label(c,'ber + main = bermain',280,271,'#4c233b',20,'center');
  }

  function maths(c,t){
    background(c,'#f2d79f','#e4be7d'); grid(c,24,'#774b2d18');
    const a=[176,221],b=[360,221],v=[268,221-Math.sqrt(3)*92],s=(1-Math.cos(turn*t))/2;
    for(const [p,from,to] of [[a,-1.35,0],[b,Math.PI,Math.PI+1.35]]){
      c.beginPath();c.arc(...p,184,from,to);c.strokeStyle='#9d7557';c.lineWidth=1;c.stroke();
    }
    path(c,[a,b,v],'#9d5e4930','#6a4035',2.5);
    const angle=-1.35*s,tip=[a[0]+184*Math.cos(angle),a[1]+184*Math.sin(angle)],hinge=[(a[0]+tip[0])/2-40,(a[1]+tip[1])/2-87];
    path(c,[a,hinge,tip],null,'#3d4750',5);circle(c,...hinge,8,'#e4b673','#3d4750',3);
    [a,b,v].forEach(([x,y],i)=>{circle(c,x,y,4,'#793e31');label(c,'ABC'[i],x-5,i===2?y-9:y+24,'#562e23',16)});
    label(c,'AB = BC = CA',280,282,'#553128',18,'center');
  }

  function calculus(c,t){
    background(c,'#34294e','#241c3a'); grid(c,27,'#c9b0ed18');
    const X=x=>280+x*83,Y=y=>250-y*49;
    path(c,[[42,250],[524,250]],null,'#b3a0c6');path(c,[[280,277],[280,28]],null,'#b3a0c6');
    path(c,Array.from({length:109},(_,i)=>{const x=(i-54)/25;return [X(x),Y(x*x)]}),null,'#e8cbff',3);
    const x=1.55*Math.sin(turn*t),slope=2*x;
    path(c,[-.87,.87].map(d=>[X(x+d),Y(x*x+slope*d)]),null,'#ffc881',3);
    circle(c,X(x),Y(x*x),6,'#ffcf86','#34294e',2);label(c,'y = x²',38,54,'#efe0ff',23);
    label(c,'Kecerunan = '+slope.toFixed(1),35,287,'#ffd79c',16);
  }

  function islam(c,t){
    background(c,'#074743','#0b343b');
    const star=(x,y,r,rotation)=>Array.from({length:16},(_,i)=>{
      const a=rotation+i*Math.PI/8,length=i%2?r*.69:r;return [x+length*Math.cos(a),y+length*Math.sin(a)];
    });
    for(let i=-1;i<7;i++)for(let j=-1;j<5;j++)path(c,star(i*102+(j%2)*51,j*88,47,0),'#0c4c47','#81b39a55');
    c.save();c.translate(280,152);
    const pulse=(1-Math.cos(turn*t))/2;
    circle(c,0,0,116,'#0d4b46','#bf9f69',2);circle(c,0,0,107,null,'#7da38d');
    for(let i=0;i<8;i++){
      c.save();c.rotate(i*turn/8);
      path(c,[[0,-99],[24,-60],[0,-33],[-24,-60]],'#1f7361','#d4ba88',2);
      path(c,[[0,-90],[9,-62],[0,-47],[-9,-62]],'#83c3a6');
      c.restore();
    }
    c.rotate(pulse*Math.PI/4);path(c,star(0,0,55,0),'#e0bf83','#ffe2a2',2);
    path(c,star(0,0,33,Math.PI/8),'#175b52');circle(c,0,0,8,'#e6cd9c');c.restore();
  }

  function computing(c,t){
    background(c,'#12282e','#182429');grid(c,20,'#b8ffce0b');
    const n=Math.floor(t*16)%16, bits=n.toString(2).padStart(4,'0');
    for(let i=0;i<4;i++){
      const x=65+117*i,on=bits[i]==='1';
      path(c,[[x+40,65],[x+40,107]],null,on?'#a5e0a3':'#54726b',2);
      circle(c,x+40,63,5,on?'#c9ffa9':'#536c64');
      c.fillStyle=on?'#c1e8a5':'#243a39';c.fillRect(x,108,80,92);c.strokeStyle='#8bb7a0';c.strokeRect(x,108,80,92);
      label(c,bits[i],x+40,173,on?'#17302b':'#c4d7c8',48,'center');
      label(c,String(2**(3-i)),x+40,232,'#e1eddf',17,'center');
    }
    label(c,'Perpuluhan  '+n,280,280,'#c1e8a5',20,'center');
  }

  return {
    'kimia':[chemistry,'Struktur molekul air','Model tiga dimensi dua atom hidrogen yang terikat pada satu atom oksigen.',12],
    'sejarah':[history,'Pelayaran di Selat Melaka','Ilustrasi kapal layar di perairan Selat Melaka.',16],
    'science':[science,'Struktur daun paku pakis','Ilustrasi pelepah paku pakis dengan anak daun pada kedua-dua sisi.',12],
    'physics':[physics,'Ayunan bandul','Bandul berayun. Tenaga kinetik mencapai maksimum di titik terendah.',5],
    'bahasa melayu':[malay,'Pembentukan kata berimbuhan','Awalan ber dan kata dasar main bergabung menjadi bermain.',7],
    'maths':[maths,'Pembinaan segi tiga sama sisi','Lengkok jangka lukis bertemu pada bucu ketiga segi tiga sama sisi.',9],
    'add maths':[calculus,'Kecerunan garis tangen','Garis tangen bergerak sepanjang parabola y sama dengan x kuasa dua.',10],
    'pendidikan islam':[islam,'Simetri dalam seni geometri Islam','Bintang lapan penjuru dikelilingi oleh lapan motif berulang.',14],
    'sains komputer':[computing,'Perwakilan binari empat bit','Empat bit memaparkan nombor sifar hingga lima belas bersama nilai perpuluhannya.',16]
  };
})();
