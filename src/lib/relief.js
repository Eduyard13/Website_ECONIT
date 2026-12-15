// Three textured relief meshes. Reconstruct the visible diamond faces in
// orthographic space and derive micro-relief from the local texture.
function scene(host, images, wake) {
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
  new ResizeObserver(()=>{resize();wake()}).observe(host);
  canvas.addEventListener("webglcontextlost",()=>{host.classList.remove("rendered");wake()});
  host.append(canvas);
  host.classList.add("rendered");
  return (yaw,pitch,gap)=>{
    gl.clear(gl.COLOR_BUFFER_BIT);
    for(let i=2;i>=0;i--){
      gl.bindTexture(gl.TEXTURE_2D,textures[i]);
      gl.uniform4f(pose,yaw*(1+(1-i)*.18),pitch,
        (1-i)*(.265+.39*gap)-.014,gap);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    }
  };
}
export async function start(host){
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const images=Array.from(host.querySelectorAll("img"));
  await Promise.all(images.map(img=>img.decode().catch(()=>{})));
  let draw,frame=0,visible=true,x=0,y=0,dx=0,dy=0;
  try{draw=scene(host,images,wake)}catch{host.classList.remove("rendered")}
  const startTime=performance.now();
  let intro=!reduced.matches&&scrollY<=0;
  let gap=intro?1:progress();
  function progress(){
    const distance=innerWidth>760?Math.min(innerHeight*.30,innerWidth*.19):Math.min(220,innerWidth*.48);
    return Math.max(0,Math.min(1,scrollY/distance));
  }
  function wake(){
    if(visible&&!frame)frame=requestAnimationFrame(paint);
  }
  function paint(now){
    frame=0;
    if(!visible)return;
    const phase=Math.max(0,Math.min(1,(now-startTime-350)/1600));
    if(phase===1||scrollY>0||reduced.matches)intro=false;
    const target=intro?1-phase*phase*(3-2*phase):progress();
    const ease=(a,b)=>reduced.matches||Math.abs(a-b)<.0005?b:a+(b-a)*.22;
    gap=ease(gap,target);
    x=ease(x,dx);y=ease(y,dy);
    host.dataset.gap=gap.toFixed(3);
    const strength=reduced.matches ? .45 : 1;
    if(draw&&host.classList.contains("rendered")){
      draw(x*strength,y*strength,gap);
    }else{
      images.forEach((img,i)=>{
        const center=[.25,.56,.75][i];
        const dest=.5+(i-1)*(.13+.193*gap);
        img.style.setProperty("--shift",((dest-center)*195)+"%");
        img.style.setProperty("--zoom",String(.96-.32*gap));
        img.style.transform="translate3d("+x*strength*(14-i*4)+"%,var(--shift),0) rotateY("+x*strength*35+"deg) rotateX("+(-y*strength*50)+"deg) scale(var(--zoom))";
      });
    }
    if(intro||gap!==target||x!==dx||y!==dy)wake();
  }
  addEventListener("scroll",wake,{passive:true});
  addEventListener("resize",wake);
  host.onpointermove=e=>{
    if(e.pointerType==="touch")return;
    const r=host.getBoundingClientRect();
    dx=((e.clientX-r.left)/r.width-.5)*.32;
    dy=((e.clientY-r.top)/r.height-.5)*.13;
    wake();
  };
  host.onpointerleave=()=>{dx=dy=0;wake()};
  reduced.onchange=wake;
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(host);
  paint(startTime);
}
