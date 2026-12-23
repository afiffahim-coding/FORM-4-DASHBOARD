/* Alternative animated art exists only in the private design preview. */
(() => {
 const loop=Math.PI*2;
 const circle=(c,x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,loop);c.fillStyle=color;c.fill()};
 const text=(c,value,x,y,size,color,font='sans-serif')=>{c.fillStyle=color;c.font=`700 ${size}px ${font}`;c.fillText(value,x,y)};
 const round=(c,x,y,w,h,r,color)=>{c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
 window.SubjectArt['bahasa melayu']=[(c,t)=>{
  c.fillStyle='#173e45';c.fillRect(0,0,560,312);
  for(let i=0;i<28;i++){circle(c,20+(i*73)%530,18+(i*47)%280,1.5,'#7cd6bc')}
  const lift=Math.sin(t*loop)*7;
  round(c,87,45+lift,386,221,20,'#f8d8b6');round(c,99,57+lift,362,197,12,'#fff2dc');
  c.fillStyle='#fe9b82';c.fillRect(99,57+lift,362,30);
  text(c,'KATA',139,148+lift,60,'#164f52','Georgia');text(c,'cerita',275,193+lift,44,'#c24e55','Georgia');
  c.strokeStyle='#268f80';c.lineWidth=3;c.beginPath();c.moveTo(138,163+lift);c.lineTo(273,163+lift);c.stroke();
  circle(c,412,121+lift,18,'#73d7bd');text(c,'\u2726',399,130+lift,26,'#164f52');
 },'Kata membentuk cerita','Kad perkataan dan cerita bergerak perlahan.',8];
 window.SubjectArt['maths']=[(c,t)=>{
  c.fillStyle='#183e9d';c.fillRect(0,0,560,312);
  c.strokeStyle='#79b8ff35';c.lineWidth=1;for(let i=0;i<560;i+=28){c.beginPath();c.moveTo(i,0);c.lineTo(i,312);c.stroke()}for(let i=0;i<312;i+=28){c.beginPath();c.moveTo(0,i);c.lineTo(560,i);c.stroke()}
  const shift=Math.sin(t*loop)*9;
  c.save();c.translate(185,159+shift);c.rotate(.15);round(c,-65,-65,130,130,22,'#ffb162');text(c,'+',-29,28,76,'#1b3375');c.restore();
  circle(c,337,120-shift,56,'#ffe285');text(c,'\u00f7',305,144-shift,65,'#1b3375');
  c.fillStyle='#85e2ce';c.beginPath();c.moveTo(341,165);c.lineTo(421,256);c.lineTo(263,256);c.closePath();c.fill();text(c,'\u00d7',315,242,60,'#12476a');
  text(c,'1',78,91,26,'#fff4cd');text(c,'2',453,85,26,'#fff4cd');text(c,'3',105,254,26,'#fff4cd');
 },'Nombor, bentuk dan corak','Bentuk dan simbol matematik bergerak lembut.',7];
 window.SubjectArt['add maths']=[(c,t)=>{
  c.fillStyle='#251d35';c.fillRect(0,0,560,312);c.strokeStyle='#ffffff16';c.lineWidth=1;
  for(let x=0;x<560;x+=35){c.beginPath();c.moveTo(x,0);c.lineTo(x,312);c.stroke()}for(let y=0;y<312;y+=35){c.beginPath();c.moveTo(0,y);c.lineTo(560,y);c.stroke()}
  c.strokeStyle='#ff9a8e';c.lineWidth=2;c.beginPath();c.moveTo(60,245);c.lineTo(501,245);c.moveTo(95,271);c.lineTo(95,33);c.stroke();
  c.strokeStyle='#facb6d';c.lineWidth=5;c.beginPath();for(let x=112;x<=460;x+=2){let y=210-Math.pow((x-286)/16,2)*.8;if(x===112)c.moveTo(x,y);else c.lineTo(x,y)}c.stroke();
  let x=210+Math.sin(t*loop)*70,y=210-Math.pow((x-286)/16,2)*.8;circle(c,x,y,8,'#ff8f9b');circle(c,x,y,3,'#ffffff');
  text(c,'f(x)',372,70,39,'#ffbdaf','Georgia');text(c,'\u0394',423,200,35,'#73d5c6','Georgia');
 },'Jejak fungsi dan perubahan','Titik bergerak pada graf fungsi.',8];
})();
