/* Siri wave: the old Siri voice ribbons, breathing between the question and the scores.
   They swell when the task changes. Letters of the question rise in one after another. */
PORTAL.add('siri', { name: 'Siri wave', swap: 'wave', frag: `
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; float x=uv.x; vec3 c=BASE;
  float env=pow(sin(3.14159*x),2.2);
  float amp=.07+.08*uPulse;
  for(int i=0;i<5;i++){
    float fi=float(i);
    float y=.36+amp*env*sin(x*(5.+fi*2.1)+uTime*(1.1+fi*.37)+fi*1.9)*(.55+.45*sin(uTime*.6+fi*1.3));
    float d=abs(uv.y-y);
    vec3 col=i==2?vec3(1.):mix(cA(),cB(),fi/4.);
    c+=col*env*(.003/(d+.004))*(i==2?.3:.5);
  }
  c+=cA()*.26*env*exp(-pow((uv.y-.36)*6.,2.));
  gl_FragColor=vec4(c+grain(gl_FragCoord.xy),1.);
}` });
