/* Aurora: light curtains hanging from the top edge, drifting sideways. The question drifts down into place. */
PORTAL.add('aurora', { name: 'Aurora', swap: 'drop', frag: `
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; float t=uTime*.11;
  float x=uv.x*2.2;
  float cur=fbm(vec2(x+t,t*.6));
  float h=.42+.3*cur;                         /* lower hem of the curtain */
  float v=smoothstep(h-.28,h+.05,uv.y)*smoothstep(1.02,.86,uv.y);
  float rays=pow(fbm(vec2(x*3.4-t*1.4,uv.y*.6+t)),1.6)*1.9;
  vec3 col=mix(cA(),cB(),smoothstep(.25,.95,uv.y+cur*.35));
  vec3 c=BASE+col*v*rays*(.7+.35*uPulse);
  c+=cA()*.12*smoothstep(.5,0.,uv.y);
  gl_FragColor=vec4(c+grain(gl_FragCoord.xy),1.);
}` });
