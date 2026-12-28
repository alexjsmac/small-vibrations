import{C as e,D as t,S as n,a,d,g,i,p,s,u}from"./three-B7YDXJwi.js";var l=class{group;mesh;points;uniforms;disposables=[];async init(l){let{scene:o,seed:f,quality:c}=l,m=function(e){return function(){let t=e+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}}(f),h=m()*.2-.1;o.background=new s(1328734),o.fog=new u(664112,4,12),this.group=new d,o.add(this.group);let r=new p(1.2,4);this.disposables.push(r),this.uniforms={uTime:{value:0}};let _=new t({uniforms:{...this.uniforms,uCream:{value:new s(0xece4cf)},uTeal:{value:new s(2055546).offsetHSL(h,0,0)},uSeed:{value:m()*100}},vertexShader:`
        uniform float uTime;
        uniform float uSeed;
        varying vec3 vNormal;
        varying float vNoise;

        // hash & noise
        float hash(vec3 p) {
          p = fract(p * 0.3183099 + uSeed);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }
        float noise(vec3 p) {
          vec3 i = floor(p);
          vec3 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
            f.z);
        }

        void main() {
          vec3 p = position;
          float n = noise(p * 1.6 + uTime * 0.15);
          p += normal * (n - 0.5) * 0.35;
          vNormal = normalize(normalMatrix * normal);
          vNoise = n;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uCream;
        uniform vec3 uTeal;
        varying vec3 vNormal;
        varying float vNoise;

        void main() {
          float l = clamp(dot(vNormal, normalize(vec3(0.4, 0.7, 0.6))) * 0.5 + 0.5, 0.0, 1.0);
          // duotone halftone-ish shading
          float band = smoothstep(0.35, 0.65, l + (vNoise - 0.5) * 0.5);
          vec3 col = mix(uTeal, uCream, band);
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.disposables.push(_),this.mesh=new g(r,_),this.group.add(this.mesh);let v=Math.min(c.particleBudget,c.level===`full`?12e3:2e3),y=new Float32Array(v*3);for(let e=0;e<v;e++){let t=1.6+m()*1.6,n=m()*Math.PI*2,a=Math.acos(2*m()-1);y[e*3+0]=t*Math.sin(a)*Math.cos(n),y[e*3+1]=t*Math.sin(a)*Math.sin(n),y[e*3+2]=t*Math.cos(a)}let b=new a;b.setAttribute(`position`,new i(y,3)),this.disposables.push(b);let x=new e({color:0xece4cf,size:.015,transparent:!0,opacity:.7,depthWrite:!1});this.disposables.push(x),this.points=new n(b,x),this.group.add(this.points)}update(e,t){this.uniforms.uTime.value+=e;let n=1+t.bass*.4;this.mesh.scale.setScalar(n),this.group.rotation.y+=e*(.15+t.mid*.6),this.group.rotation.x+=e*.05,this.points.rotation.y-=e*.08}resize(e,t){}dispose(){for(let e of this.disposables)e.dispose();this.disposables=[]}},o={default:()=>new l}.default;export{o as default};
//# sourceMappingURL=placeholder-BPjx4T6O.js.map