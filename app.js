import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const $=s=>document.querySelector(s), stage=$('#stage');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x171713); scene.fog=new THREE.Fog(0x171713,18,58);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,120);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;stage.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xc8d8e5,0x443021,2));
const sun=new THREE.DirectionalLight(0xffd7a0,3.3);sun.position.set(-7,12,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const warm=new THREE.PointLight(0xffb65d,35,20);warm.position.set(0,5,1);scene.add(warm);
const mat=(c,r=.8,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const wood=mat(0x69452b),darkwood=mat(0x302016),plaster=mat(0xb9a58a),floorMat=mat(0x55483a),gold=mat(0xc99a4d,.4,.35),cloth=mat(0x8e2830),cream=mat(0xe5d8bf);
function box(parent,w,h,d,x,y,z,m,shadow=true){let o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
function cyl(parent,rt,rb,h,x,y,z,m){let o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,20),m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o}
function sphere(parent,r,x,y,z,m){let o=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);o.position.set(x,y,z);parent.add(o);return o}
const world=new THREE.Group();scene.add(world);
// Courtyard and a custom Nepali-inspired house facade.
box(world,44,.22,34,0,-.15,-5,mat(0x514536));
const house=new THREE.Group();world.add(house);
box(house,20,.35,12,0,.05,-3,wood); // house plinth
box(house,20,6,.35,0,3,-9,plaster); // rear wall
box(house,.35,6,12,-10,3,-3,plaster);box(house,.35,6,12,10,3,-3,plaster);
box(house,20,.35,12,0,6,-3,wood);
const roof=new THREE.Mesh(new THREE.ConeGeometry(11.5,4.4,4),mat(0x5a2920));roof.rotation.y=Math.PI/4;roof.scale.z=.68;roof.position.set(0,8,-3);roof.castShadow=true;house.add(roof);
box(house,20,.22,.6,0,5.8,3,wood);
for(let x=-8;x<=8;x+=2.7){box(house,.13,3,.2,x,2.9,3.08,darkwood);box(house,1.7,.13,.2,x,4.35,3.08,darkwood)}
// Doorway and windows on facade, with open central entry.
box(house,5.7,3.7,.28,-7.15,1.9,3.05,wood);box(house,5.7,3.7,.28,7.15,1.9,3.05,wood);
box(house,2.2,.18,.25,0,3.8,3.05,gold);box(house,.18,3.8,.25,-1.1,1.9,3.05,wood);box(house,.18,3.8,.25,1.1,1.9,3.05,wood);
for(let x=-8;x<=8;x+=1.2){let t=cyl(house,.045,.045,.45,x,5.95,3.05,gold);t.rotation.z=Math.PI/2}
function room(x,accent){let g=new THREE.Group();g.position.x=x;world.add(g);box(g,10,.22,10,0,0,-5,floorMat);box(g,10,5.5,.25,0,2.75,-10,plaster);for(const sx of [-5,5]){box(g,.25,5.5,3.5,sx,2.75,-1.75,plaster);box(g,.25,5.5,3.5,sx,2.75,-8.25,plaster);box(g,.25,2.1,3,sx,4.45,-5,plaster);}box(g,10,.2,10,0,5.5,-5,darkwood);for(let z=-9.5;z<0;z+=1.3)box(g,9.5,.025,.035,0,.13,z,wood,false);let lamp=new THREE.PointLight(accent,24,14);lamp.position.set(0,4.5,-4);g.add(lamp);return g}
const rooms=[room(0,0xffc16d),room(11,0x91c5d4),room(22,0xe3b36b),room(33,0xffc48a)];
// Open doorway frames between connected rooms.
for(let x of [5.5,16.5,27.5]){box(world,1.1,5.5,.3,x,2.75,-10,wood);box(world,.18,5.5,10,x-5,2.75,-5,wood);box(world,.18,5.5,10,x+5,2.75,-5,wood)}
// About room: daybed, Dhaka-inspired rug, portrait, madal and marigold.
let r=rooms[0];box(r,4,.35,1.6,-2,1,-4,wood);box(r,4,.18,1.5,-2,1.25,-4,cloth);for(let x=-3.5;x<-.4;x+=.45)box(r,.05,.04,1.45,x,1.36,-4,gold,false);
box(r,3,.05,3,1,.18,-5,cloth,false);for(let i=0;i<8;i++)for(let j=0;j<8;j++)box(r,.3,.025,.3,-.35+i*.38,.22,-6.15+j*.38,(i+j)%2?gold:cream,false);
cyl(r,.42,.55,1.3,2.8,.85,-3.5,wood).rotation.z=.35;cyl(r,.4,.4,.12,2.8,1.52,-3.5,cream);
box(r,1.55,1.9,.15,1.8,3.1,-9.65,darkwood);box(r,1.3,1.65,.06,1.8,3.1,-9.53,cream);
const photo=new THREE.TextureLoader().load('assets/shuvam-photo.webp');photo.colorSpace=THREE.SRGBColorSpace;let portrait=new THREE.Mesh(new THREE.PlaneGeometry(1.23,1.23),new THREE.MeshBasicMaterial({map:photo}));portrait.position.set(1.8,3.12,-9.48);r.add(portrait);
for(let i=0;i<15;i++){let a=sphere(r,.12,-3.7+i*.53,5.15,-9.55,mat(0xe69a18));a.scale.set(1,.7,1)}
// Skills workshop, desk, floating skill objects.
r=rooms[1];box(r,5,.25,2,-.4,1.5,-4,wood);for(let x of [-2.5,1.7])for(let z of [-4.7,-3.3])box(r,.16,1.5,.16,x,.75,z,darkwood);
let orb=new THREE.Mesh(new THREE.IcosahedronGeometry(.8,1),mat(0x4a9fa2,.25,.4));orb.position.set(-1.8,3,-6);r.add(orb);let ring=new THREE.Mesh(new THREE.TorusGeometry(1.15,.035,8,64),gold);ring.position.copy(orb.position);ring.rotation.x=1;r.add(ring);
let cube=new THREE.Mesh(new THREE.BoxGeometry(1.15,1.15,1.15),mat(0xd39c53,.3,.25));cube.position.set(2,3,-6);cube.rotation.set(.4,.5,.2);r.add(cube);
box(r,1.4,.1,1,-1.8,1.85,-6,cream);box(r,1.4,.1,1,2,1.85,-6,cream);
// Works gallery pedestals.
r=rooms[2];const projectURLs=['https://drop.shuvam-gautam.com.np/','https://samay.shuvam-gautam.com.np/','https://shuvamo.github.io/flappy-bird/'];
const projectNames=['Drop','Samay','Flappy Bird'];
for(let i=0;i<3;i++){let x=-3.2+i*3.2;box(r,1.8,.35,1.8,x,.3,-5,mat(0x282522));box(r,1.2,1.4,1.2,x,1.15,-5,gold);let o=i===0?new THREE.TorusKnotGeometry(.45,.16,90,12):i===1?new THREE.TorusGeometry(.55,.16,14,40):new THREE.ShapeGeometry(new THREE.Shape().moveTo(-.5,-.5).lineTo(.5,0).lineTo(-.5,.5).close());let m=new THREE.Mesh(o,mat([0x69b6b1,0xd9b76f,0x83b96c][i],.3,.25));m.position.set(x,2.25,-5);r.add(m);let light=new THREE.PointLight(0xe9b85e,8,4);light.position.set(x,3.4,-5);r.add(light)}
// Connect room: letter desk, postbox and envelope.
r=rooms[3];box(r,3.8,.25,1.5,-1,1.3,-4,wood);for(let x of [-2.6,.6])box(r,.14,1.3,.14,x,.65,-4,darkwood);box(r,1.3,1.7,.8,2.5,1.05,-5,mat(0x9a3029));box(r,1.36,.12,.84,2.5,1.9,-5,gold);box(r,.8,.12,.05,2.5,1.45,-4.56,darkwood);
// Ambient lamps and exterior path.
for(let i=0;i<8;i++){let l=new THREE.PointLight(0xffb45e,5,5);l.position.set(-7+i*2,2.6,2);world.add(l)}
for(let z=5;z<15;z+=2)box(world,3,.08,1.4,0,.02,z,mat(0x78644b),false);
// Character load, centered in the welcome courtyard.
let character=new THREE.Group();character.position.set(0,0,7.4);world.add(character);let modelRoot=new THREE.Group();character.add(modelRoot);
let mixer=null;new GLTFLoader().load('assets/shuvam-character.glb',g=>{let model=g.scene;let b=new THREE.Box3().setFromObject(model);let size=b.getSize(new THREE.Vector3());model.scale.setScalar(3.3/size.y);b.setFromObject(model);model.position.y=-b.min.y;modelRoot.add(model);model.rotation.y=Math.PI;},undefined,e=>console.warn('Character model failed to load',e));
// Camera cinematic positions.
const views=[{p:[0,3.2,14],t:[0,1.7,2]},{p:[1.5,3.4,5],t:[0,2,-4]},{p:[12.5,3.4,4],t:[11,2.5,-5]},{p:[23,3.5,4],t:[22,2,-5]},{p:[34,3.4,4],t:[33,2,-5]}];
let current=0,started=false,playing=false,lang='en',yaw=0,pitch=0,drag=false,lastX=0,lastY=0,camPos=new THREE.Vector3(...views[0].p),target=new THREE.Vector3(...views[0].t),destPos=camPos.clone(),destTarget=target.clone(),lookTimer=0;
const captions=[['Namaste. Welcome to my world.','नमस्ते। मेरो संसारमा स्वागत छ।'],['A little about me.','मेरो बारेमा केही कुरा।'],['Ideas become experiences here.','यहाँ विचारहरू अनुभव बन्छन्।'],['A few things I have made.','मैले बनाएका केही कामहरू।'],['Let’s create something together.','सँगै केही नयाँ बनाऔँ।']];
const panels=[
['01 / ABOUT','A little about me.','<p>I’m <b>Shuvam Gautam (शुभम गौतम)</b>, a Web Designer &amp; Web Idea Maker.</p><p>I design clean, expressive interfaces and turn sparks of curiosity into fast, playable and practical web experiences.</p>'],
['02 / SKILLS','How I build.','<p>My work sits at the meeting point of imagination and interaction.</p><span class="tag">Concept Prototyping</span><span class="tag">3D &amp; Interactive Web</span>'],
['03 / SELECTED WORK','Things I have made.',''],
['04 / CONNECT','A note can start anything.','<p>Have an idea? Reach me at <a href="mailto:contact@shuvam-gautam.com.np">contact@shuvam-gautam.com.np</a>.</p><p><a href="https://github.com/shuvamo" target="_blank">GitHub</a> · <a href="https://www.instagram.com/shuvamgautamm" target="_blank">Instagram</a> · <a href="https://www.facebook.com/shuvamgautam2066" target="_blank">Facebook</a> · <a href="https://www.tiktok.com/@shuvamgautamm" target="_blank">TikTok</a></p>']];
const panelsNp=[
['०१ / मेरो बारेमा','मेरो परिचय।','<p>म <b>शुभम गौतम</b>, वेब डिजाइनर र वेब आइडिया मेकर हुँ।</p><p>म सफा र अभिव्यक्तिशील इन्टरफेस डिजाइन गर्छु र जिज्ञासाका विचारलाई छिटो, खेल्न मिल्ने र उपयोगी वेब अनुभवमा बदल्छु।</p>'],
['०२ / सीपहरू','म कसरी बनाउँछु।','<p>मेरो काम कल्पना र अन्तरक्रियाको संगममा छ।</p><span class="tag">कन्सेप्ट प्रोटोटाइपिङ</span><span class="tag">थ्रीडी र इन्टरएक्टिभ वेब</span>'],
['०३ / कामहरू','मैले बनाएका कामहरू।',''],
['०४ / सम्पर्क','एउटा सन्देशबाट सुरुवात हुन्छ।','<p>कुनै आइडिया छ? <a href="mailto:contact@shuvam-gautam.com.np">contact@shuvam-gautam.com.np</a> मा लेख्नुहोस्।</p><p><a href="https://github.com/shuvamo" target="_blank">GitHub</a> · <a href="https://www.instagram.com/shuvamgautamm" target="_blank">Instagram</a> · <a href="https://www.facebook.com/shuvamgautam2066" target="_blank">Facebook</a> · <a href="https://www.tiktok.com/@shuvamgautamm" target="_blank">TikTok</a></p>']];
function say(text){if(!soundOn||!('speechSynthesis'in window))return Promise.resolve();return new Promise(resolve=>{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang=lang==='en'?'en-US':'ne-NP';u.rate=.9;u.onend=resolve;u.onerror=resolve;speechSynthesis.speak(u);setTimeout(resolve,9000)})}
let soundOn=false;function setCaption(){ $('#captionText').textContent=captions[current][lang==='en'?0:1];$('#caption').classList.add('show');}
function updatePanel(){let idx=current-1,p=(lang==='en'?panels:panelsNp)[idx];if(!p){$('#panel').classList.remove('visible');return}$('#kicker').textContent=p[0];$('#panelTitle').textContent=p[1];$('#panelBody').innerHTML=p[2];if(current===3)$('#panelBody').innerHTML=projectNames.map((n,i)=>`<a class="project" href="${projectURLs[i]}" target="_blank" rel="noopener"><b>${n}</b><span>OPEN PROJECT ↗</span></a>`).join('');$('#panel').classList.add('visible')}
function go(n,voice=true){current=Math.max(0,Math.min(4,n));let v=views[current];destPos.set(...v.p);destTarget.set(...v.t);yaw=0;pitch=0;updatePanel();setCaption();document.querySelectorAll('.room-nav button').forEach((b,i)=>b.classList.toggle('active',i===current));if(voice&&soundOn){let line=lang==='en'?['Namaste. Welcome to my world.','I am Shuvam Gautam. I design clean and expressive digital experiences.','My skills are concept prototyping, 3D and interactive web.','Explore Drop, Samay and Flappy Bird.','Let us create something together.'][current]:['नमस्ते। मेरो संसारमा स्वागत छ।','म शुभम गौतम हुँ। म सफा र सिर्जनात्मक डिजिटल अनुभवहरू बनाउँछु।','मेरा सीपहरू कन्सेप्ट प्रोटोटाइपिङ, थ्रीडी र इन्टरएक्टिभ वेब हुन्।','ड्रप, समय र फ्ल्यापी बर्ड हेर्नुहोस्।','सँगै केही नयाँ बनाऔँ।'][current];say(line)}}
async function start(){if(started)return;started=true;soundOn=true;$('#sound').textContent='♪ Sound on';$('#intro').classList.add('hidden');playing=true;go(0,false);await say(lang==='en'?'Namaste. Welcome to my world.':'नमस्ते। मेरो संसारमा स्वागत छ।');for(let i=1;i<5&&playing;i++){go(i,false);await say(lang==='en'?['','I am Shuvam Gautam. I design clean and expressive digital experiences.','My skills are concept prototyping, 3D and interactive web.','Explore Drop, Samay and Flappy Bird.','Let us create something together.'][i]:['','म शुभम गौतम हुँ। म सफा र सिर्जनात्मक डिजिटल अनुभवहरू बनाउँछु।','मेरा सीपहरू कन्सेप्ट प्रोटोटाइपिङ, थ्रीडी र इन्टरएक्टिभ वेब हुन्।','ड्रप, समय र फ्ल्यापी बर्ड हेर्नुहोस्।','सँगै केही नयाँ बनाऔँ।'][i]);}playing=false;$('#play').textContent='↻ Replay'}
$('#enter').onclick=start;$('#play').onclick=()=>{if(!started){start();return}playing=!playing;if(!playing)speechSynthesis?.pause();else{speechSynthesis?.resume();if(current<4)go(current+1)}$('#play').textContent=playing?'Ⅱ Pause':'▶ Resume'};
$('#next').onclick=()=>{if(!started){start();return}go((current+1)%5)};document.querySelectorAll('.room-nav button').forEach(b=>b.onclick=()=>{if(!started){started=true;$('#intro').classList.add('hidden');soundOn=true;$('#sound').textContent='♪ Sound on'}go(+b.dataset.room)});
$('#sound').onclick=()=>{soundOn=!soundOn;$('#sound').textContent=soundOn?'♪ Sound on':'♪ Sound off';if(!soundOn)speechSynthesis?.cancel()};
$('#lang').onclick=()=>{lang=lang==='en'?'ne':'en';$('#lang').textContent=lang==='en'?'नेपाली':'English';if(started){setCaption();updatePanel()}};
renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)});renderer.domElement.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-lastX)*.004;pitch+=(e.clientY-lastY)*.002;pitch=THREE.MathUtils.clamp(pitch,-.25,.25);lastX=e.clientX;lastY=e.clientY});renderer.domElement.addEventListener('pointerup',()=>drag=false);renderer.domElement.addEventListener('pointercancel',()=>drag=false);
let clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);let dt=Math.min(clock.getDelta(),.04);camPos.lerp(destPos,1-Math.pow(.001,dt));target.lerp(destTarget,1-Math.pow(.001,dt));let offset=new THREE.Vector3(Math.sin(yaw)*5,pitch*5,Math.cos(yaw)*5);camera.position.copy(camPos).add(offset);camera.lookAt(target);character.position.y=Math.sin(performance.now()*.0017)*.025;world.rotation.y=0;renderer.render(scene,camera)}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))});
