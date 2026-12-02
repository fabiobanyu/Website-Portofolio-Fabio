(() => {
  const canvas = document.querySelector('#sculpture');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const controls = [...document.querySelectorAll('[data-form]')];
  const tau = Math.PI * 2;
  const columns = 146, rows = 28;
  let form = 'simpul', turn = -.44, tilt = -.38, pointer, lastX, frame, vertices = [];
  const unit = a => { const length = Math.hypot(...a) || 1; return a.map(x => x / length); };
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  function center(t) {
    if (form === 'orbit') return [1.08*Math.cos(t),.43*Math.sin(2*t+.4),.8*Math.sin(t)];
    const r = .85 + .33*Math.cos(3*t);
    return [r*Math.cos(2*t), .69*Math.sin(3*t), r*Math.sin(2*t)];
  }
  function rebuild() {
    vertices = [];
    for(let i=0;i<=columns;i++){
      const t = i/columns*tau;
      const c = center(t), next = center(t+.001);
      const tangent = unit(next.map((x,k)=>x-c[k]));
      const left = unit(cross(tangent,[0,1,0])), up = cross(left,tangent);
      for(let j=0;j<=rows;j++){
        const s = j/rows*tau;
        const normal = left.map((x,k)=>x*Math.cos(s)+up[k]*Math.sin(s));
        const r = form === 'orbit' ? .34+.1*Math.sin(3*t) : .245;
        vertices.push({point:c.map((x,k)=>x+r*normal[k]),normal});
      }
    }
  }
  function rotate([x,y,z]){
    const ax=x*Math.cos(turn)+z*Math.sin(turn), az=-x*Math.sin(turn)+z*Math.cos(turn);
    const ay=y*Math.cos(tilt)-az*Math.sin(tilt);
    const angle=-.23;
    return [ax*Math.cos(angle)-ay*Math.sin(angle),ax*Math.sin(angle)+ay*Math.cos(angle),y*Math.sin(tilt)+az*Math.cos(tilt)];
  }
  function paint(){
    frame=0;
    const {width:w,height:h}=canvas.getBoundingClientRect();
    if(!w || !h) return;
    const dpi=Math.min(devicePixelRatio || 1,2);
    const bw=Math.round(w*dpi),bh=Math.round(h*dpi);
    if(canvas.width!==bw || canvas.height!==bh){canvas.width=bw;canvas.height=bh;}
    ctx.setTransform(dpi,0,0,dpi,0,0);ctx.clearRect(0,0,w,h);
    const projected=vertices.map(v=>{
      const [x,y,z]=rotate(v.point),n=rotate(v.normal), perspective=4.9/(4.9-z*.25);
      return {x:x*perspective,y:-y*perspective,z,light:Math.max(0,n[0]*-.45+n[1]*.65+n[2]*.60)};
    });
    let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
    for(const p of projected){minX=Math.min(minX,p.x);maxX=Math.max(maxX,p.x);minY=Math.min(minY,p.y);maxY=Math.max(maxY,p.y);}
    const scale=Math.min(w*.82/(maxX-minX),h*.78/(maxY-minY));
    const mx=(minX+maxX)/2,my=(minY+maxY)/2;
    for(const p of projected){p.x=w*.51+(p.x-mx)*scale;p.y=h*.5+(p.y-my)*scale;}
    const quads=[];
    for(let i=0;i<columns;i++)for(let j=0;j<rows;j++){
      const a=i*(rows+1)+j,b=a+rows+1;
      const points=[projected[a],projected[b],projected[b+1],projected[a+1]];
      quads.push({points,z:points.reduce((v,p)=>v+p.z,0),i,j});
    }
    quads.sort((a,b)=>a.z-b.z);
    for(const {points:p,i,j} of quads){
      const light=p[0].light, tone=27+light*41+(i%2?3:0);
      ctx.fillStyle='hsl(232 77% '+tone+'%)';ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.7;
      ctx.beginPath();ctx.moveTo(p[0].x,p[0].y);for(let k=1;k<4;k++)ctx.lineTo(p[k].x,p[k].y);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.strokeStyle='rgba(12,24,116,.69)';ctx.lineWidth=i%3===0?.85:.45;
      ctx.beginPath();ctx.moveTo(p[0].x,p[0].y);ctx.lineTo(p[3].x,p[3].y);ctx.stroke();
      if(j%2===0){ctx.fillStyle='rgba(222,230,255,.80)';ctx.fillRect(p[0].x,p[0].y, .85,.85);}
    }
    canvas.previousElementSibling.hidden=true;
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(paint);}
  canvas.addEventListener('pointerdown',e=>{pointer=e.pointerId;lastX=e.clientX;canvas.setPointerCapture(pointer);});
  canvas.addEventListener('pointermove',e=>{if(e.pointerId!==pointer)return;turn+=(e.clientX-lastX)*.014;lastX=e.clientX;schedule();});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,()=>{pointer=undefined;});
  canvas.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();turn+=e.key==='ArrowRight'?.22:-.22;schedule();});
  for(const button of controls)button.addEventListener('click',()=>{
    form=button.dataset.form;turn=-.44;
    controls.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));rebuild();schedule();
  });
  rebuild();new ResizeObserver(schedule).observe(canvas);
})();
