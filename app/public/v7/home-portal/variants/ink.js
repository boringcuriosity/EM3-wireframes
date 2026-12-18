/* Ink: when the task changes, the new pillar's colour floods out of the pictogram,
   with a ragged liquid edge, over the old one. The question surfaces from a blur. */
PORTAL.add('ink', { name: 'Ink flood', swap: 'ink', frag: `
vec3 pool(vec2 p,vec3 a,vec3 b){
  float f=fbm(p*1.3+vec2(uTime*.05,-uTime*.04)+fbm(p*2.-uTime*.03));
  vec3 c=mix(BASE,a*.9,smoothstep(.38,.85,f));
  return mix(c,b,smoothstep(.76,1.02,f)*.55);
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; float asp=uRes.x/uRes.y; vec2 p=vec2(uv.x*asp,uv.y);
  vec2 o=vec2(uOrigin.x*asp,uOrigin.y);
  float rad=uMix*2.4;
  float e=length(p-o)+(fbm(p*3.5+uTime*.25)-.5)*.4;
  float inside=smoothstep(rad,rad-.1,e);
  vec3 c=mix(pool(p,uPA,uPB),pool(p,uA,uB),inside);
  c+=uB*exp(-abs(e-rad)*16.)*.55*(1.-uMix);
  c*=mix(.7,1.,smoothstep(.85,.2,uv.y));
  gl_FragColor=vec4(c+grain(gl_FragCoord.xy),1.);
}` });
