// Clebsch's cubic surface: five numbers with sum 0 and sum of cubes 0.
// The five numbers are x, y, z, -s/2+c, -s/2-c where s = x+y+z.
(() => {
  const c = 1, R = 3.1;
  const lines = (() => {
    const w = p => (p[3] - p[4]) / (2 * c), out = [];
    const add = (u, v) => {
      const a = w(u), b = w(v), d = [0, 1, 2].map(i => b * u[i] - a * v[i]), l = Math.hypot(...d);
      const [p, q] = Math.abs(a) > Math.abs(b) ? [u, a] : [v, b];
      const o = [0, 1, 2].map(i => p[i] / q), D = d.map(x => x / l), k = o[0] * D[0] + o[1] * D[1] + o[2] * D[2];
      out.push([o.map((x, i) => x - k * D[i]), D]);
    };
    for (let m = 0; m < 5; m++) {
      const [a, b, e, f] = [0, 1, 2, 3, 4].filter(i => i !== m);
      for (const [i, j, k, l] of [[a, b, e, f], [a, e, b, f], [a, f, b, e]]) {
        const u = [0, 0, 0, 0, 0], v = [0, 0, 0, 0, 0]; u[i] = 1; u[j] = -1; v[k] = 1; v[l] = -1; add(u, v);
      }
    }
    const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map(p => [x, ...p]));
    for (const p of perms([1, 2, 3, 4])) if (p[0] < p[3]) {
      const t = [0, ...p].map(k => k * 2 * Math.PI / 5); add(t.map(Math.cos), t.map(Math.sin));
    }
    return out;
  })();
  window.clebschLines = lines;
  const FS = `precision highp float;uniform vec2 res;uniform mat3 rot;uniform vec3 P[27];uniform vec3 D[27];uniform float show;
  float ev(vec4 k,float t){return ((k.x*t+k.y)*t+k.z)*t+k.w;}
  void main(){
    vec2 uv=(2.*gl_FragCoord.xy-res)/min(res.x,res.y)*${(R * 1.03).toFixed(3)};
    float dist=11.;vec3 o=rot*vec3(0,0,dist),d=rot*normalize(vec3(uv*1.04,-dist));
    float b=dot(o,d),h=b*b-dot(o,o)+${(R * R).toFixed(3)};gl_FragColor=vec4(0);if(h<0.)return;
    h=sqrt(h);float t0=-b-h,t1=-b+h;o+=d*t0;t1-=t0;
    float so=dot(o,vec3(1)),sd=dot(d,vec3(1));vec2 a2=-so*.5+vec2(1,-1)*${c.toFixed(2)};float b2=-sd*.5;
    vec4 k=vec4(dot(d*d,d)+2.*b2*b2*b2,3.*(dot(o,d*d)+(a2.x+a2.y)*b2*b2),3.*(dot(o*o,d)+dot(a2,a2)*b2),dot(o*o,o)+a2.x*a2.x*a2.x+a2.y*a2.y*a2.y);
    float qa=3.*k.x,qb=2.*k.y,qc=k.z,ds=qb*qb-4.*qa*qc;float r1=0.,r2=t1;
    if(ds>0.){float s=sqrt(ds),q=-.5*(qb+(qb<0.?-s:s));float u=q/(abs(qa)<1e-6?1e-6:qa),v=qc/(abs(q)<1e-6?1e-6:q);r1=clamp(min(u,v),0.,t1);r2=clamp(max(u,v),0.,t1);}
    float lo=-1.,hi;
    if(ev(k,0.)*ev(k,r1)<0.){lo=0.;hi=r1;}else if(ev(k,r1)*ev(k,r2)<0.){lo=r1;hi=r2;}else if(ev(k,r2)*ev(k,t1)<0.){lo=r2;hi=t1;}
    if(lo<0.)return;float sg=ev(k,lo);
    for(int i=0;i<26;i++){float m=.5*(lo+hi);if(ev(k,m)*sg>0.)lo=m;else hi=m;}
    vec3 p=o+d*lo;float s=dot(p,vec3(1));
    vec3 n=normalize(3.*p*p-.75*s*s-3.*${(c * c).toFixed(2)});
    float side=dot(n,d);if(side>0.)n=-n;
    vec3 L=normalize(rot*vec3(-.5,.9,.8));float df=max(dot(n,L),0.),sp=pow(max(dot(n,normalize(L-d)),0.),40.);
    vec3 col=side>0.?vec3(.80,.10,.38):vec3(.97,.56,.70);
    col*=.5+.62*df;col+=.22*sp;
    float m=9.;for(int i=0;i<27;i++){m=min(m,length(cross(p-P[i],D[i])));}
    float px=2.2*${R.toFixed(2)}/min(res.x,res.y);
    col=mix(mix(col,vec3(1.,.80,.25)*(.82+.25*df),show),col,smoothstep(.026,.026+2.*px,m));
    gl_FragColor=vec4(col,1);}`;
  function mount(el) {
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    cv.setAttribute('role', 'img'); cv.tabIndex = 0;
    cv.setAttribute('aria-label', 'A smooth cubic surface with 27 straight lines drawn on it. Use the arrow keys to turn it.');
    el.append(cv);
    const fail = () => { cv.remove(); el.insertAdjacentHTML('beforeend', '<p>Your browser cannot draw this 3D picture (WebGL is off). The text still makes sense without it.</p>'); };
    if (!gl) return fail();
    const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [gl.FRAGMENT_SHADER, FS]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(sh)); return fail(); }
      gl.attachShader(pr, sh);
    }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n);
    gl.uniform3fv(U('P'), lines.flatMap(l => l[0])); gl.uniform3fv(U('D'), lines.flatMap(l => l[1]));
    let yaw = .5, pitch = .35, show = 1, vis = false, held = false, last = 0, raf = 0;
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    // The surface's symmetry axis (1,1,1) is turned to point up.
    const A = [[1 / Math.SQRT2, -1 / Math.SQRT2, 0], [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)], [-1 / Math.sqrt(6), -1 / Math.sqrt(6), 2 / Math.sqrt(6)]];
    function draw() {
      const dpr = Math.min(Math.max(devicePixelRatio || 1, 1.6), 2), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
      if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      gl.viewport(0, 0, w, h);
      const [a, b, x, y] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
      const V = [[a, 0, -b], [b * y, x, a * y], [b * x, -y, a * x]]; // camera axes: right, up, back
      const M = V.flatMap(v => [0, 1, 2].map(j => v[0] * A[0][j] + v[1] * A[1][j] + v[2] * A[2][j]));
      gl.uniformMatrix3fv(U('rot'), false, M); gl.uniform2f(U('res'), w, h); gl.uniform1f(U('show'), show);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function tick(t) { raf = 0; if (!vis || still) return; if (!held) yaw += Math.min(t - last, 50) * .00016; last = t; draw(); raf = requestAnimationFrame(tick); }
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) { draw(); if (!raf) raf = requestAnimationFrame(tick); } }).observe(cv);
    new ResizeObserver(draw).observe(cv);
    let px, py;
    cv.onpointerdown = e => { held = true; px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (!held) return; yaw -= (e.clientX - px) * .008; pitch = Math.max(-1.5, Math.min(1.5, pitch + (e.clientY - py) * .008)); px = e.clientX; py = e.clientY; draw(); };
    cv.onpointerup = cv.onpointercancel = () => { held = false; };
    cv.onkeydown = e => { const k = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (!k) return; e.preventDefault(); yaw += k[0]; pitch = Math.max(-1.5, Math.min(1.5, pitch + k[1])); draw(); };
    return { lines(v) { show = v ? 1 : 0; draw(); } };
  }
  window.mountSurface = mount;
  document.querySelectorAll('[data-surface]').forEach(mount);
})();
