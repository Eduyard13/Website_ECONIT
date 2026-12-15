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
    gl_Position=vec4(X*.89,(Y+pose.z)*.856,-Z*.35,1.);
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
        [.63,-.04,-.648][i]+(1-i)*gap+.025*Math.sin(t+i),0);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    }
  };
}
export async function start(host){
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  reduced.addEventListener("change",()=>host.classList.toggle("rendered",!reduced.matches&&!!host.querySelector("canvas")));
  if(reduced.matches)return;
  const images=Array.from(host.querySelectorAll("img"));
  await Promise.all(images.map(img=>img.decode()));
  let draw,paused=false,freeze=0;
  const toggle=document.createElement("button");
  toggle.className="motion";
  function label(){
    toggle.textContent=paused?"▶":"Ⅱ";
    toggle.setAttribute("aria-label",paused?"Продолжить анимацию":"Приостановить анимацию");
  }
  label();
  host.after(toggle);
  toggle.onclick=()=>{
    paused=!paused;
    host.classList.toggle("paused",paused);
    label();
    if(!draw)return;
    if(paused)freeze=performance.now();
    else {begin+=performance.now()-freeze;resume()}
  };
  draw=scene(host,images);
  if(!draw)return;
  let x=0,y=0,dx=0,dy=0,frame=0,visible=false,begin=performance.now(),last=0;
  host.onpointermove=host.onpointerdown=e=>{
    const r=host.getBoundingClientRect();
    dx=((e.clientX-r.left)/r.width-.5)*.28;
    dy=((e.clientY-r.top)/r.height-.5)*.12;
  };
  host.onpointerleave=host.onpointercancel=()=>{dx=dy=0};
  function render(now){
    if(paused||!visible||reduced.matches)return;
    frame=requestAnimationFrame(render);
    if(now-last<30)return;
    last=now;
    const t=(now-begin)/1000, intro=Math.exp(-2*t),scroll=Math.min(1,scrollY/host.clientHeight);
    x+=(dx-x)*.12;y+=(dy-y)*.12;
    draw(x+.124*Math.sin(t*1.1)-intro*.23,y+.024*Math.cos(t),-.29*intro+.06*Math.sin(t*1.55)+scroll*.074,t*1.35);
  }
  function resume(){cancelAnimationFrame(frame);frame=requestAnimationFrame(render)}
  reduced.addEventListener("change",resume);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(host);
}
