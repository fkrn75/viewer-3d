/** 인증을 마친 독립 뷰어에만 모바일 셰이더와 해상도 조절 코드를 적용함. */
export function mobileView(documentBlob){
 if(documentBlob.size!==53217259)return documentBlob;
 const changes=[
 [
  104227,
  104300,
  ".glass{background:#102332df;backdrop-filter:none;"
 ],
 [
  104300,
  104350,
  "-webkit-backdrop-filter:none;"
 ],
 [
  53122591,
  53122659,
  "(offset+min(vec2f(1.18),dims*.5)+chart*max(vec2f(0),dims-2.36))/vec2f(4096,6162)"
 ],
 [
  53128922,
  53128997,
  "var frc=vec3f(.31);\r\n   if(mode==0.&&frame.eye.w>.5){frc=floorRefl(scr,N,rough);}\r\n   else if(frame.eye.w>.1){frc=mix(vec3f(.32),roomLight(P,ray,max(.54,rough)),.65);}"
 ],
 [
  53130297,
  53130311,
  "var mir=e*.45;\r\n   if(front&&frame.eye.w>.1&&frame.eye.w<.5){mir=mix(e*.51,roomLight(P,ray,.118),.76);}"
 ],
 [
  53134119,
  53134127,
  "k<6;k++"
 ],
 [
  53134153,
  53134168,
  "jitter*.51)/6."
 ],
 [
  53134457,
  53134465,
  "sum*.196"
 ],
 [
  53135367,
  53135403,
  "let range=1.-smoothstep(.74,1.15,l);\r\n let px=vec2f(.63,.63)/camera.size;\r\n let a0=textureSampleLevel(source,linear,p-px,0.).rgb;\r\n let a1=textureSampleLevel(source,linear,p+px,0.).rgb;\r\n let a2=textureSampleLevel(source,linear,p+vec2f(px.x,-px.y),0.).rgb;\r\n let a3=textureSampleLevel(source,linear,p+vec2f(-px.x,px.y),0.).rgb;\r\n let edge=length(max(max(a0,a1),max(a2,a3))-min(min(a0,a1),min(a2,a3)));\r\n c=mix(c,(a0+a1+a2+a3)*.25,.36*smoothstep(.142,.61,edge));"
 ],
 [
  53137014,
  53137067,
  "(vec2(u.xy)+min(vec2(1.18),vec2(u.zw)*.5)+chart*max(vec2(0),vec2(u.zw)-2.36))/lightDimensions"
 ],
 [
  53144519,
  53144592,
  "vec3 frc=vec3(.31);\r\n   if(mode==0.&&frame.eye.w>.5)frc=floorRefl(scr,N,rough);\r\n   else if(frame.eye.w>.1)frc=mix(vec3(.32),roomLight(P,ray,max(.54,rough)),.65);"
 ],
 [
  53145901,
  53145916,
  "vec3 mir=e*.45;\r\n   if(front&&frame.eye.w>.1&&frame.eye.w<.5)mir=mix(e*.51,roomLight(P,ray,.118),.76);"
 ],
 [
  53149710,
  53149718,
  "k<6;k++"
 ],
 [
  53149747,
  53149762,
  "jitter*.51)/6."
 ],
 [
  53149984,
  53149992,
  "sum*.196"
 ],
 [
  53150517,
  53150579,
  "float range=1.-smoothstep(.74,1.15,dot(c,vec3(.245,.655,.1)));\r\n vec2 px=vec2(.63)/vec2(textureSize(source,0));\r\n vec3 a0=textureLod(source,uv-px,0.).rgb;\r\n vec3 a1=textureLod(source,uv+px,0.).rgb;\r\n vec3 a2=textureLod(source,uv+vec2(px.x,-px.y),0.).rgb;\r\n vec3 a3=textureLod(source,uv+vec2(-px.x,px.y),0.).rgb;\r\n float edge=length(max(max(a0,a1),max(a2,a3))-min(min(a0,a1),min(a2,a3)));\r\n c=mix(c,(a0+a1+a2+a3)*.25,.36*smoothstep(.142,.61,edge));"
 ],
 [
  53151039,
  53151065,
  "async function picture(s,side=0){"
 ],
 [
  53151089,
  53151183,
  "const opt={colorSpaceConversion:'none',premultiplyAlpha:'none'};\r\n if(side){opt.resizeWidth=side;opt.resizeHeight=side===2048?3081:side;opt.resizeQuality='high';}\r\n return createImageBitmap(new Blob([b]),opt);"
 ],
 [
  53152506,
  53152521,
  "const order=[];\r\n  if(!planar())return {order:[0],z,wall};"
 ],
 [
  53154294,
  53154309,
  "maxAnisotropy:4"
 ],
 [
  53156030,
  53156064,
  "const im=await picture(images[i],images.length>40?128:images.length>1?512:mips?3072:2048);"
 ],
 [
  53157334,
  53157345,
  "let aa=1;"
 ],
 [
  53157425,
  53157457,
  "function pipeline(glass,mirror,samples=1){"
 ],
 [
  53157971,
  53158002,
  "multisample:{count:mirror?1:samples}"
 ],
 [
  53158107,
  53158127,
  "pipeline(true,true),pipeline(false,false,4),pipeline(true,false,4)]"
 ],
 [
  53159543,
  53159579,
  "if(passes[0].color!==resolved)resolved?.destroy();halo?.destroy();"
 ],
 [
  53159777,
  53159841,
  "mipLevelCount:Math.min(5,Math.floor(Math.log2(Math.min(r,s)))+1)"
 ],
 [
  53160131,
  53160182,
  "let scale=p.id===1?.32:p.id===2?.51:p.id===3?.35:1;"
 ],
 [
  53160262,
  53160309,
  "p.color=p.id||aa>1?d.createTexture({format:p.id?fmtMap:hdr"
 ],
 [
  53160419,
  53160467,
  "1+Math.floor(Math.log2(Math.min(p.w,p.h)))):1}):resolved;"
 ],
 [
  53161429,
  53161459,
  "storeOp:p.id||aa===1?'store':'discard'"
 ],
 [
  53161465,
  53161497,
  "if(!p.id){if(aa===1)att.view=view;else att.resolveTarget=view;}"
 ],
 [
  53161826,
  53161864,
  "pass.setPipeline(pipes[j+(p.id?2:aa>1?4:0)]);"
 ],
 [
  53162232,
  53162278,
  "const desired=moving?1:4;\r\n  if(w!==canvas.width||h!==canvas.height||aa!==desired){aa=desired;size();}"
 ],
 [
  53162492,
  53162521,
  "m[19]=tuning.reflections?(planar()?1:.25):0;"
 ],
 [
  53167426,
  53167451,
  "Math.min(4,g.getParameter"
 ],
 [
  53168537,
  53168569,
  "let pic=await picture(files[j],i===5?128:i===3?2048:i===4?3072:512);"
 ],
 [
  53168616,
  53168665,
  "loc(scene,'lightDimensions'),cfg.lightSize[0],cfg.lightSize[1]"
 ],
 [
  53171752,
  53171828,
  "aa=0;"
 ],
 [
  53171960,
  53171989,
  "for(const u of [.32,.51,.35])"
 ],
 [
  53172062,
  53172082,
  "g.RGBA8,true,u===.32"
 ],
 [
  53174869,
  53174896,
  "m[19]=tune.reflections?(planar()?1:.25):0;"
 ],
 [
  53179016,
  53179033,
  "quality=0"
 ],
 [
  53179859,
  53179868,
  "let moving=false,loadFactor=1,lastMotion=-1,elapsed=0,sampled=0,smooth=0,lastPose=null;\r\n/** 정지 시 글자 해상도를 회복하고 이동 시에만 픽셀 처리량을 조정함. */\r\nfunction mobileSet(active,force=false){\r\n if(force||moving!==active){moving=active;resize();}\r\n}\r\n/** 기기별 화면 간격을 보고 지속된 부하가 있을 때만 한 단계씩 조절함. */\r\nfunction adapt(t,dt){\r\n const p=lastPose;\r\n const dif=p?Math.abs(eye.x-p.x)+Math.abs(eye.y-p.y)+Math.abs(eye.z-p.z):0;\r\n const angle=p?Math.abs(eye.yaw-p.yaw)+Math.abs(eye.pitch-p.pitch)+Math.abs(eye.fov-p.fov):0;\r\n const active=p&&(dif<.8&&angle<38&&(dif>.00003||angle>.0001)||tour.active&&tour.running);\r\n lastPose={...eye};\r\n if(active){\r\n  lastMotion=t;\r\n  mobileSet(true);\r\n  if(dt>0&&document.visibilityState==='visible'){\r\n    elapsed+=dt;sampled++;\r\n    if(elapsed>1.5){\r\n      const hz=sampled/elapsed;\r\n      smooth=hz>44?smooth+1:0;\r\n      const next=hz<30?Math.max(.68,loadFactor-.12):smooth>=3?Math.min(1,loadFactor+.08):loadFactor;\r\n      if(next!==loadFactor){loadFactor=next;smooth=0;resize();}\r\n      elapsed=0;sampled=0;\r\n    }\r\n  }\r\n }else if(moving&&t-lastMotion>245){mobileSet(false);wake=2;elapsed=0;sampled=0;}\r\n}\r\n/** 가까운 평면의 실시간 반사는 정밀 모드와 정지 상태에 사용함. */\r\nfunction planar(){return quality===2||!moving;}\r\nconst PI="
 ],
 [
  53182823,
  53182869,
  "const dx=x-m[16],dy=y-m[17],dz=z-m[18];\r\n   const l=(Math.sqrt(dx*dx+dy*dy+dz*dz)-r)*(m[24]?(moving?2.72:1.24):!moving||quality===2?1:quality===1?1.24:1.69);\r\n   if(moving&&r<.35&&l>62)continue;"
 ],
 [
  53187016,
  53187080,
  "const longest=(moving?[940,1130,1450]:[1352,1536,1720])[quality]* (moving?loadFactor:1);"
 ],
 [
  53187083,
  53187163,
  "const budget=(moving?[468000,676000,1024000]:[940000,1210000,1540000])[quality]*(moving?loadFactor*loadFactor:1);"
 ],
 [
  53189314,
  53189325,
  "  tick(dt);\r\n  adapt(t,dt);"
 ],
 [
  53189401,
  53189422,
  "if(!clean&&(stateKey===''||t-lastUI>84||wake===1))syncHUD(t);"
 ],
 [
  53197946,
  53197969,
  " mobileSet(false);engine.draw(camera());"
 ],
 [
  53208667,
  53208684,
  "quality=0"
 ]
];
 const parts=[];
 let start=0;
 for(const [left,right,text] of changes){
  parts.push(documentBlob.slice(start,left),text);
  start=right;
 }
 parts.push(documentBlob.slice(start));
 return new Blob(parts,{type:'text/html;charset=utf-8'});
}
