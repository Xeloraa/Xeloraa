// Observatory generator. The seeded PRNG reproduces CP15's Python random stream.
function build(theme,animated=false){
  function rng(seed){
    const m=new Uint32Array(624); m[0]=19650218;for(let k=1;k<624;k++)m[k]=(Math.imul(1812433253,m[k-1]^(m[k-1]>>>30))+k)>>>0;
    let i=1;for(let k=0;k<624;k++){m[i]=((m[i]^Math.imul(m[i-1]^(m[i-1]>>>30),1664525))+seed)>>>0;i++;if(i>=624){m[0]=m[623];i=1;}}
    for(let k=0;k<623;k++){m[i]=((m[i]^Math.imul(m[i-1]^(m[i-1]>>>30),1566083941))-i)>>>0;i++;if(i>=624){m[0]=m[623];i=1;}}m[0]=0x80000000;let index=624;
    function uint(){if(index===624){for(let k=0;k<624;k++){const y=(m[k]&0x80000000)|(m[(k+1)%624]&0x7fffffff);m[k]=(m[(k+397)%624]^(y>>>1)^((y&1)?0x9908b0df:0))>>>0;}index=0;}let y=m[index++];y^=y>>>11;y^=(y<<7)&0x9d2c5680;y^=(y<<15)&0xefc60000;y^=y>>>18;return y>>>0;}
    return {range(a,b){if(b===undefined){b=a;a=0;}let n=b-a,k=32-Math.clz32(n),r;do{r=uint()>>>(32-k);}while(r>=n);return a+r;},random(){return ((uint()>>>5)*67108864+(uint()>>>6))/9007199254740992;}};
  }
  const W=380,H=120,{sin,cos,PI:pi,sqrt,round}=Math;
  const palettes={dark:['#111a23','#192733','#253946','#354f5c','#172c37','#526f7e','#8da7af','#b5c2c4','#d3a0ac','#f0d0ad','#667d8b'],light:['#f3eee5','#e5e3db','#d3dbd9','#a7bec0','#dce2dc','#7b989d','#506973','#394c55','#a5677b','#e3b67d','#91a5a8']};
  const [bg,far,mid,hill,water,foam,star,ink,rose,lit,dim]=palettes[theme],r=rng(73),a=[];
  const rect=(x,y,w,h,c)=>a.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`);
  const path=(d,c)=>a.push(`<path d="${d}" fill="${c}"/>`);
  function ridge(base,amp,seed,c){const rr=rng(seed),phases=Array.from({length:8},()=>rr.random()*2*pi);const ys=Array.from({length:W},(_,x)=>round(base+phases.reduce((s,ph,k)=>s+amp/(k+1)**1.4*sin(2*pi*(k+1)*x/W+ph),0)));path('M0 120 '+ys.map(y=>`V${y}h1`).join('')+'V120Z',c);}
  rect(0,0,W,H,bg);
  for(let i=0;i<132;i++){const x=r.range(8,372),y=r.range(5,73);if((x-293)**2+(y-30)**2<23**2)continue;rect(x,y,1,1,i%8===0?star:dim);}
  for(const [x,y] of [[35,19],[113,16],[210,38],[340,12]]){rect(x-1,y,3,1,dim);rect(x,y-1,1,3,dim);rect(x,y,1,1,ink);}
  const phase=110*pi/180;
  for(let y=-17;y<=17;y++){const xs=[];for(let x=-17;x<=17;x++)if(x*x+y*y<=289&&x*sin(phase)+sqrt(289-x*x-y*y)*cos(phase)>0)xs.push(x);if(xs.length)rect(293+xs[0],30+y,xs.at(-1)-xs[0]+1,1,rose);}
  ridge(76,9,8,far);ridge(82,9,4,mid);ridge(92,5,12,hill);rect(0,97,380,23,water);
  for(let i=0;i<110;i++){const x=r.range(380),y=r.range(98,120),n=r.range(2,5+Math.floor((y-98)/3));rect(x,y,Math.min(n,380-x),1,i%9===0?foam:hill);}
  for(let j=0;j<10;j++){const y=99+2*j,length=4+j%4*3,x=293-Math.floor(length/2)+round(3*sin(j*2.1));rect(x,y,length,1,j%3===0?rose:foam);}
  const ys=Array.from({length:159},(_,x)=>round(95-7*(1-x/159)+2*sin(x*.057)+sin(x*.17)));
  path('M0 104 '+ys.map(y=>`V${y}h1`).join('')+'V99H145V102H127V104H95V106H0Z',hill);path('M0 100H27V98H53V96H87V95H109V97H76V99H48V101H0Z',foam);
  for(const x of [8,18,33,45,95,106,123,138]){const y=ys[x];rect(x,y-2,1,2,ink);rect(x+1,y-3,1,3,ink);}
  const x=66,y=90;rect(x-12,y-16,24,16,ink);rect(x-10,y-15,20,14,star);
  for(let j=0;j<12;j++){const half=round(sqrt(12**2-(11-j)**2));rect(x-half,y-28+j,2*half+1,1,ink);if(half>3)rect(x-half+2,y-28+j,half,1,star);}
  path(`M${x+1} ${y-27}h3v4h2v7h-3v-7h-2Z`,bg);rect(x-14,y-16,28,2,foam);rect(x-5,y-10,5,9,rose);rect(x-4,y-9,2,4,lit);rect(x+4,y-9,4,4,bg);rect(x+5,y-8,2,2,dim);rect(x+12,y-9,12,9,ink);path(`M${x+10} ${y-9}l8 -5 8 5Z`,foam);rect(x+17,y-6,3,3,lit);rect(x-15,y,30,1,foam);for(let k=0;k<4;k++)rect(x-5-k,y+1+k,10+2*k,1,k%2?foam:ink);
  if(animated)a.push(`<g class="ripple" opacity="0"><rect x="272" y="110" width="12" height="1" fill="${foam}"/><rect x="307" y="115" width="8" height="1" fill="${foam}"/></g>`);
  const style=animated?'<style>.ripple{animation:ripple 12s ease-in-out infinite}@keyframes ripple{0%,100%{opacity:0;transform:translateX(-2px)}50%{opacity:.65;transform:translateX(2px)}}@media(prefers-reduced-motion:reduce){.ripple{animation:none;opacity:0}}</style>':'';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="760" height="240" shape-rendering="crispEdges"><title>Small lakeside observatory beneath a synthetic crescent moon and star field</title>${style}${a.join('')}</svg>\n`;
}
const fs = require('node:fs');
const path = require('node:path');
const output = path.join(__dirname, '..', 'assets');
fs.mkdirSync(output, {recursive:true});
for (const theme of ['dark','light']) for (const motion of [false,true]) fs.writeFileSync(path.join(output, `observatory-${theme}${motion ? '-motion' : ''}.svg`), build(theme,motion));
