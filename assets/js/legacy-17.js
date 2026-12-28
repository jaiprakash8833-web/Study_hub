/* Study_Hub Phase 1: extracted original inline script 17. */

(() => {
  const canvas = document.getElementById("study-ai-robot");
  const ctx = canvas.getContext("2d");

  let w, h, dpr, t = 0;
  let particles = [];

  function resize() {
    w = innerWidth;
    h = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, 1.5);

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = Array.from({length: 55}, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      s: Math.random() * 2 + .5,
      v: Math.random() * .4 + .1
    }));
  }

  function glow(color, blur) {
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
  }

  function line(x1,y1,x2,y2,color,width=1) {
    ctx.beginPath();
    ctx.moveTo(x1,y1);
    ctx.lineTo(x2,y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function robot(x,y,size) {
    const blink = Math.sin(t * .035) > .985;
    const eyeHeight = blink ? 2 : size * .105;

    ctx.save();
    ctx.translate(x,y);

    // Rotating holographic rings
    for(let i=0;i<3;i++) {
      ctx.save();
      ctx.rotate(t*.009*(i%2 ? -1 : 1) + i);
      ctx.beginPath();
      ctx.ellipse(0,0,size*(.78+i*.13),
        size*(.25+i*.04),0,0,Math.PI*2);
      ctx.strokeStyle = `rgba(0,217,255,${.28-i*.06})`;
      ctx.lineWidth = 1.5;
      glow("#00D9FF",12);
      ctx.stroke();
      ctx.restore();
    }

    ctx.shadowBlur = 0;

    // Antenna
    line(0,-size*.62,0,-size*.87,"#00D9FF",2);
    ctx.beginPath();
    ctx.arc(0,-size*.9,5,0,Math.PI*2);
    ctx.fillStyle="#00FFFF";
    glow("#00FFFF",18);
    ctx.fill();
    ctx.shadowBlur=0;

    // Robot head
    const head = new Path2D();
    head.moveTo(-size*.55,-size*.52);
    head.lineTo(size*.55,-size*.52);
    head.lineTo(size*.65,-size*.22);
    head.lineTo(size*.57,size*.42);
    head.lineTo(size*.32,size*.62);
    head.lineTo(-size*.32,size*.62);
    head.lineTo(-size*.57,size*.42);
    head.lineTo(-size*.65,-size*.22);
    head.closePath();

    ctx.fillStyle="rgba(4,24,46,.82)";
    ctx.fill(head);

    ctx.strokeStyle="#00D9FF";
    ctx.lineWidth=2;
    glow("#00D9FF",16);
    ctx.stroke(head);
    ctx.shadowBlur=0;

    // Inner forehead circuit
    line(-size*.24,-size*.36,0,-size*.43,"#00D9FF",1);
    line(0,-size*.43,size*.24,-size*.36,"#00D9FF",1);

    // Eyes
    for(let side of [-1,1]) {
      const ex=side*size*.29;
      ctx.beginPath();
      ctx.roundRect(ex-size*.12,-size*.12,
        size*.24,eyeHeight,5);
      ctx.fillStyle="#00F5FF";
      glow("#00D9FF",22);
      ctx.fill();
      ctx.shadowBlur=0;

      // Eye frame
      ctx.strokeStyle="rgba(0,217,255,.6)";
      ctx.stroke();
    }

    // Nose / central AI core
    ctx.beginPath();
    ctx.arc(0,size*.15,size*.065,0,Math.PI*2);
    ctx.fillStyle="#00FFFF";
    glow("#00FFFF",18);
    ctx.fill();
    ctx.shadowBlur=0;

    // Mouth / voice indicator
    for(let i=0;i<7;i++) {
      const bh=(Math.sin(t*.08+i*.8)+1)*size*.025+2;
      ctx.fillStyle="#00D9FF";
      ctx.fillRect((i-3)*size*.075,
        size*.37-bh/2,size*.035,bh);
    }

    // Side ear modules
    for(let side of [-1,1]) {
      ctx.strokeStyle="#00D9FF";
      ctx.lineWidth=2;
      ctx.strokeRect(side*size*.58-size*.04,
        -size*.05,size*.08,size*.23);
      glow("#00D9FF",10);
      ctx.strokeRect(side*size*.62-size*.035,
        size*.08,size*.07,size*.12);
      ctx.shadowBlur=0;
    }

    ctx.restore();
  }

  function circuits() {
    for(let i=0;i<12;i++) {
      const x=(i*137+t*.22)%w;
      const y=(i*91+40)%h;
      ctx.strokeStyle="rgba(0,217,255,.15)";
      ctx.lineWidth=1;
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(x+25,y);
      ctx.lineTo(x+25,y+18);
      ctx.stroke();

      ctx.fillStyle="#00D9FF";
      ctx.fillRect(x+22,y+15,4,4);
    }
  }

  function drawParticles() {
    particles.forEach(p=>{
      p.y-=p.v;
      if(p.y<0) {
        p.y=h;
        p.x=Math.random()*w;
      }

      ctx.beginPath();
      ctx.arc(p.x,p.y,p.s,0,Math.PI*2);
      ctx.fillStyle="rgba(0,217,255,.65)";
      glow("#00D9FF",8);
      ctx.fill();
      ctx.shadowBlur=0;
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    t++;

    ctx.clearRect(0,0,w,h);

    circuits();
    drawParticles();

    const size=Math.min(w*.14,82);
const x=w*.82;
const y=h*.28+Math.sin(t*.018)*4;

robot(x,y,size);
  }
  resize();
  addEventListener("resize",resize);
  animate();
})();
