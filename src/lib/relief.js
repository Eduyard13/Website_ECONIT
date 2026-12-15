// Three textured relief meshes. Reconstruct the visible diamond faces in
// orthographic space and derive micro-relief from the local texture.
function scene(host, images) {
  const canvas=document.createElement("canvas");
  const gl=canvas.getContext("webgl2",{alpha:true,antialias:true});
  if(!gl) return null;
  const program=gl.createProgram();
  function shader(type,source){
    const sh=gl.createShader(type);
    gl.shaderSource(sh,"#version 300 es\n"+source);
    gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program,sh);
  }
  shader(gl.VERTEX_SHADER,`
  precision highp float;
  layout(location=0) in vec2 uv;
  uniform sampler2D rock;
  uniform vec4 pose;
  out vec2 tex;
  out float light;
  void main(){
    tex=uv;
    float x=uv.x*2.-1., y=uv.y;
    float edge=.82-.36*abs(x);
    float grain=dot(textureLod(rock,uv,1.).rgb,vec3(.25,.55,.2));
    float depth=clamp((min(y,edge)-.43)*1.95,-.8,.8)+grain*.045;
    float a=pose.x,b=pose.y;
    float X=x*cos(a)+depth*sin(a);
    float Z=depth*cos(a)-x*sin(a);
    float Y=(.5-y)*cos(b)-Z*sin(b);
    gl_Position=vec4(X*(.96-.19*pose.w),Y*(.93-.29*pose.w)+pose.z,-Z*.35,1.);
    light=1.+a*x*.35+b*(grain-.5);
  }`);
  shader(gl.FRAGMENT_SHADER,`
  precision highp float;
  uniform sampler2D rock;
  in vec2 tex;
  in float light;
  out vec4 color;
  void main(){ vec4 c=texture(rock,tex); if(c.a<.02)discard; color=vec4(c.rgb*light,c.a); }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error("link");
  gl.useProgram(program);
  const points=[],indices=[],n=128;
  for(let y=0;y<=n/2;y++)for(let x=0;x<=n;x++){
    points.push(x/n,y*2/n);
    const i=y*(n+1)+x;
    if(x<n && y<n/2)indices.push(i,i+1,i+n+1,i+n+1,i+1,i+n+2);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
  gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.enableVertexAttribArray(0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  const textures=images.map(img=>{
    const t=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    gl.generateMipmap(gl.TEXTURE_2D);
    return t;
  });
  const pose=gl.getUniformLocation(program,"pose");
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const resize=()=>{
    const width=Math.min(1536,Math.round(host.clientWidth*devicePixelRatio));
    if(canvas.width===width&&canvas.height===width)return;
    canvas.width=width;
    canvas.height=canvas.width;
    gl.viewport(0,0,canvas.width,canvas.height);
  };
  resize();
  new ResizeObserver(resize).observe(host);
  canvas.addEventListener("webglcontextlost",()=>host.classList.remove("rendered"));
  host.append(canvas);
  host.classList.add("rendered");
  return (yaw,pitch,gap,t)=>{
    gl.clear(gl.COLOR_BUFFER_BIT);
    for(let i=2;i>=0;i--){
      gl.bindTexture(gl.TEXTURE_2D,textures[i]);
      gl.uniform4f(pose,yaw+(1-i)*.043*Math.sin(t),pitch,
        (1-i)*(.265+.39*gap)-.014+.008*Math.sin(t+i),gap);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    }
  };
}
export async function start(host){
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const images=Array.from(host.querySelectorAll("img"));
  let draw, paused=false, manual=null, visible=true, frame=0, last=0;
  let gap=1, x=0,y=0,dx=0,dy=0;
  const control=document.createElement("button");
  control.className="separate";
  host.after(control);
  const pause=document.createElement("button");
  pause.className="motion";
  control.after(pause);
  function label(){
    pause.textContent=paused?"▶":"Ⅱ";
    pause.setAttribute("aria-label",paused?"Продолжить анимацию":"Приостановить анимацию");
  }
  let optIn=false;
  try { optIn=localStorage.getItem("econit-motion")==="on" } catch {}
  const minimal=()=>reduced.matches&&!optIn;
  let begin=0,assembling=false,ready=false;
  function progress(){
    const distance=innerWidth>760?Math.min(innerHeight*.30,innerWidth*.19):Math.min(220,innerWidth*.48);
    return manual??Math.max(0,Math.min(1,scrollY/distance));
  }
  function paint(now){
    const t=(now-begin)/1000;
    const phase=Math.min(1,Math.max(0,(t-.4)/1.65));
    if(phase===1||scrollY>0)assembling=false;
    const target=assembling?1-phase*phase*(3-2*phase):progress();
    gap+=(target-gap)*(minimal()?1:.24);
    if(Math.abs(target-gap)<.001)gap=target;
    host.dataset.gap=gap.toFixed(3);
    x+=(dx-x)*.12;y+=(dy-y)*.12;
    const text=gap>.5?"Собрать слои":"Раздвинуть слои";
    if(control.textContent!==text)control.textContent=text;
    if(!minimal()&&draw&&host.classList.contains("rendered")){
      draw(x+.045*Math.sin(t),y+.015*Math.cos(t),gap,t);
    }else{
      images.forEach((img,i)=>{
        const center=[.25,.56,.75][i];
        const dest=.5+(i-1)*(.13+.193*gap);
        img.style.setProperty("--shift",((dest-center)*195)+"%");
        img.style.setProperty("--zoom",String(.96-.32*gap));
      });
    }
  }
  function loop(now){
    frame=0;
    if(!ready||!visible||paused)return;
    if(minimal()||now-last>20){last=now;paint(now)}
    if(!minimal())wake();
  }
  function wake(){
    if(!frame&&ready&&visible&&!paused)frame=requestAnimationFrame(loop);
  }
  function restart(){
    if(!ready)return;
    paused=false;manual=null;label();
    pause.classList.toggle("enable",minimal());
    if(minimal()){
      pause.textContent="▶ Анимация";
      pause.setAttribute("aria-label","Включить анимацию слоёв");
      host.classList.remove("rendered");
    }else{
      if(!draw){
        try{draw=scene(host,images)}catch{draw=null}
      }
      host.classList.toggle("rendered",!!draw);
    }
    assembling=!minimal()&&scrollY===0;
    gap=assembling?1:progress();
    begin=performance.now();
    paint(begin);wake();
  }
  control.onclick=host.onclick=()=>{
    assembling=false;manual=(manual??gap)>.5?0:1;
    paused=false;if(!minimal())label();wake();
  };
  pause.onclick=()=>{
    if(minimal()){
      optIn=true;
      try{localStorage.setItem("econit-motion","on")}catch{}
      restart();return;
    }
    if(reduced.matches){
      optIn=false;
      try{localStorage.removeItem("econit-motion")}catch{}
      restart();return;
    }
    paused=!paused;label();wake();
  };
  addEventListener("scroll",()=>{manual=null;wake()},{passive:true});
  addEventListener("resize",wake);
  host.onpointermove=e=>{
    const r=host.getBoundingClientRect();
    dx=((e.clientX-r.left)/r.width-.5)*.24;
    dy=((e.clientY-r.top)/r.height-.5)*.1;
  };
  host.onpointerleave=()=>{dx=dy=0};
  reduced.onchange=restart;
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(host);
  await Promise.all(images.map(img=>img.decode().catch(()=>{})));
  ready=true;restart();
}
