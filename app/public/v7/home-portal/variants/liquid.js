/* Liquid: slow domain-warped colour pooling up from the bottom, like ink in oil. Question blurs in. */
PORTAL.add('liquid', { name: 'Liquid', swap: 'blur', frag: `
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; vec2 p=vec2(uv.x*uRes.x/uRes.y,uv.y)*1.5; float t=uTime*.07;
  vec2 q=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));
  vec2 r=vec2(fbm(p+3.*q+vec2(1.7,9.2)+t*1.6),fbm(p+3.*q+vec2(8.3,2.8)-t*1.2));
  float f=fbm(p+3.2*r)+uPulse*.12;
  float lift=smoothstep(.95,.1,uv.y);            /* colour gathers low, the question area stays deep */
  vec3 c=BASE;
  c=mix(c,cA(),smoothstep(.38,.85,f)*(.45+.55*lift));
  c=mix(c,cB(),smoothstep(.7,1.,f+.25*length(r))*.8*lift);
  c+=cB()*.08*pow(1.-uv.y,3.);
  gl_FragColor=vec4(c+grain(gl_FragCoord.xy),1.);
}` });
