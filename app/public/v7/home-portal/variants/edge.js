/* Edge glow: Siri's shaking liquid light running round the window's edges, strongest in the corners.
   The question is revealed by a sweep from the left. */
PORTAL.add('edge', { name: 'Edge glow', swap: 'mask', frag: `
void main(){
  vec2 fc=gl_FragCoord.xy; vec2 uv=fc/uRes;
  float top=uRes.y-uTab;
  float d=min(min(fc.x,uRes.x-fc.x),min(fc.y,max(top-fc.y,0.)));
  vec2 cc=uv-.5; float ang=atan(cc.y*uRes.y,cc.x*uRes.x);
  float n=fbm(vec2(ang*1.6+uTime*.55,uTime*.35));
  float s=uRes.y/300.;
  vec2 m=min(fc,vec2(uRes.x-fc.x,top-fc.y)); float corner=1.-smoothstep(0.,110.*s,length(max(m,0.)));
  float w=(10.+28.*n+30.*uPulse)*s+corner*(26.+14.*sin(uTime*2.6+ang*5.))*s;
  float g=exp(-d/w)*mix(.9,.42,step(top,fc.y));
  vec3 col=mix(cA(),cB(),.5+.5*sin(ang*2.+uTime*.9));
  col=mix(col,vec3(1.),.35*exp(-d/(3.*s)));
  vec3 c=BASE+col*g*.95;
  gl_FragColor=vec4(c+grain(fc),1.);
}` });
