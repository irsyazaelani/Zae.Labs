import{r as U,j as d}from"./vendor-motion-BxVAoBuB.js";import{g as se,S as dt}from"./index-B8kZUYgU.js";import{B as yt,a as rt,M as Z,O as Ee,F as zt,C as We,V as g,b as at,T as ot,Q as Qt,S as ue,c as M,R as Ve,P as Ke,d as Jt,e as X,U as qe,W as Lt,H as bt,N as Ce,f as Ye,g as H,h as ie,i as Ze,j as $e,k as Qe,l as Je,m as ts,D as jt,n as Ft,o as Pe,p as es,q as ss,r as is,s as os,L as vt,t as as,u as te,v as rs,w as ns,x as ls,y as hs,z as pe,A as Mt,E as ke,I as cs,G as me,Z as us,J as fe,K as ps,X as ms,Y as De,_ as ze,$ as mt,a0 as Bt,a1 as Gt,a2 as fs,a3 as de,a4 as At,a5 as ds,a6 as vs,a7 as gs,a8 as Fe,a9 as xs}from"./vendor-three-BBpPJFR6.js";import"./vendor-react-CgmdtFrQ.js";import"./vendor-icons-Dx0K653E.js";function ys(o,t=!1){const e=o[0].index!==null,s=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),a={},r={},n=o[0].morphTargetsRelative,h=new yt;h.morphTargetsRelative=n;let c=0;for(let l=0;l<o.length;++l){const p=o[l];let u=0,f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in p.attributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(p.attributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(n!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in p.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[m].length!==o[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(p.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=p.index.count;else if(p.attributes.position!==void 0)m=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,m,l),c+=m}}if(e){let l=0;const p=[];for(let u=0;u<o.length;++u){const f=o[u].index;for(let m=0;m<f.count;++m)p.push(f.getX(m)+l);l+=o[u].attributes.position.count}h.setIndex(p)}for(const l in a){const p=ve(a[l]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;h.setAttribute(l,p)}for(const l in r){const p=r[l][0].length;if(p!==0){h.morphAttributes=h.morphAttributes||{},h.morphAttributes[l]=[];for(let u=0;u<p;++u){const f=[];for(let v=0;v<r[l].length;++v)f.push(r[l][v][u]);const m=ve(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;h.morphAttributes[l].push(m)}}}return h}function ve(o){let t,e,s,i=-1,a=0;for(let c=0;c<o.length;++c){const l=o[c];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=l.normalized),s!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=l.count*e}const r=new t(a),n=new rt(r,e,s);let h=0;for(let c=0;c<o.length;++c){const l=o[c];if(l.isInterleavedBufferAttribute){const p=h/e;for(let u=0,f=l.count;u<f;u++)for(let m=0;m<e;m++){const v=l.getComponent(u,m);n.setComponent(u+p,m,v)}}else r.set(l.array,h);h+=l.count*e}return i!==void 0&&(n.gpuType=i),n}class wt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const bs=new Ee(-1,1,1,-1,0,1);class ws extends yt{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}}const _s=new ws;class Oe{constructor(t){this._mesh=new Z(_s,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,bs)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const ge={type:"change"},oe={type:"start"},Le={type:"end"},Rt=new Ve,xe=new Ke,Ss=Math.cos(70*Jt.DEG2RAD),F=new g,B=2*Math.PI,b={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ht=1e-6;class Ts extends We{constructor(t,e=null){super(t,e),this.state=b.NONE,this.target=new g,this.cursor=new g,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:at.ROTATE,MIDDLE:at.DOLLY,RIGHT:at.PAN},this.touches={ONE:ot.ROTATE,TWO:ot.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new g,this._lastQuaternion=new Qt,this._lastTargetPosition=new g,this._quat=new Qt().setFromUnitVectors(t.up,new g(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ue,this._sphericalDelta=new ue,this._scale=1,this._panOffset=new g,this._rotateStart=new M,this._rotateEnd=new M,this._rotateDelta=new M,this._panStart=new M,this._panEnd=new M,this._panDelta=new M,this._dollyStart=new M,this._dollyEnd=new M,this._dollyDelta=new M,this._dollyDirection=new g,this._mouse=new M,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=As.bind(this),this._onPointerDown=Ms.bind(this),this._onPointerUp=Rs.bind(this),this._onContextMenu=Fs.bind(this),this._onMouseWheel=Ps.bind(this),this._onKeyDown=ks.bind(this),this._onTouchStart=Ds.bind(this),this._onTouchMove=zs.bind(this),this._onMouseDown=Es.bind(this),this._onMouseMove=Cs.bind(this),this._interceptControlDown=Os.bind(this),this._interceptControlUp=Ls.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=b.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ge),this.update(),this.state=b.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;F.copy(e).sub(this.target),F.applyQuaternion(this._quat),this._spherical.setFromVector3(F),this.autoRotate&&this.state===b.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(s)&&isFinite(i)&&(s<-Math.PI?s+=B:s>Math.PI&&(s-=B),i<-Math.PI?i+=B:i>Math.PI&&(i-=B),s<=i?this._spherical.theta=Math.max(s,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+i)/2?Math.max(s,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(F.setFromSpherical(this._spherical),F.applyQuaternion(this._quatInverse),e.copy(this.target).add(F),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const n=F.length();r=this._clampDistance(n*this._scale);const h=n-r;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),a=!!h}else if(this.object.isOrthographicCamera){const n=new g(this._mouse.x,this._mouse.y,0);n.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=h!==this.object.zoom;const c=new g(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(n),this.object.updateMatrixWorld(),r=F.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Rt.origin.copy(this.object.position),Rt.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rt.direction))<Ss?this.object.lookAt(this.target):(xe.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rt.intersectPlane(xe,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Ht||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ht||this._lastTargetPosition.distanceToSquared(this.target)>Ht?(this.dispatchEvent(ge),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?B/60*this.autoRotateSpeed*t:B/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){F.setFromMatrixColumn(e,0),F.multiplyScalar(-t),this._panOffset.add(F)}_panUp(t,e){this.screenSpacePanning===!0?F.setFromMatrixColumn(e,1):(F.setFromMatrixColumn(e,0),F.crossVectors(this.object.up,F)),F.multiplyScalar(t),this._panOffset.add(F)}_pan(t,e){const s=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;F.copy(i).sub(this.target);let a=F.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/s.clientHeight,this.object.matrix),this._panUp(2*e*a/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),i=t-s.left,a=e-s.top,r=s.width,n=s.height;this._mouse.x=i/r*2-1,this._mouse.y=-(a/n)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(B*this._rotateDelta.x/e.clientHeight),this._rotateUp(B*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(B*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-B*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(B*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-B*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(s,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(s,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(s*s+i*i);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),i=.5*(t.pageX+s.x),a=.5*(t.pageY+s.y);this._rotateEnd.set(i,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(B*this._rotateDelta.x/e.clientHeight),this._rotateUp(B*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(s,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(s*s+i*i);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,n=(t.pageY+e.y)*.5;this._updateZoomParameters(r,n)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new M,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Ms(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function As(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function Rs(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Le),this.state=b.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Es(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=b.DOLLY;break;case at.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=b.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=b.ROTATE}break;case at.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=b.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=b.PAN}break;default:this.state=b.NONE}this.state!==b.NONE&&this.dispatchEvent(oe)}function Cs(o){switch(this.state){case b.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case b.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case b.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Ps(o){this.enabled===!1||this.enableZoom===!1||this.state!==b.NONE||(o.preventDefault(),this.dispatchEvent(oe),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Le))}function ks(o){this.enabled!==!1&&this._handleKeyDown(o)}function Ds(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case ot.ROTATE:if(this.enableRotate===!1){this.state=b.NONE;break}this._handleTouchStartRotate(o),this.state=b.TOUCH_ROTATE;break;case ot.PAN:if(this.enablePan===!1){this.state=b.NONE;break}this._handleTouchStartPan(o),this.state=b.TOUCH_PAN;break;default:this.state=b.NONE}break;case 2:switch(this.touches.TWO){case ot.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=b.TOUCH_DOLLY_PAN;break;case ot.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=b.TOUCH_DOLLY_ROTATE;break;default:this.state=b.NONE}break;default:this.state=b.NONE}this.state!==b.NONE&&this.dispatchEvent(oe)}function zs(o){switch(this._trackPointer(o),this.state){case b.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case b.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case b.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case b.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=b.NONE}}function Fs(o){this.enabled!==!1&&o.preventDefault()}function Os(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ls(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Is={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ns extends wt{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof X?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qe.clone(t.uniforms),this.material=new X({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Oe(this.material)}render(t,e,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ye extends wt{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,s){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class Us extends wt{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class js{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const s=t.getSize(new M);this._width=s.width,this._height=s.height,e=new Lt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bt}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ns(Is),this.copyPass.material.blending=Ce,this.timer=new Ye}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let s=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),r.needsSwap){if(s){const n=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),h.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}ye!==void 0&&(r instanceof ye?s=!0:r instanceof Us&&(s=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new M);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Bs extends wt{constructor(t,e,s=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new H}render(t,e,s){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Ot=-15.5,R=-2.6,K=-.55,J=.75,$=2.05,et=3.15,Ie=19,Gs=.56,Hs=.78,N=1.62,G=.66,Xs=.1,ee=1.16,Ne=.29,Ws=7.6,gt=K-.3,Vs=o=>Math.min(1,Math.max(0,o));function q(o){if(o<=K){const t=Vs((o-R)/(K-R));return G+(N-G)*Math.pow(1-t,1.7)}if(o<=$){const[t,e]=o<=J?[K,J]:[J,$],s=(o-t)/(e-t);return G-Xs*Math.sin(Math.PI*s)}return G}const Ks={low:{threads:1100,heroes:170,samples:128,sparks:650,dust:1100,embers:260,stars:800,maxDpr:1.25,msaa:2},medium:{threads:1800,heroes:260,samples:160,sparks:1100,dust:2e3,embers:440,stars:1200,maxDpr:1.5,msaa:2},high:{threads:2800,heroes:360,samples:192,sparks:1800,dust:3400,embers:700,stars:1800,maxDpr:1.75,msaa:4}},I=o=>`(${Number.isInteger(o)?o.toFixed(1):String(o)})`,nt=`
#define X_START ${I(Ot)}
#define X_MOUTH ${I(R)}
#define X_NECK ${I(K)}
#define X_B1 ${I(J)}
#define X_B2 ${I($)}
#define X_FLANGE ${I(et)}
#define X_END ${I(Ie)}
#define S_MOUTH ${I(Gs)}
#define S_FLANGE ${I(Hs)}
#define R_MOUTH ${I(N)}
#define R_NECK ${I(G)}
#define T_R_MOUTH ${I(ee)}
#define T_R_CORE ${I(Ne)}
#define T_R_SPREAD ${I(Ws)}
#define CORE_X ${I(gt)}
#ifndef PI
#define PI 3.141592653589793
#endif
#ifndef TAU
#define TAU 6.283185307179586
#endif
#ifndef sq
#define sq(x) ((x) * (x))
#endif
`,D=Math.PI*2;function lt(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Et(o){let t=0;for(;t===0;)t=o();const e=o();return Math.sqrt(-2*Math.log(t))*Math.cos(D*e)}const xt=(o,t,e)=>Math.min(e,Math.max(t,o)),Dt=(o,t,e)=>o+(t-o)*e;function tt(o,t,e){const s=xt((e-o)/(t-o),0,1);return s*s*(3-2*s)}const qs=o=>{const t=xt(o,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},be=o=>-(Math.cos(Math.PI*xt(o,0,1))-1)/2,Ct=(o,t)=>1-Math.exp(-o*t);function Ys(){return{uTime:{value:0},uFlow:{value:1},uPixelRatio:{value:1},uResolution:{value:new M(1,1)},uFocus:{value:16},uAperture:{value:.0035},uReveal:{value:100},uSurge:{value:100},uIgnite:{value:1},uHueShift:{value:0}}}const Zs=[[0,"#4b2bff"],[.08,"#6f35ff"],[.16,"#a43dff"],[.24,"#e03cff"],[.31,"#ff3fae"],[.38,"#ff3f62"],[.45,"#ff5a2a"],[.52,"#ff8a2c"],[.59,"#ffbe45"],[.65,"#ffe27a"],[.69,"#c9ff6e"],[.75,"#3dffc0"],[.82,"#2fe0ff"],[.89,"#3aa2ff"],[.95,"#4363ff"],[1,"#4b2bff"]];function $s(o){const t=parseInt(o.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function Qs(o=256){const t=new Uint8Array(o*4),e=Zs.map(([i,a])=>[i,...$s(a)]);for(let i=0;i<o;i++){const a=(i+.5)/o;let r=0;for(;r<e.length-2&&a>e[r+1][0];)r++;const n=e[r],h=e[r+1],c=(a-n[0])/Math.max(1e-6,h[0]-n[0]),l=c*c*(3-2*c);t[i*4+0]=Math.round(n[1]+(h[1]-n[1])*l),t[i*4+1]=Math.round(n[2]+(h[2]-n[2])*l),t[i*4+2]=Math.round(n[3]+(h[3]-n[3])*l),t[i*4+3]=255}const s=new Pe(t,o,1,Ft,es);return s.colorSpace=ss,s.wrapS=is,s.wrapT=os,s.magFilter=vt,s.minFilter=vt,s.generateMipmaps=!1,s.needsUpdate=!0,s}const ht=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

vec3 snoise3(vec3 p) {
  return vec3(
    snoise(p),
    snoise(p + vec3(31.416, -47.853, 12.793)),
    snoise(p + vec3(-23.721, 19.137, 61.423))
  );
}

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
`,It=`
float sToX(float s) {
  if (s < S_MOUTH) return mix(X_START, X_MOUTH, s / S_MOUTH);
  if (s < S_FLANGE) return mix(X_MOUTH, X_FLANGE, (s - S_MOUTH) / (S_FLANGE - S_MOUTH));
  return mix(X_FLANGE, X_END, (s - S_FLANGE) / (1.0 - S_FLANGE));
}

float intakeU(float x) {
  return clamp((X_MOUTH - x) / (X_MOUTH - X_START), 0.0, 1.0);
}

float envelope(float x) {
  if (x < X_MOUTH) return mix(T_R_MOUTH, T_R_SPREAD, pow(intakeU(x), 1.35));
  float r = mix(T_R_MOUTH, T_R_CORE, smoothstep(X_MOUTH, X_NECK, x));
  float o = max(x - X_FLANGE, 0.0);
  return r + o * 0.010 + o * o * 0.0009;
}

float heatAt(float x) {
  return smoothstep(X_MOUTH - 3.2, X_MOUTH + 0.4, x) * (1.0 - smoothstep(X_FLANGE - 0.4, X_FLANGE + 3.5, x));
}

float latticeR(float x) {
  if (x <= X_NECK) {
    float t = clamp((x - X_MOUTH) / (X_NECK - X_MOUTH), 0.0, 1.0);
    return R_NECK + (R_MOUTH - R_NECK) * pow(1.0 - t, 1.7);
  }
  return R_NECK;
}
`,Js=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ti=`
varying vec3 vDir;
${ht}

float fbm(vec3 p) {
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 6; i++) {
    s += a * snoise(p);
    p = p * 2.03 + vec3(1.7, -2.3, 0.9);
    a *= 0.5;
  }
  return s;
}

vec3 starField(vec3 d) {
  vec3 col = vec3(0.0);
  for (int layer = 0; layer < 2; layer++) {
    float scale = layer == 0 ? 170.0 : 380.0;
    vec3 p = d * scale;
    vec3 cell = floor(p);
    vec3 f = fract(p) - 0.5;
    float h = hash13(cell + float(layer) * 17.0);
    if (h > 0.984) {
      vec3 jitter = vec3(hash13(cell + 1.3), hash13(cell + 2.7), hash13(cell + 5.1)) - 0.5;
      float dist = length(f - jitter * 0.6);
      float b = pow(hash13(cell + 9.1), 5.0) * 1.6 + 0.06;
      vec3 tint = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.84, 0.66), hash13(cell + 3.3));
      col += exp(-dist * dist * 70.0) * b * tint;
    }
  }
  return col;
}

void main() {
  vec3 d = normalize(vDir);
  vec3 q = d * 1.9;
  vec3 w = vec3(fbm(q + vec3(1.7, 9.2, 3.1)), fbm(q + vec3(8.3, 2.8, 5.5)), fbm(q + vec3(4.1, 6.3, 1.2)));
  float n = fbm(q + w * 1.5);
  float n2 = fbm(q * 2.1 + w * 2.2 + vec3(7.0));
  float clouds = smoothstep(-0.1, 0.85, n);
  float wisps = smoothstep(0.1, 0.85, n2);

  float c = max(dot(d, normalize(vec3(-0.06, -0.04, -1.0))), 0.0);
  float warm = pow(c, 70.0);
  float warmWide = pow(c, 14.0);
  float side = d.x / max(-d.z, 0.25);
  float left = smoothstep(0.05, -0.75, side);
  float right = smoothstep(-0.05, 0.75, side);

  vec3 col = vec3(0.0018, 0.0024, 0.0065);
  col += vec3(0.010, 0.010, 0.030) * clouds;
  col += vec3(0.055, 0.016, 0.08) * wisps * clouds * (0.25 + left);
  col += vec3(0.06, 0.008, 0.02) * wisps * left * smoothstep(0.25, -0.35, d.y);
  col += vec3(0.006, 0.022, 0.055) * clouds * (0.2 + right);
  col += vec3(0.30, 0.12, 0.035) * clouds * warmWide * 0.55;
  col += vec3(0.55, 0.26, 0.09) * warm * (0.35 + clouds);

  float lanes = smoothstep(0.2, 0.7, fbm(q * 3.1 + w * 2.6 + vec3(3.3)));
  col *= 1.0 - lanes * 0.6;
  col += starField(d) * (1.0 - clouds * 0.5) * 0.7;
  gl_FragColor = vec4(col, 1.0);
}
`;function ei(o,t=512){const e=new ie,s=new X({vertexShader:Js,fragmentShader:ti,side:as,depthWrite:!1}),i=new Z(new te(10,64,32),s);e.add(i);const a=new rs(t,{type:bt,generateMipmaps:!0,minFilter:ns,magFilter:vt});new ls(.1,100,a).update(o,e);const n=new hs(o),h=n.fromCubemap(a.texture);return n.dispose(),i.geometry.dispose(),s.dispose(),{background:a.texture,environment:h.texture,dispose:()=>{a.dispose(),h.dispose()}}}const Ue=`
float cocPx(float viewZ) {
  return min(uAperture * abs(viewZ - uFocus) / viewZ * uResolution.y, 28.0 * uPixelRatio);
}
`,ae=`
varying vec3 vColor;
varying float vBokeh;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;
  float soft = exp(-r * r * 4.0);
  float disc = smoothstep(1.0, 0.8, r) * (0.7 + 0.3 * smoothstep(0.45, 0.95, r));
  float a = mix(soft, disc * 0.55, vBokeh);
  gl_FragColor = vec4(vColor * a, 1.0);
}
`;function re(o,t,e){const s=new yt;s.setAttribute("position",new rt(new Float32Array(o*3),3));for(const[a,{array:r,size:n}]of Object.entries(t))s.setAttribute(a,new rt(r,n));const i=new ze(s,e);return i.frustumCulled=!1,i}const st={blending:ms,blendEquation:fe,blendSrc:ps,blendDst:me,blendEquationAlpha:fe,blendSrcAlpha:us,blendDstAlpha:me},si=`
attribute vec4 aStar;
uniform float uTime;
uniform float uPixelRatio;
uniform float uIntensity;
varying vec3 vColor;
varying float vBokeh;
void main() {
  vec3 p = normalize(aStar.xyz) * 150.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float s = aStar.w;
  float size = mix(1.0, 2.6, pow(fract(s * 13.7), 6.0));
  float tw = 0.6 + 0.4 * sin(uTime * (0.6 + fract(s * 7.1) * 2.4) + s * 40.0);
  gl_PointSize = size * uPixelRatio * 2.2;
  vec3 tint = mix(vec3(0.72, 0.8, 1.0), vec3(1.0, 0.82, 0.64), fract(s * 3.3));
  vColor = tint * tw * uIntensity * (0.25 + pow(fract(s * 29.1), 3.0) * 1.6);
  vBokeh = 0.0;
}
`;class ii{points;uniforms={uIntensity:{value:1}};constructor(t,e){const s=lt(3),i=new Float32Array(t*4);for(let r=0;r<t;r++){const n=s()*2-1,h=s()*D,c=Math.sqrt(1-n*n);i.set([Math.cos(h)*c,n,Math.sin(h)*c,s()],r*4)}const a=new X({uniforms:{...this.uniforms,uTime:e.uTime,uPixelRatio:e.uPixelRatio},vertexShader:si,fragmentShader:ae,transparent:!0,depthWrite:!1,...st});this.points=re(t,{aStar:{array:i,size:4}},a),this.points.renderOrder=0}}const oi=`
${nt}
attribute vec4 aSeed;
uniform float uTime;
uniform float uFlow;
uniform float uPixelRatio;
uniform vec2 uResolution;
uniform float uFocus;
uniform float uAperture;
uniform float uIgnite;
uniform float uIntensity;
uniform vec3 uBoxMin;
uniform vec3 uBoxSize;
varying vec3 vColor;
varying float vBokeh;
${ht}
${Ue}
void main() {
  vec3 p = uBoxMin + aSeed.xyz * uBoxSize;
  float drift = uTime * uFlow * (0.08 + aSeed.w * 0.12);
  p.x = uBoxMin.x + mod(p.x - uBoxMin.x + drift, uBoxSize.x);
  p += snoise3(p * 0.13 + vec3(0.0, uTime * 0.02, uTime * 0.015)) * 0.7;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float viewZ = max(-mv.z, 0.1);
  float coc = cocPx(viewZ);
  float size = mix(0.8, 2.0, aSeed.w) * uPixelRatio * clamp(uFocus / viewZ, 0.6, 2.5);
  float total = size + coc;
  gl_PointSize = max(total, 1.0) * 2.0;

  float dCore = length(p - vec3(CORE_X, 0.0, 0.0));
  float lit = 0.035 + 3.2 * uIgnite / (1.0 + dCore * dCore * 0.32);
  float edgeX = smoothstep(0.0, 1.5, p.x - uBoxMin.x) * smoothstep(0.0, 1.5, uBoxMin.x + uBoxSize.x - p.x);
  float edgeY = smoothstep(0.0, 1.8, p.y - uBoxMin.y) * smoothstep(0.0, 1.8, uBoxMin.y + uBoxSize.y - p.y);
  float edge = edgeX * edgeY;
  vec3 warm = vec3(1.0, 0.66, 0.38);
  vec3 cool = vec3(0.55, 0.6, 1.0);
  vec3 col = mix(cool, warm, clamp(2.2 / (1.0 + dCore * 0.35), 0.0, 1.0));
  float energy = (size * size) / max(total * total, 1e-3);
  vColor = col * lit * uIntensity * edge * max(energy, 0.03) * (0.5 + 0.5 * sin(uTime * (0.5 + aSeed.w) + aSeed.x * 50.0) * 0.6 + 0.3);
  vBokeh = smoothstep(4.0, 16.0, coc);
}
`;class ai{points;uniforms={uIntensity:{value:1}};constructor(t,e){const s=lt(11),i=new Float32Array(t*4);for(let r=0;r<t;r++)i.set([s(),s(),s(),s()],r*4);const a=new X({uniforms:{...this.uniforms,uTime:e.uTime,uFlow:e.uFlow,uPixelRatio:e.uPixelRatio,uResolution:e.uResolution,uFocus:e.uFocus,uAperture:e.uAperture,uIgnite:e.uIgnite,uBoxMin:{value:new g(-15,-7.5,-11)},uBoxSize:{value:new g(32,15,20.5)}},vertexShader:oi,fragmentShader:ae,transparent:!0,depthWrite:!1,...st});this.points=re(t,{aSeed:{array:i,size:4}},a),this.points.renderOrder=4}}const ri=`
${nt}
attribute vec4 aSeed;
uniform float uTime;
uniform float uPixelRatio;
uniform vec2 uResolution;
uniform float uFocus;
uniform float uAperture;
uniform float uIgnite;
uniform float uIntensity;
uniform float uBurst;
varying vec3 vColor;
varying float vBokeh;
${ht}
${It}
${Ue}
void main() {
  float life = mix(2.6, 6.5, aSeed.x);
  float t = uTime / life + aSeed.y;
  float age = fract(t);
  float cycle = floor(t);
  float h1 = hash11(aSeed.z * 91.7 + cycle * 1.37);
  float h2 = hash11(aSeed.w * 53.1 + cycle * 2.11);
  float h3 = hash11(aSeed.x * 17.9 + cycle * 0.73);

  float sx = mix(X_MOUTH - 0.9, X_NECK + 1.4, h1 * h1);
  float ang = h2 * TAU;
  float rad = latticeR(sx) * mix(0.55, 1.05, h3);
  vec3 p0 = vec3(sx, sin(ang) * rad, cos(ang) * rad);
  vec3 radialDir = normalize(vec3(0.0, p0.y, p0.z) + 1e-4);
  vec3 vel = radialDir * mix(0.2, 1.05, h3) * (1.0 + uBurst * 2.0) + vec3(mix(-0.45, 0.15, h1), 0.3, 0.0);
  vec3 p = p0 + vel * age * life * 0.5;
  p += snoise3(p * 0.6 + vec3(0.0, uTime * 0.25, 0.0)) * 0.45 * age;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float viewZ = max(-mv.z, 0.1);
  float coc = cocPx(viewZ);
  float size = mix(0.9, 2.6, h3) * (1.0 - age * 0.6) * uPixelRatio * clamp(uFocus / viewZ, 0.6, 2.0);
  float total = size + coc;
  gl_PointSize = max(total, 1.0) * 2.0;

  float flicker = 0.65 + 0.35 * sin(uTime * (8.0 + h1 * 18.0) + h2 * 50.0);
  vec3 col = mix(vec3(1.0, 0.88, 0.6), vec3(1.0, 0.32, 0.06), smoothstep(0.0, 0.7, age));
  float fade = smoothstep(0.0, 0.06, age) * pow(1.0 - age, 1.6);
  float energy = (size * size) / max(total * total, 1e-3);
  vColor = col * fade * flicker * uIntensity * uIgnite * energy * 2.4;
  vBokeh = smoothstep(4.0, 16.0, coc);
}
`;class ni{points;uniforms={uIntensity:{value:1},uBurst:{value:0}};constructor(t,e){const s=lt(17),i=new Float32Array(t*4);for(let r=0;r<t;r++)i.set([s(),s(),s(),s()],r*4);const a=new X({uniforms:{...this.uniforms,uTime:e.uTime,uPixelRatio:e.uPixelRatio,uResolution:e.uResolution,uFocus:e.uFocus,uAperture:e.uAperture,uIgnite:e.uIgnite},vertexShader:ri,fragmentShader:ae,transparent:!0,depthWrite:!1,...st});this.points=re(t,{aSeed:{array:i,size:4}},a),this.points.renderOrder=4}}const je=[[.23,0,.15],[.11,.18,.34],[.23,.39,.56],[.12,.57,.64],[.04,.67,.71],[.2,.74,.86],[.08,.87,.97]],li=je.reduce((o,t)=>o+t[0],0);function hi(o){let t=o()*li;for(const[e,s,i]of je){if(t<e)return s+o()*(i-s);t-=e}return o()}function ci(o,t,e){const s=lt(e),i=new Float32Array(o*16),a=Math.max(24,Math.round(o/15)),r=Array.from({length:a},()=>({theta:s()*D,rho:Math.sqrt(s())*.97,hue:hi(s),spread:.025+s()*.075}));for(let n=0;n<o;n++){const h=n<t,c=r[Math.floor(s()*a)];let l=Math.cos(c.theta)*c.rho+Et(s)*c.spread,p=Math.sin(c.theta)*c.rho+Et(s)*c.spread;const u=Math.hypot(l,p);u>1&&(l/=u,p/=u);const f=Math.atan2(p,l),m=Math.min(1,Math.hypot(l,p)),v=(c.hue+Et(s)*.022+1)%1,w=h?.1+Math.pow(s(),2)*.32:.016+Math.pow(s(),3)*.09,k=h?1.4+s()*2:.6+s()*.5,O=h?s()<.86?0:s()*.28:s()<.6?0:s()*.42,x=O<.12&&s()<(h?.07:.025),P=-10.5+s()*6,W=.85+s()*.7,E=x?.22+s()*.36:0,_=(s()<.5?0:Math.PI)+Et(s)*.45,A=s()<.14?.45+s()*.85:.03+s()*.1,y=1.5+s()*2.4,L=s(),Y=h&&s()<.55||s()<.04?1:0;i.set([f,m,s(),s(),v,w,k,O,P,W,E,_,A,y,L,Y],n*16)}return i}const ui=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,pi=`
${nt}
uniform sampler2D uParams;
uniform float uTime;
uniform float uFlow;
uniform float uChaos;
uniform float uSpin;
uniform float uSamples;
uniform float uSurge;
uniform vec3 uRayOrigin;
uniform vec3 uRayDir;
uniform float uPointer;

${ht}
${It}

void main() {
  ivec2 id = ivec2(gl_FragCoord.xy);
  int ti = id.y;
  float s = float(id.x) / (uSamples - 1.0);

  vec4 pa = texelFetch(uParams, ivec2(0, ti), 0);
  vec4 pl = texelFetch(uParams, ivec2(2, ti), 0);
  vec4 pf = texelFetch(uParams, ivec2(3, ti), 0);

  float x = sToX(s);
  float u = intakeU(x);
  float tf = uTime * uFlow;

  float wind = smoothstep(X_MOUTH - 1.6, X_NECK + 0.8, x);
  float outX = max(x - X_FLANGE, 0.0);
  float ang = pa.x + wind * (2.6 + uSpin) + outX * 0.32;
  float r = envelope(x) * pa.y;

  float front = X_START + uSurge * 9.5;
  float shock = exp(-sq((x - front) / 1.3)) * (1.0 - smoothstep(2.0, 3.2, uSurge)) * u;
  r *= 1.0 + shock * 0.24;

  vec3 pos = vec3(x, sin(ang) * r, cos(ang) * r);

  if (u > 0.0) {
    vec2 lane = vec2(cos(pa.x), sin(pa.x)) * pa.y;
    float A = uChaos * 2.45 * pow(u, 1.05);
    vec3 q = vec3(x * 0.21 - tf * 0.055, lane * 1.3);
    vec3 w = snoise3(q * 0.55 + vec3(3.1, 7.7, 1.9 + tf * 0.015));
    vec3 n = snoise3(q + w * 0.65);
    pos += vec3(n.x * 0.32, n.y + 0.22 * sin(x * 0.27 + 1.3), n.z) * A;

    float fa = uChaos * 0.7 * pow(u, 1.55);
    vec3 n2 = snoise3(vec3(x * 0.6 - tf * 0.16, pa.z * 17.0, pa.w * 11.0));
    pos += vec3(n2.x * 0.25, n2.y, n2.z) * fa;

    if (pl.z > 0.0) {
      float lt = clamp((x - (pl.x - pl.y)) / (2.0 * pl.y), 0.0, 1.0);
      float e = lt * lt * (3.0 - 2.0 * lt);
      float la = e * TAU;
      float R = pl.z * (0.82 + 0.18 * sin(tf * 0.45 + pa.z * TAU));
      vec2 lo = vec2(-sin(la) * R, (1.0 - cos(la)) * R);
      pos.x += lo.x;
      pos.y += lo.y * cos(pl.w);
      pos.z += lo.y * sin(pl.w);
    }
  }

  float o = smoothstep(X_FLANGE + 1.5, X_END - 2.5, x);
  if (o > 0.0) {
    vec3 n3 = snoise3(vec3(x * 0.32 - tf * 0.4, pa.z * 9.1, pa.w * 3.3));
    pos.yz += n3.yz * o * pf.x * 1.6;
  }
  pos.y += sin(x * 0.9 + tf * 0.8 + pa.z * TAU) * 0.01;

  float infl = 0.0;
  if (uPointer > 0.001) {
    vec3 rel = pos - uRayOrigin;
    vec3 perp = rel - uRayDir * dot(rel, uRayDir);
    float d = length(perp);
    float R = 1.35 * (0.7 + 0.6 * pa.w) * (0.85 + 0.15 * sin(x * 3.1 + pa.z * TAU + uTime * 1.3));
    float k = uPointer * (1.0 - smoothstep(X_MOUTH - 2.2, X_MOUTH + 0.2, x));
    float f = k * sq(max(1.0 - d / R, 0.0));
    vec3 dir = d > 1e-4 ? perp / d : vec3(0.0, 1.0, 0.0);
    pos += dir * f * R * 0.75;
    infl = f;
  }

  gl_FragColor = vec4(pos, infl);
}
`;class mi{count;heroes;samples;paramsTexture;target;uniforms;scene=new ie;camera=new Ee(-1,1,1,-1,0,1);material;quad;constructor(t,e,s){this.count=e.count,this.heroes=Math.min(e.heroes,e.count),this.samples=e.samples;const i=ci(this.count,this.heroes,e.seed??20261126);this.paramsTexture=new Pe(i,4,this.count,Ft,pe),this.paramsTexture.minFilter=Mt,this.paramsTexture.magFilter=Mt,this.paramsTexture.generateMipmaps=!1,this.paramsTexture.needsUpdate=!0;const a=t.extensions.has("EXT_color_buffer_float");this.target=new Lt(this.samples,this.count,{type:a?pe:bt,format:Ft,minFilter:Mt,magFilter:Mt,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.uniforms={uParams:{value:this.paramsTexture},uSamples:{value:this.samples},uChaos:{value:1},uSpin:{value:0},uRayOrigin:{value:new g},uRayDir:{value:new g(0,0,-1)},uPointer:{value:0}},this.material=new X({uniforms:{...this.uniforms,uTime:s.uTime,uFlow:s.uFlow,uSurge:s.uSurge},vertexShader:ui,fragmentShader:pi,depthTest:!1,depthWrite:!1}),this.quad=new Z(new ke(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad)}get texture(){return this.target.texture}compute(t){const e=t.getRenderTarget();t.setRenderTarget(this.target),t.render(this.scene,this.camera),t.setRenderTarget(e)}dispose(){this.target.dispose(),this.paramsTexture.dispose(),this.material.dispose(),this.quad.geometry.dispose()}}const fi=`
${nt}
uniform sampler2D uPath;
uniform sampler2D uParams;
uniform sampler2D uPalette;
uniform float uSamples;
uniform vec2 uResolution;
uniform float uPixelRatio;
uniform float uTime;
uniform float uFlow;
uniform float uFocus;
uniform float uAperture;
uniform float uReveal;
uniform float uSurge;
uniform float uIgnite;
uniform float uHueShift;
uniform float uIntensity;
uniform float uWidth;

varying vec3 vColor;
varying float vOffset;
varying float vSigma;

${It}

void main() {
  int ti = gl_InstanceID;
  int last = int(uSamples) - 1;
  int si = int(position.x + 0.5);
  float side = position.y;

  vec4 P = texelFetch(uPath, ivec2(si, ti), 0);
  vec3 pA = texelFetch(uPath, ivec2(max(si - 1, 0), ti), 0).xyz;
  vec3 pB = texelFetch(uPath, ivec2(min(si + 1, last), ti), 0).xyz;

  vec4 mv = modelViewMatrix * vec4(P.xyz, 1.0);
  vec4 clip = projectionMatrix * mv;
  vec4 cA = projectionMatrix * (modelViewMatrix * vec4(pA, 1.0));
  vec4 cB = projectionMatrix * (modelViewMatrix * vec4(pB, 1.0));
  vec2 hres = uResolution * 0.5;
  vec2 dir = (cB.xy / cB.w - cA.xy / cA.w) * hres;
  float dl = length(dir);
  dir = dl > 1e-4 ? dir / dl : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);

  vec4 p0 = texelFetch(uParams, ivec2(0, ti), 0);
  vec4 p1 = texelFetch(uParams, ivec2(1, ti), 0);
  vec4 p3 = texelFetch(uParams, ivec2(3, ti), 0);

  float s = float(si) / float(last);
  float xs = sToX(s);

  float viewZ = max(-mv.z, 0.1);
  float persp = clamp(uFocus / viewZ, 0.55, 1.8);
  float w = p1.z * uWidth * uPixelRatio * persp;
  float coc = min(uAperture * abs(viewZ - uFocus) / viewZ * uResolution.y, 16.0 * uPixelRatio);
  float wDraw = max(w + coc, 1.5);
  float sigma = wDraw * 0.5;
  float halfW = sigma * 1.9 + 0.75;
  clip.xy += nrm * side * halfW / hres * clip.w;
  gl_Position = clip;
  vOffset = side * halfW;
  vSigma = sigma;

  float hue = p1.x + uHueShift + 0.06 * sin(xs * 0.42 + p0.z * TAU + uTime * 0.2);
  vec3 base = textureLod(uPalette, vec2(hue, 0.5), 0.0).rgb;
  float heat = heatAt(xs) * clamp(uIgnite, 0.0, 1.0);
  vec3 col = mix(base, vec3(1.0, 0.78, 0.55), heat * 0.62);

  float env = envelope(xs);
  float density = clamp(env / T_R_MOUTH, 0.12, 1.0);
  float I = p1.y * uIntensity * density * (1.0 + heat * 1.8 * uIgnite);

  float cable = smoothstep(X_FLANGE - 0.2, X_FLANGE + 2.2, xs);
  I *= mix(1.0, mix(0.07, 1.25, p3.w), cable);
  col = mix(col, base * 1.1, cable * p3.w * 0.65);

  float ph = xs * 0.85 - uTime * uFlow * p3.y + p3.z * TAU;
  float pulse = pow(max(0.5 + 0.5 * sin(ph), 0.0), 28.0);
  I *= 1.0 + pulse * 3.2;

  I *= 1.0 + P.w * 2.2;

  I *= smoothstep(p1.w, p1.w + 0.05, s) * (1.0 - smoothstep(0.93, 1.0, s));
  I *= mix(0.45, 1.0, smoothstep(X_START, X_START + 6.5, xs));

  float vis = 1.0 - smoothstep(uReveal - 1.4, uReveal, xs);
  float fuse = exp(-sq((xs - uReveal) / 0.55));
  I = I * vis + fuse * p1.y * 2.2 * smoothstep(p1.w, p1.w + 0.05, s);

  float front = X_START + uSurge * 9.5;
  float sg = exp(-sq((xs - front) / 0.9)) * (1.0 - smoothstep(3.0, 4.2, uSurge));
  I *= 1.0 + sg * 6.0;
  col = mix(col, vec3(1.0, 0.9, 0.75), sg * 0.5);

  vColor = col * I * (w / wDraw);
}
`,di=`
varying vec3 vColor;
varying float vOffset;
varying float vSigma;

void main() {
  float d = vOffset / vSigma;
  float a = exp(-d * d * 1.1);
  gl_FragColor = vec4(vColor * a, 1.0);
}
`;class vi{mesh;uniforms;constructor(t,e,s){const i=t.samples,a=new Float32Array(i*2*3);for(let c=0;c<i;c++)a.set([c,-1,0,c,1,0],c*6);const r=[];for(let c=0;c<i-1;c++){const l=c*2;r.push(l,l+2,l+1,l+1,l+2,l+3)}const n=new cs;n.setAttribute("position",new rt(a,3)),n.setIndex(r),n.instanceCount=t.count,this.uniforms={uIntensity:{value:1},uWidth:{value:1}};const h=new X({uniforms:{...this.uniforms,uPath:{value:t.texture},uParams:{value:t.paramsTexture},uPalette:{value:s},uSamples:{value:i},uResolution:e.uResolution,uPixelRatio:e.uPixelRatio,uTime:e.uTime,uFlow:e.uFlow,uFocus:e.uFocus,uAperture:e.uAperture,uReveal:e.uReveal,uSurge:e.uSurge,uIgnite:e.uIgnite,uHueShift:e.uHueShift},vertexShader:fi,fragmentShader:di,transparent:!0,depthWrite:!1,depthTest:!0,side:De,...st});this.mesh=new Z(n,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const gi=`
${nt}
attribute vec4 aSpark;
uniform sampler2D uPath;
uniform sampler2D uParams;
uniform sampler2D uPalette;
uniform float uSamples;
uniform vec2 uResolution;
uniform float uPixelRatio;
uniform float uTime;
uniform float uFlow;
uniform float uFocus;
uniform float uAperture;
uniform float uReveal;
uniform float uIgnite;
uniform float uHueShift;
uniform float uIntensity;

varying vec3 vColor;

${It}

void main() {
  int ti = int(aSpark.x + 0.5);
  float s = fract(aSpark.z + uTime * uFlow * aSpark.y);
  float fs = s * (uSamples - 1.0);
  int i0 = int(floor(fs));
  int i1 = min(i0 + 1, int(uSamples) - 1);
  vec3 p = mix(texelFetch(uPath, ivec2(i0, ti), 0).xyz, texelFetch(uPath, ivec2(i1, ti), 0).xyz, fract(fs));

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  float viewZ = max(-mv.z, 0.1);
  float coc = min(uAperture * abs(viewZ - uFocus) / viewZ * uResolution.y, 20.0 * uPixelRatio);
  float size = aSpark.w * uPixelRatio * clamp(uFocus / viewZ, 0.5, 2.0);
  float total = max(size + coc, 1.5);
  gl_PointSize = total * 2.5;

  vec4 p1 = texelFetch(uParams, ivec2(1, ti), 0);
  float xs = sToX(s);
  float heat = heatAt(xs) * clamp(uIgnite, 0.0, 1.0);
  vec3 base = textureLod(uPalette, vec2(p1.x + uHueShift, 0.5), 0.0).rgb;
  vec3 col = mix(base, vec3(1.0, 0.86, 0.7), 0.3 + heat * 0.55);

  float fade = smoothstep(p1.w, p1.w + 0.05, s) * (1.0 - smoothstep(0.9, 1.0, s));
  float vis = 1.0 - smoothstep(uReveal - 1.4, uReveal, xs);
  float density = clamp(envelope(xs) / T_R_MOUTH, 0.25, 1.0);
  float energy = (size * size) / (total * total);
  vColor = col * uIntensity * fade * vis * density * energy * (1.0 + heat * 1.5);
}
`,xi=`
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 5.0;
  float a = exp(-d * d * 2.0) + exp(-d * 1.7) * 0.12;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vColor * a, 1.0);
}
`;class yi{points;uniforms;constructor(t,e,s,i){const a=lt(7),r=new Float32Array(e*4);for(let c=0;c<e;c++){const l=a()<.6,p=l?Math.floor(a()*t.heroes):t.heroes+Math.floor(a()*Math.max(1,t.count-t.heroes));r[c*4+0]=Math.min(t.count-1,p),r[c*4+1]=.035+a()*.055,r[c*4+2]=a(),r[c*4+3]=l?1.4+a()*1.8:.9+a()*1}const n=new yt;n.setAttribute("position",new rt(new Float32Array(e*3),3)),n.setAttribute("aSpark",new rt(r,4)),this.uniforms={uIntensity:{value:1.6}};const h=new X({uniforms:{...this.uniforms,uPath:{value:t.texture},uParams:{value:t.paramsTexture},uPalette:{value:i},uSamples:{value:t.samples},uResolution:s.uResolution,uPixelRatio:s.uPixelRatio,uTime:s.uTime,uFlow:s.uFlow,uFocus:s.uFocus,uAperture:s.uAperture,uReveal:s.uReveal,uIgnite:s.uIgnite,uHueShift:s.uHueShift},vertexShader:gi,fragmentShader:xi,transparent:!0,depthWrite:!1,...st});this.points=new ze(n,h),this.points.frustumCulled=!1,this.points.renderOrder=3}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}}const ft=new g(1,0,0),Q=o=>new g(0,Math.sin(o),Math.cos(o)),bi=o=>new g(0,Math.cos(o),-Math.sin(o)),S=(o,t,e)=>new g(o,Math.sin(e)*t,Math.cos(e)*t),Xt=new g,we=new g,_e=new g,Se=new g,Wt=new g;function Te(o,t,e){for(let s=0;s<o.length;s+=3)if(Xt.fromArray(t,o[s]*3),we.fromArray(t,o[s+1]*3),_e.fromArray(t,o[s+2]*3),Wt.subVectors(we,Xt).cross(_e.sub(Xt)),!(Wt.lengthSq()<1e-16)){if(Se.fromArray(e,o[s]*3),Wt.dot(Se)<0)for(let i=0;i<o.length;i+=3){const a=o[i+1];o[i+1]=o[i+2],o[i+2]=a}return}}function ne(o,t,e,s,i=!1){const a=o.length,r=new g,n=[];for(let x=0;x<a;x++){const P=i?o[(x-1+a)%a]:o[Math.max(0,x-1)],W=i?o[(x+1)%a]:o[Math.min(a-1,x+1)];r.subVectors(W,P).normalize();const E=t[Math.min(x,t.length-1)],_=E.clone().addScaledVector(r,-E.dot(r)).normalize(),A=new g().crossVectors(r,_).normalize();n.push({p:o[x],N:_,B:A,T:r.clone()})}i&&n.push(n[0]);const h=e/2,c=s/2,l=[[c,h],[c,-h],[-c,-h],[-c,h]],p=[[1,0],[0,-1],[-1,0],[0,1]],u=[],f=[],m=[],v=new g,w=new g,k=(x,P)=>(u.push(x.x,x.y,x.z),f.push(P.x,P.y,P.z),u.length/3-1);for(let x=0;x<4;x++){const P=l[x],W=l[(x+1)%4],E=p[x],_=u.length/3;for(const y of n){w.copy(y.N).multiplyScalar(E[0]).addScaledVector(y.B,E[1]);for(const L of[P,W])v.copy(y.p).addScaledVector(y.N,L[0]).addScaledVector(y.B,L[1]),k(v,w)}const A=[];for(let y=0;y<n.length-1;y++){const L=_+y*2;A.push(L,L+1,L+2,L+1,L+3,L+2)}Te(A,u,f);for(const y of A)m.push(y)}if(!i)for(const x of[0,n.length-1]){const P=n[x],W=P.T.clone().multiplyScalar(x===0?-1:1),E=l.map(A=>(v.copy(P.p).addScaledVector(P.N,A[0]).addScaledVector(P.B,A[1]),k(v,W))),_=[E[0],E[1],E[2],E[0],E[2],E[3]];Te(_,u,f);for(const A of _)m.push(A)}const O=new yt;return O.setAttribute("position",new zt(u,3)),O.setAttribute("normal",new zt(f,3)),O.setIndex(m),O}function T(o,t,e,s,i=128){const a=[],r=[];for(let n=0;n<i;n++){const h=n/i*Math.PI*2;a.push(S(o,t,h)),r.push(Q(h))}return ne(a,r,e,s,!0)}function V(o,t,e,s,i){return ne([o,t],[e,e],s,i,!1)}function Pt(o,t,e,s,i,a,r){const n=[],h=[];for(let c=0;c<=i;c++){const l=o+(t-o)*c/i;n.push(S(l,s(l),e)),h.push(Q(e))}return ne(n,h,a,r,!1)}function wi(o,t,e){const s=new g().subVectors(e,t),i=s.length(),a=new Qt().setFromUnitVectors(new g(0,1,0),s.normalize()),r=new Fe().compose(t.clone().add(e).multiplyScalar(.5),a,new g(1,i,1));return o.applyMatrix4(r)}function Vt(o){return o.deleteAttribute("uv"),o}function kt(o,t,e,s){const i=new Fe().makeBasis(ft,bi(e),Q(e));return i.setPosition(S(o,t,e)),i.scale(s)}const Kt=()=>({dark:[],mid:[],bright:[],glow:[],glowCool:[]}),Me=new H(4.2,1.9,.62),Ae=new H(.55,1.7,2.6);class _i{group=new mt;mouthGroup=new mt;barrelGroup=new mt;flangeGroup=new mt;materials;glowMats;chase=[];windows;lights=[];tmpColor=new H;constructor(){const t=new Bt({color:Me.clone()}),e=new Bt({color:Ae.clone()});this.glowMats=[t,e],this.materials={dark:new Gt({color:3817032,metalness:.86,roughness:.38}),mid:new Gt({color:7041406,metalness:.9,roughness:.32}),bright:new Gt({color:13817308,metalness:1,roughness:.17}),glow:t,glowCool:e,light:new Bt({color:16777215})};const s=Kt(),i=Kt(),a=Kt();this.buildMouth(s),this.buildBarrels(i),this.buildFlange(a),this.addParts(this.mouthGroup,s),this.addParts(this.barrelGroup,i),this.addParts(this.flangeGroup,a),this.addChase(this.mouthGroup,R,N+.092,56,new H(3.2,1.5,.5),.55,4,0);for(const[r,n]of[K,J,$].entries())this.addChase(this.barrelGroup,n-.075,G+.122,28,new H(3.4,1.7,.6),-.8,2,r*.33),this.addChase(this.barrelGroup,n+.075,G+.122,28,new H(.5,1.6,2.6),.6,3,r*.21);this.addFlangeDetail(),this.group.add(this.mouthGroup,this.barrelGroup,this.flangeGroup),this.addLights()}buildMouth(t){t.dark.push(T(R,N,.16,.17,192)),t.mid.push(T(R-.13,N+.07,.06,.09,192)),t.mid.push(T(R+.15,N-.06,.06,.07,192)),t.bright.push(T(R-.05,N+.095,.022,.02,192)),t.bright.push(T(R+.05,N+.095,.022,.02,192)),t.glow.push(T(R+.09,N-.1,.014,.012,192));for(let r=0;r<84;r++){const n=r/84*D;t.mid.push(V(S(R+.02,N-.08,n),S(R+.08,N-.28,n),ft,.011,.03))}for(let r=0;r<20;r++){const n=(r+.5)/20*D,h=r%2===0?.85:.6,c=S(R-.06,N+.05,n),l=S(R-h,N+h*.55,n);t.mid.push(wi(Vt(new fs(.034,1,6)),c,l)),t.glow.push(Vt(new te(.024,10,8)).translate(l.x,l.y,l.z)),t.dark.push(V(S(R-.12,N+.03,n),S(R+.1,N+.03,n),Q(n),.07,.05))}const e=R+.08,s=K-.05,i=[0,.3,.58,.82,1].map(r=>e+(s-e)*r),a=18;for(let r=0;r<a;r++){const n=r/a*D;t.dark.push(Pt(e,s,n,q,30,.05,.066)),t.bright.push(Pt(e,s,n,h=>q(h)+.037,30,.012,.008))}for(const r of i.slice(1,-1))t.mid.push(T(r,q(r),.04,.05,144));for(let r=0;r<i.length-1;r++){const n=i[r],h=i[r+1];for(let c=0;c<a;c++){const l=c/a*D,p=(c+1)/a*D,u=Q((l+p)/2),f=q(n)-.006,m=q(h)-.006;t.mid.push(V(S(n,f,l),S(h,m,p),u,.017,.02)),t.mid.push(V(S(n,f,p),S(h,m,l),u,.017,.02))}}}buildBarrels(t){for(const s of[K,J,$])t.dark.push(T(s,G+.05,.2,.13,144)),t.mid.push(T(s-.13,G+.08,.04,.07,144)),t.mid.push(T(s+.13,G+.08,.04,.07,144)),t.bright.push(T(s,G+.118,.05,.012,144)),t.glow.push(T(s,G-.03,.03,.01,144));const e=12;for(const[s,i]of[[K,J],[J,$]]){const a=s+.1,r=i-.1,n=(s+i)/2;for(let h=0;h<e;h++){const c=(h+.5)/e*D,l=h%3===0;t.dark.push(Pt(a,r,c,q,18,l?.075:.045,l?.085:.055)),l&&t.bright.push(Pt(a,r,c,p=>q(p)+.045,18,.014,.008))}t.mid.push(T(n,q(n),.035,.045,128));for(const[h,c]of[[a,n],[n,r]])for(let l=0;l<e;l++){const p=(l+.5)/e*D,u=(l+1.5)/e*D,f=Q((p+u)/2),m=q(h)-.006,v=q(c)-.006;t.mid.push(V(S(h,m,p),S(c,v,u),f,.016,.02)),t.mid.push(V(S(h,m,u),S(c,v,p),f,.016,.02))}}}buildFlange(t){const e=et;t.dark.push(T(e,.56,.34,.24,144)),t.dark.push(T(e,1.12,.075,1,224)),t.dark.push(T(e,1.73,.26,.24,224)),t.mid.push(T(e-.15,1.87,.035,.05,224)),t.mid.push(T(e+.15,1.87,.035,.05,224)),t.bright.push(T(e-.135,1.6,.012,.018,224)),t.bright.push(T(e-.175,.62,.012,.03,144)),t.glow.push(T(e-.05,.45,.02,.012,128)),t.glowCool.push(T(e-.135,1.68,.006,.006,224));for(let s=0;s<28;s++){const i=s/28*D;t.mid.push(V(S(e-.072,.66,i),S(e-.072,1.6,i),ft,.03,.07)),t.mid.push(V(S(e+.072,.66,i),S(e+.072,1.6,i),ft,.03,.07))}for(let s=0;s<8;s++){const i=s/8*D;for(const a of[-1,1])t.mid.push(V(S($+.12,G+.07,i),S(e-.2,1.3,i+a*.28),Q(i),.03,.03))}t.mid.push(T(e-.2,1.3,.05,.06,192)),t.dark.push(T(e+.42,.47,.5,.07,128)),t.mid.push(T(e+.3,.53,.05,.06,128)),t.bright.push(T(e+.62,.52,.04,.04,128));for(let s=0;s<6;s++){const i=s/6*D+.3,a=.7+s%3*.38,r=S(e,1.84+a,i);t.mid.push(V(S(e,1.84,i),r,ft,.022,.022)),t.mid.push(V(S(e-.12,1.84+a*.6,i),S(e+.12,1.84+a*.6,i),Q(i),.015,.015)),(s%2===0?t.glow:t.glowCool).push(Vt(new te(.028,10,8)).translate(r.x,r.y,r.z))}}addFlangeDetail(){const t=lt(99),e=et,s=e-.0375,i=new de(1,1,1),a=190,r=new At(i,this.materials.mid,a),n=new g;for(let w=0;w<a;w++){const O=(Math.floor(t()*28)+.5)/28*D+(t()-.5)*(D/28)*.45,x=.72+t()*.84,P=.012+t()*.035;n.set(P,.03+t()*.07,.03+t()*.12),r.setMatrixAt(w,kt(s-P/2,x,O,n))}r.instanceMatrix.needsUpdate=!0,this.flangeGroup.add(r);const h=new ds(.5,.5,1,8).rotateZ(Math.PI/2),c=new At(h,this.materials.bright,64);for(let w=0;w<64;w++){const k=w/64*D;c.setMatrixAt(w,kt(e-.14,1.73,k,n.set(.03,.03,.03)))}c.instanceMatrix.needsUpdate=!0,this.flangeGroup.add(c);const l=132,p=new At(i,this.materials.light,l),u=new Float32Array(l),f=new Float32Array(l),m=[],v=[.8,.98,1.2,1.44];for(let w=0;w<l;w++){const O=(Math.floor(t()*28)+.5)/28*D+(t()-.5)*.06,x=v[w%v.length]+(t()-.5)*.04;p.setMatrixAt(w,kt(s-.004,x,O,n.set(.01,.035+t()*.05,.016))),u[w]=t()<.18?0:.5+t()*1.5,f[w]=.3+t()*2.5,m.push(t()<.22?new H(.5,1.5,2.4):new H(3,1.55,.55)),p.setColorAt(w,m[w])}p.instanceMatrix.needsUpdate=!0,this.flangeGroup.add(p),this.windows={mesh:p,base:u,rate:f,colors:m}}addChase(t,e,s,i,a,r,n,h){const c=new At(new de(1,1,1),this.materials.light,i),l=new g(.03,.045,.012);for(let p=0;p<i;p++)c.setMatrixAt(p,kt(e,s,p/i*D,l)),c.setColorAt(p,a);c.instanceMatrix.needsUpdate=!0,t.add(c),this.chase.push({mesh:c,count:i,color:a,speed:r,waves:n,offset:h})}addParts(t,e){Object.keys(e).forEach(s=>{const i=e[s];if(!i.length)return;const a=ys(i,!1);if(i.forEach(n=>n.dispose()),!a)return;const r=new Z(a,this.materials[s]);t.add(r)})}addLights(){const t=[[R+.35,16754784,30],[gt,16765608,36],[(K+$)/2,16763032,20],[et-.35,16769732,16]];for(const[e,s,i]of t){const a=new vs(s,i,0,2);a.position.set(e,0,0),this.group.add(a),this.lights.push({light:a,base:i})}}update(t,e,s,i){this.mouthGroup.rotation.x+=e*.07*i,this.barrelGroup.rotation.x-=e*.11*i,this.flangeGroup.rotation.x+=e*.04*i;const a=1+Math.sin(t*9.1)*.025+Math.sin(t*23.7)*.015;for(const{light:n,base:h}of this.lights)n.intensity=h*s*a;this.glowMats[0].color.copy(Me).multiplyScalar(Math.max(.04,s)),this.glowMats[1].color.copy(Ae).multiplyScalar(Math.max(.04,s));for(const n of this.chase){for(let h=0;h<n.count;h++){const c=h/n.count*n.waves-t*n.speed+n.offset,l=Math.pow(.5+.5*Math.cos(c*D),14);this.tmpColor.copy(n.color).multiplyScalar((.1+l*1.6)*s),n.mesh.setColorAt(h,this.tmpColor)}n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0)}const r=this.windows;for(let n=0;n<r.base.length;n++){const h=.72+.28*Math.sin(t*r.rate[n]+n*1.7);this.tmpColor.copy(r.colors[n]).multiplyScalar(r.base[n]*h*s),r.mesh.setColorAt(n,this.tmpColor)}r.mesh.instanceColor&&(r.mesh.instanceColor.needsUpdate=!0)}dispose(){this.group.traverse(t=>{t instanceof Z&&t.geometry.dispose()}),Object.values(this.materials).forEach(t=>t.dispose())}}const Si=`
varying vec3 vWorld;
varying vec3 vNormalW;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ti=`
${nt}
uniform float uTime;
uniform float uFlow;
uniform float uIntensity;
varying vec3 vWorld;
varying vec3 vNormalW;
${ht}
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = abs(dot(normalize(vNormalW), V));
  float fres = pow(1.0 - ndv, 2.5);
  float x = vWorld.x;
  vec2 around = normalize(vWorld.yz + 1e-5);
  float t = uTime * uFlow;
  float n = snoise(vec3(x * 2.2 - t * 2.8, around * 1.4 + vec2(0.0, t * 0.15)));
  float n2 = snoise(vec3(x * 5.5 - t * 5.2, around * 3.1 - vec2(t * 0.2, 0.0)));
  float streak = smoothstep(0.1, 0.95, n * 0.65 + n2 * 0.35);
  float axial = smoothstep(X_MOUTH - 0.3, X_MOUTH + 0.9, x) * (1.0 - smoothstep(X_FLANGE + 0.1, X_FLANGE + 1.3, x));
  float throat = exp(-sq((x - CORE_X) / 1.3));
  vec3 col = mix(vec3(1.0, 0.42, 0.11), vec3(1.0, 0.86, 0.66), clamp(streak * 0.6 + throat * 0.45, 0.0, 1.0));
  float I = (0.09 + fres * 0.38 + streak * 0.32) * axial * (0.55 + throat * 1.4) * uIntensity;
  gl_FragColor = vec4(col * I, 1.0);
}
`,Mi=`
uniform float uSize;
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mv.xy += position.xy * uSize;
  gl_Position = projectionMatrix * mv;
}
`,qt=`
uniform vec3 uColor;
uniform float uIntensity;
uniform float uFalloff;
uniform float uStretch;
varying vec2 vUv;
void main() {
  vec2 p = vUv * vec2(1.0, uStretch);
  float r2 = dot(p, p);
  float g = max(exp(-r2 * uFalloff) - exp(-uFalloff), 0.0);
  gl_FragColor = vec4(uColor * g * uIntensity, 1.0);
}
`,Ai=`
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
${ht}
void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  vec2 d = vUv / max(r, 1e-4);
  float n = snoise(vec3(d * 2.3, r * 3.2 + uTime * 0.85));
  float n2 = snoise(vec3(d * 5.2 + 3.7, r * 6.5 + uTime * 1.55));
  float flame = smoothstep(-0.05, 0.95, n * 0.68 + n2 * 0.32);
  float fall = exp(-r * 3.4) * smoothstep(1.0, 0.5, r);
  vec3 col = mix(vec3(1.0, 0.3, 0.06), vec3(1.0, 0.74, 0.38), flame);
  gl_FragColor = vec4(col * flame * fall * uIntensity, 1.0);
}
`;class Ri{group=new mt;corePosition=new g(gt,0,0);plasma;sprites=[];constructor(t){const e=[],s=R-.2,i=et+1.4;for(let c=0;c<=120;c++){const l=s+(i-s)*c/120,p=tt(R,K,l),u=(ee+(Ne-ee)*p)*1.22+.02;e.push(new M(u,l))}const a=new gs(e,72).rotateZ(-Math.PI/2);this.plasma=new X({uniforms:{uTime:t.uTime,uFlow:t.uFlow,uIntensity:{value:1}},vertexShader:Si,fragmentShader:Ti,transparent:!0,depthWrite:!1,side:De,...st});const r=new Z(a,this.plasma);r.renderOrder=1,this.group.add(r);const n=new ke(1,1),h=(c,l,p,u,f,m=!0)=>{const v={uSize:{value:p},uIntensity:{value:u},...f},w=new X({uniforms:v,vertexShader:Mi,fragmentShader:c,transparent:!0,depthWrite:!1,depthTest:m,...st}),k=new Z(n,w);k.position.copy(l),k.frustumCulled=!1,k.renderOrder=5,this.group.add(k),this.sprites.push({uniforms:v,base:u})};h(qt,this.corePosition,2.4,4.5,{uColor:{value:new H(1,.8,.6)},uFalloff:{value:9},uStretch:{value:1}}),h(qt,this.corePosition,11,.35,{uColor:{value:new H(1,.55,.25)},uFalloff:{value:4},uStretch:{value:1.25}},!1),h(qt,this.corePosition,9,1.4,{uColor:{value:new H(1,.82,.68)},uFalloff:{value:6},uStretch:{value:26}},!1),h(Ai,new g(R+.55,0,0),5.2,1.6,{uTime:t.uTime})}update(t,e,s,i,a=1){const r=1+Math.sin(i*1.3)*.05+Math.sin(i*3.7)*.025,n=t*e*r;this.plasma.uniforms.uIntensity.value=n*(1+s*1.5),this.sprites.forEach((h,c)=>{const l=c===0?1+s*2.5:1+s;h.uniforms.uIntensity.value=h.base*n*l*(c===2?a:1)})}dispose(){this.group.traverse(t=>{t instanceof Z&&(t.geometry.dispose(),t.material.dispose())})}}const Ei=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ci=`
uniform sampler2D tInput;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
vec3 tap(vec2 o, inout float wsum) {
  vec3 c = min(texture2D(tInput, vUv + o * uTexel).rgb, vec3(80.0));
  float w = 1.0 / (1.0 + max(max(c.r, c.g), c.b));
  wsum += w;
  return c * w;
}
void main() {
  float wsum = 0.0;
  vec3 c = tap(vec2(-1.0, -1.0), wsum) + tap(vec2(1.0, -1.0), wsum) + tap(vec2(-1.0, 1.0), wsum) + tap(vec2(1.0, 1.0), wsum);
  c /= wsum;
  float l = max(max(c.r, c.g), c.b);
  float soft = clamp(l - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float w = max(soft, l - uThreshold) / max(l, 1e-4);
  gl_FragColor = vec4(c * w, 1.0);
}
`,Pi=`
uniform sampler2D tInput;
uniform vec2 uTexel;
varying vec2 vUv;
vec3 s(float x, float y) { return texture2D(tInput, vUv + vec2(x, y) * uTexel).rgb; }
void main() {
  vec3 a = s(-2.0, 2.0), b = s(0.0, 2.0), c = s(2.0, 2.0);
  vec3 d = s(-2.0, 0.0), e = s(0.0, 0.0), f = s(2.0, 0.0);
  vec3 g = s(-2.0, -2.0), h = s(0.0, -2.0), i = s(2.0, -2.0);
  vec3 j = s(-1.0, 1.0), k = s(1.0, 1.0), l = s(-1.0, -1.0), m = s(1.0, -1.0);
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(col, 1.0);
}
`,ki=`
uniform sampler2D tInput;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
vec3 s(float x, float y) { return texture2D(tInput, vUv + vec2(x, y) * uTexel).rgb; }
void main() {
  vec3 col = s(-1.0, 1.0) + s(0.0, 1.0) * 2.0 + s(1.0, 1.0)
           + s(-1.0, 0.0) * 2.0 + s(0.0, 0.0) * 4.0 + s(1.0, 0.0) * 2.0
           + s(-1.0, -1.0) + s(0.0, -1.0) * 2.0 + s(1.0, -1.0);
  gl_FragColor = vec4(col / 16.0 * uWeight, 1.0);
}
`,Di=`
uniform sampler2D tInput;
uniform vec2 uLight;
uniform float uAspect;
uniform float uDensity;
uniform float uDecay;
uniform float uWeight;
uniform float uMaskRadius;
varying vec2 vUv;
#define SAMPLES 36
void main() {
  vec2 uv = vUv;
  vec2 delta = (uv - uLight) * uDensity / float(SAMPLES);
  float illum = 1.0;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < SAMPLES; i++) {
    uv -= delta;
    vec2 d = (uv - uLight) * vec2(uAspect, 1.0);
    float mask = exp(-dot(d, d) / (uMaskRadius * uMaskRadius));
    acc += texture2D(tInput, uv).rgb * mask * illum;
    illum *= uDecay;
  }
  gl_FragColor = vec4(acc * uWeight, 1.0);
}
`,zi=`
uniform sampler2D tInput;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  vec3 acc = vec3(0.0);
  float wsum = 0.0;
  for (int i = -7; i <= 7; i++) {
    float w = exp(-float(i * i) / 20.0);
    acc += texture2D(tInput, vUv + uStep * float(i)).rgb * w;
    wsum += w;
  }
  gl_FragColor = vec4(acc / wsum, 1.0);
}
`,Fi=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tRays;
uniform sampler2D tStreak;
uniform vec2 uLight;
uniform float uLightVis;
uniform float uAspect;
uniform float uTime;
uniform float uExposure;
uniform float uBloom;
uniform float uRays;
uniform float uStreak;
uniform float uGhosts;
uniform float uGrain;
uniform float uAberration;
uniform float uVignette;
uniform float uFade;
uniform float uTransparentBg;
varying vec2 vUv;
#define sq(x) ((x) * (x))

const mat3 ACESInputMat = mat3(
  vec3(0.59719, 0.07600, 0.02840),
  vec3(0.35458, 0.90834, 0.13383),
  vec3(0.04823, 0.01566, 0.83777)
);
const mat3 ACESOutputMat = mat3(
  vec3(1.60475, -0.10208, -0.00327),
  vec3(-0.53108, 1.10813, -0.07276),
  vec3(-0.07367, -0.00605, 1.07602)
);
vec3 RRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}
vec3 acesFitted(vec3 c) {
  c = ACESInputMat * c;
  c = RRTAndODTFit(c);
  c = ACESOutputMat * c;
  return clamp(c, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 ghost(vec2 uv, vec2 center, float radius, vec3 tint) {
  vec2 d = (uv - center) * vec2(uAspect, 1.0);
  float r = length(d) / radius;
  float disc = smoothstep(1.0, 0.7, r);
  float rim = smoothstep(1.0, 0.9, r) - smoothstep(0.9, 0.75, r);
  return tint * (disc * 0.3 + rim * 0.7);
}

void main() {
  vec2 uv = vUv;
  vec2 dc = uv - 0.5;
  float r2 = dot(dc, dc);
  vec2 off = dc * r2 * uAberration;
  vec3 col = vec3(
    texture2D(tScene, uv - off).r,
    texture2D(tScene, uv).g,
    texture2D(tScene, uv + off).b
  );

  vec3 bloom = vec3(
    texture2D(tBloom, uv - off * 2.0).r,
    texture2D(tBloom, uv).g,
    texture2D(tBloom, uv + off * 2.0).b
  );
  col += bloom * uBloom;
  col += texture2D(tRays, uv).rgb * uRays * vec3(1.0, 0.76, 0.52);
  col += texture2D(tStreak, uv).rgb * uStreak * vec3(0.92, 0.94, 1.1);

  vec2 axis = vec2(0.5) - uLight;
  vec3 g = vec3(0.0);
  g += ghost(uv, uLight + axis * 0.42, 0.022, vec3(0.3, 0.55, 1.0));
  g += ghost(uv, uLight + axis * 0.86, 0.05, vec3(1.0, 0.58, 0.28)) * 0.6;
  g += ghost(uv, uLight + axis * 1.34, 0.016, vec3(0.55, 1.0, 0.6));
  g += ghost(uv, uLight + axis * 1.72, 0.095, vec3(0.6, 0.35, 1.0)) * 0.45;
  vec2 hd = (uv - uLight) * vec2(uAspect, 1.0);
  float hr = length(hd);
  vec3 halo = vec3(
    exp(-sq((hr - 0.220) / 0.014)),
    exp(-sq((hr - 0.229) / 0.014)),
    exp(-sq((hr - 0.238) / 0.014))
  );
  g += halo * 0.12 * smoothstep(-0.05, 0.25, hd.x);
  col += g * 0.3 * uGhosts * uLightVis;

  col *= uExposure * uFade;
  col = acesFitted(col);
  col = toSRGB(col);

  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col * vec3(0.93, 0.98, 1.07), col * vec3(1.04, 1.0, 0.95), smoothstep(0.12, 0.7, l));

  if (uTransparentBg > 0.5) {
    float sceneA = texture2D(tScene, uv).a;
    // Generous glow-only feathering at top, bottom, and left edges so volumetric bloom melts invisibly into full-screen space
    float edgeSoft =
      smoothstep(0.0, 0.22, uv.y) *
      smoothstep(1.0, 0.78, uv.y) *
      smoothstep(0.0, 0.08, uv.x);
    col *= mix(edgeSoft, 1.0, sceneA);

    float visMask = clamp(max(sceneA, max(col.r, max(col.g, col.b)) * 1.8), 0.0, 1.0);
    float n = hash12(gl_FragCoord.xy + fract(uTime * 13.7) * 431.0) + hash12(gl_FragCoord.xy * 1.31 + fract(uTime * 7.3) * 197.0) - 1.0;
    col += n * uGrain * (1.0 - l * 0.6) * visMask;

    vec3 rgb = clamp(col, 0.0, 1.0);
    float peak = max(rgb.r, max(rgb.g, rgb.b));
    float outA = clamp(max(sceneA, peak), 0.0, 1.0);
    gl_FragColor = vec4(rgb, outA);
  } else {
    float vig = smoothstep(1.25, 0.3, length(dc * vec2(1.0, 0.85)) * 1.55);
    col *= mix(1.0 - uVignette, 1.0, vig);

    float n = hash12(gl_FragCoord.xy + fract(uTime * 13.7) * 431.0) + hash12(gl_FragCoord.xy * 1.31 + fract(uTime * 7.3) * 197.0) - 1.0;
    col += n * uGrain * (1.0 - l * 0.6);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
}
`,Yt=6,pt=()=>new Lt(1,1,{type:bt,depthBuffer:!1,stencilBuffer:!1,minFilter:vt,magFilter:vt}),it=(o,t,e=Ce)=>new X({uniforms:t,vertexShader:Ei,fragmentShader:o,depthTest:!1,depthWrite:!1,blending:e});class Oi extends wt{lightUv=new M(.5,.5);lightVisibility=1;fade=1;time=0;streakScale=1;transparentBackground=!1;settings;mips=Array.from({length:Yt},pt);rtRaysA=pt();rtRaysB=pt();rtStreakA=pt();rtStreakB=pt();prefilterMat;downMat;upMat;raysMat;streakMat;compositeMat;quad=new Oe;aspect=1;size=new M(1,1);constructor(t){super(),this.settings=t,this.prefilterMat=it(Ci,{tInput:{value:null},uTexel:{value:new M},uThreshold:{value:1},uKnee:{value:.5}}),this.downMat=it(Pi,{tInput:{value:null},uTexel:{value:new M}}),this.upMat=it(ki,{tInput:{value:null},uTexel:{value:new M},uWeight:{value:1}},xs),this.raysMat=it(Di,{tInput:{value:null},uLight:{value:this.lightUv},uAspect:{value:1},uDensity:{value:.95},uDecay:{value:.958},uWeight:{value:.05},uMaskRadius:{value:.32}}),this.streakMat=it(zi,{tInput:{value:null},uStep:{value:new M}}),this.compositeMat=it(Fi,{tScene:{value:null},tBloom:{value:this.mips[0].texture},tRays:{value:this.rtRaysB.texture},tStreak:{value:this.rtStreakA.texture},uLight:{value:this.lightUv},uLightVis:{value:1},uAspect:{value:1},uTime:{value:0},uExposure:{value:1},uBloom:{value:.2},uRays:{value:1},uStreak:{value:1},uGhosts:{value:1},uGrain:{value:.04},uAberration:{value:.02},uVignette:{value:.4},uFade:{value:1},uTransparentBg:{value:0}})}setSize(t,e){this.size.set(t,e);let s=t,i=e;for(const n of this.mips)s=Math.max(1,Math.round(s/2)),i=Math.max(1,Math.round(i/2)),n.setSize(s,i);const a=Math.max(1,Math.round(t/4)),r=Math.max(1,Math.round(e/4));this.rtRaysA.setSize(a,r),this.rtRaysB.setSize(a,r),this.rtStreakA.setSize(a,Math.max(1,Math.round(e/6))),this.rtStreakB.setSize(a,Math.max(1,Math.round(e/6))),this.aspect=t/Math.max(1,e)}draw(t,e,s){this.quad.material=e,t.setRenderTarget(s),this.quad.render(t)}render(t,e,s){const i=this.settings,a=t.autoClear;t.autoClear=!1;const r=this.prefilterMat.uniforms;r.tInput.value=s.texture,r.uTexel.value.set(1/this.size.x,1/this.size.y),r.uThreshold.value=i.bloomThreshold,r.uKnee.value=Math.max(.05,i.bloomThreshold*.5),this.draw(t,this.prefilterMat,this.mips[0]);const n=this.downMat.uniforms;for(let f=1;f<Yt;f++){const m=this.mips[f-1];n.tInput.value=m.texture,n.uTexel.value.set(1/m.width,1/m.height),this.draw(t,this.downMat,this.mips[f])}const h=this.raysMat.uniforms;h.uAspect.value=this.aspect,h.tInput.value=this.mips[1].texture,h.uDensity.value=.95,h.uDecay.value=.958,h.uWeight.value=.055,h.uMaskRadius.value=.26,this.draw(t,this.raysMat,this.rtRaysA),h.tInput.value=this.rtRaysA.texture,h.uDensity.value=.22,h.uDecay.value=.99,h.uWeight.value=1/36,h.uMaskRadius.value=10,this.draw(t,this.raysMat,this.rtRaysB);const c=this.streakMat.uniforms,l=1/this.rtStreakA.width;c.tInput.value=this.mips[1].texture,c.uStep.value.set(l*1.5,0),this.draw(t,this.streakMat,this.rtStreakA),c.tInput.value=this.rtStreakA.texture,c.uStep.value.set(l*6,0),this.draw(t,this.streakMat,this.rtStreakB),c.tInput.value=this.rtStreakB.texture,c.uStep.value.set(l*20,0),this.draw(t,this.streakMat,this.rtStreakA);const p=this.upMat.uniforms;p.uWeight.value=i.bloomRadius;for(let f=Yt-1;f>0;f--){const m=this.mips[f];p.tInput.value=m.texture,p.uTexel.value.set(1/m.width,1/m.height),this.draw(t,this.upMat,this.mips[f-1])}const u=this.compositeMat.uniforms;u.tScene.value=s.texture,u.uLightVis.value=this.lightVisibility,u.uAspect.value=this.aspect,u.uTime.value=this.time,u.uExposure.value=i.exposure,u.uBloom.value=i.bloomStrength,u.uRays.value=i.rays,u.uStreak.value=i.streak*this.streakScale,u.uGhosts.value=i.ghosts,u.uGrain.value=i.grain,u.uAberration.value=i.aberration,u.uVignette.value=i.vignette,u.uFade.value=this.fade,u.uTransparentBg.value=this.transparentBackground?1:0,this.draw(t,this.compositeMat,this.renderToScreen?null:e),t.autoClear=a}dispose(){[...this.mips,this.rtRaysA,this.rtRaysB,this.rtStreakA,this.rtStreakB].forEach(t=>t.dispose()),[this.prefilterMat,this.downMat,this.upMat,this.raysMat,this.streakMat,this.compositeMat].forEach(t=>t.dispose()),this.quad.dispose()}}const Be={exposure:1,bloomStrength:.2,bloomRadius:.85,bloomThreshold:1.5,rays:.42,streak:.4,ghosts:.6,grain:.04,aberration:.012,vignette:.42,aperture:.0032,threadIntensity:1,threadWidth:1,sparkIntensity:1.6,chaos:1,flow:1,spin:1,coreIntensity:1,hueShift:0,dust:1,embers:1,autoCamera:!0},z={fadeIn:.45,revealStart:.04,mouthAt:.72,flangeAt:1.05,endAt:1.55,settle:2},Li=new M;function Ii(o){return o<z.revealStart?Ot-2:o<z.mouthAt?Dt(Ot-2,R,be((o-z.revealStart)/(z.mouthAt-z.revealStart))):o<z.flangeAt?Dt(R,et,(o-z.mouthAt)/(z.flangeAt-z.mouthAt)):o<z.endAt?Dt(et,Ie+2,be((o-z.flangeAt)/(z.endAt-z.flangeAt))):1e3}function Ni(o){const t=tt(z.mouthAt-.2,z.flangeAt,o),e=Math.exp(-Math.pow((o-z.flangeAt-.15)/.35,2))*.9;return t+e}class Ui{settings;stats;renderer;scene=new ie;camera;container;profile;orientation;alignOutputCenter;transparentBackground;shared=Ys();composer;cinematic;field;ribbons;sparks;structure;core;stars;dust;embers;nebula;palette;orbit;raycaster=new Ze;resizeObserver;raf=0;running=!1;time=0;introTime=0;last=0;dpr=1;width=1;height=1;spinAngle=0;surgeAt=-100;freeCamera=!1;zoom=1;zoomTarget=1;capture=null;cameraPose=null;pointer={ndc:new M(0,0),smooth:new M(0,0),parallax:new M(0,0),inside:!1,lastMove:-10,force:0,downAt:new M,downTime:0};perf={ema:1/60,frames:0,fpsAcc:0,fpsFrames:0,lastAdapt:0,ceiling:1/0};constructor(t,e={}){this.container=t;const s=e.quality??"medium";this.profile=Ks[s],this.orientation=e.orientation??"auto",this.alignOutputCenter=e.alignOutputCenter??!1,this.transparentBackground=e.transparentBackground??!1,this.settings={...Be,...e.settings},this.renderer=new $e({antialias:!1,alpha:this.transparentBackground,premultipliedAlpha:!0,stencil:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Qe,this.renderer.setClearColor(0,this.transparentBackground?0:1),t.appendChild(this.renderer.domElement),this.renderer.domElement.classList.add("loom-canvas"),this.width=Math.max(1,t.clientWidth),this.height=Math.max(1,t.clientHeight),this.dpr=Math.min(window.devicePixelRatio||1,this.profile.maxDpr),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.width,this.height,!1),this.camera=new Je(33,this.width/this.height,.1,400),this.palette=Qs(),this.nebula=ei(this.renderer,s==="high"?1024:512),this.scene.background=this.transparentBackground?null:this.nebula.background,this.scene.backgroundIntensity=1,this.scene.environment=this.nebula.environment,this.scene.environmentIntensity=1.1,this.field=new mi(this.renderer,{count:this.profile.threads,heroes:this.profile.heroes,samples:this.profile.samples},this.shared),this.ribbons=new vi(this.field,this.shared,this.palette),this.sparks=new yi(this.field,this.profile.sparks,this.shared,this.palette),this.structure=new _i,this.core=new Ri(this.shared),this.stars=new ii(this.profile.stars,this.shared),this.transparentBackground&&(this.stars.points.visible=!1),this.dust=new ai(this.profile.dust,this.shared),this.embers=new ni(this.profile.embers,this.shared);const i=new ts(5982878,2363914,.55),a=new jt(9403391,.9);a.position.set(-6,5,-8);const r=new jt(16747098,.55);r.position.set(-8,1,5);const n=new jt(7321343,.35);n.position.set(8,-3,4),this.scene.add(i,a,r,n,this.stars.points,this.structure.group,this.core.group,this.ribbons.mesh,this.sparks.points,this.dust.points,this.embers.points);const h=new Lt(this.width*this.dpr,this.height*this.dpr,{type:bt,format:Ft,samples:window.matchMedia?.("(pointer: coarse)").matches?0:this.dpr>=1.75?Math.min(2,this.profile.msaa):this.profile.msaa});this.composer=new js(this.renderer,h),this.composer.addPass(new Bs(this.scene,this.camera)),this.cinematic=new Oi(this.settings),this.cinematic.transparentBackground=this.transparentBackground,this.composer.addPass(this.cinematic),this.composer.setPixelRatio(this.dpr),this.composer.setSize(this.width,this.height),this.orbit=new Ts(this.camera,this.renderer.domElement),this.orbit.enabled=!1,this.orbit.enableDamping=!0,this.orbit.dampingFactor=.06,this.orbit.minDistance=4,this.orbit.maxDistance=40,this.orbit.target.set(gt,0,0),this.stats={fps:60,dpr:this.dpr,quality:s,threads:this.field.count},this.bindEvents();let c=0;this.resizeObserver=new ResizeObserver(()=>{this.capture||c||(c=requestAnimationFrame(()=>{c=0,!this.capture&&this.renderer.domElement.isConnected&&this.resize()}))}),this.resizeObserver.observe(t),this.resize(),this.updateCamera(0,0)}start(){if(this.running)return;this.running=!0,this.last=performance.now();const t=e=>{if(!this.running)return;this.raf=requestAnimationFrame(t);const s=Math.max(0,(e-this.last)/1e3);this.last=e,this.frame(Math.min(.05,s)),this.measure(s)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}surge(){this.surgeAt=this.time}replayIntro(){this.introTime=0}toggleFreeCamera(t){return this.freeCamera=t??!this.freeCamera,this.orbit.enabled=this.freeCamera,this.freeCamera&&(this.camera.up.set(0,1,0),this.orbit.target.set(gt,0,0),this.orbit.update()),this.freeCamera}get isFreeCamera(){return this.freeCamera}renderAt(t,e=t){this.time=t-1/60,this.introTime=e-1/60,this.frame(1/60)}seek(t,e=t){this.time=t,this.introTime=e}dispose(){this.stop(),this.unbindEvents(),this.resizeObserver.disconnect(),this.orbit.dispose(),this.field.dispose(),this.ribbons.dispose(),this.sparks.dispose(),this.structure.dispose(),this.core.dispose(),this.cinematic.dispose(),this.composer.dispose(),this.nebula.dispose(),this.palette.dispose();for(const t of[this.stars.points,this.dust.points,this.embers.points])t.geometry.dispose(),t.material.dispose();this.renderer.dispose(),this.renderer.domElement.remove()}frame(t){const e=this.settings;this.time+=t,this.introTime+=t;const s=this.time,i=this.introTime,a=s-this.surgeAt,r=Ot+a*9.5,n=Math.exp(-Math.pow((r-R-1.5)/2.4,2))*(a<5?1:0)+Math.exp(-Math.pow((i-z.flangeAt-.1)/.45,2))*.6,h=Ni(i),c=this.shared;c.uTime.value=s,c.uFlow.value=e.flow,c.uReveal.value=Ii(i),c.uSurge.value=Math.min(a,100),c.uIgnite.value=h,c.uHueShift.value=e.hueShift,c.uAperture.value=e.aperture;const l=this.pointer,p=s-l.lastMove,u=l.inside&&!this.freeCamera?p<1.4?1:.45:0;l.force+=(u-l.force)*Ct(u>l.force?6:2.2,t),l.smooth.lerp(l.ndc,Ct(10,t)),l.parallax.lerp(l.inside?l.ndc:Li,Ct(1.6,t)),this.updateCamera(s,t),this.raycaster.setFromCamera(l.smooth,this.camera);const f=this.field.uniforms;f.uRayOrigin.value.copy(this.raycaster.ray.origin),f.uRayDir.value.copy(this.raycaster.ray.direction),f.uPointer.value=l.force,f.uChaos.value=e.chaos,this.spinAngle+=t*.16*e.spin*e.flow,f.uSpin.value=this.spinAngle,this.field.compute(this.renderer),this.ribbons.uniforms.uIntensity.value=e.threadIntensity,this.ribbons.uniforms.uWidth.value=e.threadWidth,this.sparks.uniforms.uIntensity.value=e.sparkIntensity,this.dust.uniforms.uIntensity.value=e.dust,this.embers.uniforms.uIntensity.value=e.embers*(1+n*1.5),this.embers.uniforms.uBurst.value=n,this.structure.update(s,t,Math.max(.03,h)*(1+n*.6),e.spin);const m=this.orientation==="auto"&&this.width/this.height<.8;this.core.update(h,e.coreIntensity,n,s,m?.25:1),this.updateLightScreenPosition(),this.cinematic.time=s,this.cinematic.streakScale=m?.2:1,this.cinematic.fade=tt(0,z.fadeIn,i)*.85+.15*Math.min(1,i*4),this.composer.render(t)}updateCamera(t,e){this.cameraPose?(this.camera.up.set(0,1,0),this.camera.position.copy(this.cameraPose.position),this.camera.lookAt(this.cameraPose.target)):this.freeCamera?this.orbit.update():this.rigCamera(t,e),this.shared.uFocus.value=this.camera.position.distanceTo(this.core.corePosition)}rigCamera(t,e){const s=this.introTime,i=this.width/this.height,a=this.orientation==="auto"&&i<.8;this.camera.up.set(a?1:0,a?0:1,0);const r=a?1.3:xt(1.65/i,1,1.7);this.zoom+=(this.zoomTarget-this.zoom)*Ct(4,e||.016);const n=qs(s/z.settle),h=17*r*Dt(1.3,1,n)*this.zoom*(1+Math.sin(t*.031)*.015),c=this.settings.autoCamera?1:0,l=this.pointer.parallax,p=this.alignOutputCenter?12:11,u=Jt.degToRad(p+Math.sin(t*.05)*2.5*c+l.x*5),f=this.alignOutputCenter?0:Jt.degToRad(5+Math.sin(t*.037+1.2)*1*c+l.y*2.5+(1-n)*2.2),m=this.alignOutputCenter?-.45:a?.1:.15-(r-1)*.6,v=this.alignOutputCenter||a?0:-.12;this.camera.position.set(m+Math.sin(u)*Math.cos(f)*h,v+Math.sin(f)*h,Math.cos(u)*Math.cos(f)*h),this.camera.lookAt(m+l.x*.2,v+(this.alignOutputCenter?0:l.y*.1),0)}updateLightScreenPosition(){const t=this.core.corePosition.clone().project(this.camera);this.cinematic.lightUv.set(t.x*.5+.5,t.y*.5+.5);const e=t.z<1?1:0,s=tt(-.1,.12,this.cinematic.lightUv.x)*tt(1.1,.88,this.cinematic.lightUv.x)*tt(-.1,.12,this.cinematic.lightUv.y)*tt(1.1,.88,this.cinematic.lightUv.y);this.cinematic.lightVisibility=e*s*Math.min(1.5,this.shared.uIgnite.value)}measure(t){const e=this.perf;if(e.fpsAcc+=t,e.fpsFrames++,e.fpsAcc>.5&&(this.stats.fps=Math.round(e.fpsFrames/e.fpsAcc),e.fpsAcc=0,e.fpsFrames=0),document.visibilityState!=="visible"||t>.1||t<=0){e.frames=0;return}if(e.ema+=(t-e.ema)*.05,e.frames++,this.introTime<3||e.frames<90||this.time-e.lastAdapt<3)return;const s=Math.min(window.devicePixelRatio||1,this.profile.maxDpr,e.ceiling);if(e.ema>1/45&&this.dpr>.75)e.ceiling=this.dpr-.25,this.dpr=Math.max(.75,this.dpr-.25);else if(e.ema<1/58&&this.dpr<s&&this.time-e.lastAdapt>8)this.dpr=Math.min(s,this.dpr+.25);else return;e.lastAdapt=this.time,e.frames=0,this.applyPixelRatio()}resize(){this.width=Math.max(1,this.container.clientWidth),this.height=Math.max(1,this.container.clientHeight),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.applyPixelRatio()}applyPixelRatio(){this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.width,this.height,!1),this.composer.setPixelRatio(this.dpr),this.composer.setSize(this.width,this.height),this.shared.uPixelRatio.value=this.dpr,this.shared.uResolution.value.set(this.width*this.dpr,this.height*this.dpr),this.stats.dpr=this.dpr}onPointerMove=t=>{const e=this.renderer.domElement.getBoundingClientRect();this.pointer.ndc.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.pointer.inside=!0,this.pointer.lastMove=this.time};onPointerLeave=()=>{this.pointer.inside=!1};onPointerDown=t=>{this.pointer.downAt.set(t.clientX,t.clientY),this.pointer.downTime=performance.now()};onPointerUp=t=>{Math.hypot(t.clientX-this.pointer.downAt.x,t.clientY-this.pointer.downAt.y)<6&&performance.now()-this.pointer.downTime<400&&this.surge()};onWheel=t=>{this.freeCamera||(t.preventDefault(),this.zoomTarget=xt(this.zoomTarget*Math.exp(t.deltaY*.0012),.55,1.6))};bindEvents(){const t=this.renderer.domElement;t.addEventListener("pointermove",this.onPointerMove),t.addEventListener("pointerleave",this.onPointerLeave),t.addEventListener("pointerdown",this.onPointerDown),t.addEventListener("pointerup",this.onPointerUp),t.addEventListener("wheel",this.onWheel,{passive:!1})}unbindEvents(){const t=this.renderer.domElement;t.removeEventListener("pointermove",this.onPointerMove),t.removeEventListener("pointerleave",this.onPointerLeave),t.removeEventListener("pointerdown",this.onPointerDown),t.removeEventListener("pointerup",this.onPointerUp),t.removeEventListener("wheel",this.onWheel)}}function ji(){const o=document.createElement("canvas").getContext("webgl2"),t=o?.getExtension("WEBGL_debug_renderer_info"),e=o&&t?String(o.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return o?.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|software/i.test(e)}function Bi(o){if(o)return"low";const t=navigator.hardwareConcurrency||4;return window.matchMedia("(pointer: coarse)").matches?"low":t>=8?"medium":"low"}const Zt="pointer-events-auto flex cursor-pointer items-center gap-[7px] whitespace-nowrap rounded-lg border-0 bg-[rgba(8,8,16,0.6)] py-1 pl-1 pr-2.5 text-xs text-[rgba(244,239,230,0.82)] backdrop-blur-md outline-none transition-colors hover:text-[#f4efe6] focus-visible:ring-2 focus-visible:ring-[#ffb46b]",$t="rounded-md border border-[rgba(244,239,230,0.2)] bg-[rgba(10,10,18,0.45)] px-[7px] py-[3px] font-[inherit] text-[10.5px] font-semibold uppercase leading-normal tracking-[0.06em] text-[#f4efe6]";function Gi({quality:o="auto",settings:t,intro:e=!0,zoomOnScroll:s=!1,orientation:i="auto",alignOutputCenter:a=!1,transparentBackground:r=!1,title:n,showControls:h=!1,children:c,className:l="",style:p}){const u=U.useRef(null),f=U.useRef(null),m=U.useRef(t),[v,w]=U.useState(!1),[k,O]=U.useState(!1);U.useEffect(()=>{const _=u.current;if(!_)return;const A=ji();let y;try{y=new Ui(_,{quality:o==="auto"?Bi(A):o,settings:m.current,orientation:i,alignOutputCenter:a,transparentBackground:r})}catch{O(!0);return}O(!1),w(!1),(!e||A)&&y.seek(0,z.settle),f.current=y;let L=!1;const Y=()=>{L&&document.visibilityState==="visible"?y.start():y.stop()},ct=new IntersectionObserver(([ut])=>{L=ut.isIntersecting,Y()});return ct.observe(_),document.addEventListener("visibilitychange",Y),()=>{document.removeEventListener("visibilitychange",Y),ct.disconnect(),f.current=null,y.dispose(),y.renderer.forceContextLoss()}},[o,e,i,a,r]),U.useEffect(()=>{m.current=t,f.current&&Object.assign(f.current.settings,Be,t)},[t]),U.useEffect(()=>{const _=u.current;if(!_||s)return;const A=y=>y.stopPropagation();return _.addEventListener("wheel",A,{capture:!0,passive:!0}),()=>_.removeEventListener("wheel",A,{capture:!0})},[s]);const x=()=>f.current?.surge(),P=()=>f.current?.replayIntro(),W=()=>w(f.current?.toggleFreeCamera()??!1),E=_=>{if(_.metaKey||_.ctrlKey||_.altKey)return;const A=_.target;if(A.closest("input, textarea, select, [contenteditable]"))return;const y=_.key.toLowerCase();y===" "&&!A.closest("button, a")?(_.preventDefault(),x()):y==="o"?W():y==="r"&&P()};return d.jsxs("div",{"data-slot":"temporal-loom",role:"region","aria-label":"Temporal Loom, an interactive 3D scene",tabIndex:0,onKeyDown:E,className:`relative isolate overflow-hidden ${r?"bg-transparent":"bg-[#030308]"} text-[#f4efe6] outline-none ${l}`,style:p,children:[d.jsx("div",{ref:u,"data-slot":"temporal-loom-stage",className:`absolute inset-0 [&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full ${s||v?"[&>canvas]:!touch-none":"[&>canvas]:!touch-pan-y"} ${v?"[&>canvas]:cursor-grab":"[&>canvas]:cursor-crosshair"}`}),k&&d.jsx("div",{"aria-hidden":"true",className:"absolute inset-0",style:{background:r?"radial-gradient(60% 22% at 46% 50%, #fff3df 0%, #ff9a4d 18%, rgba(164,61,255,0.35) 48%, transparent 75%)":"radial-gradient(60% 22% at 46% 50%, #fff3df 0%, #ff9a4d 18%, rgba(164,61,255,0.35) 48%, transparent 75%), #030308"}}),(n||h&&!k)&&d.jsxs("div",{className:"pointer-events-none absolute inset-0 flex flex-col justify-between p-[clamp(16px,3.2vw,40px)]",children:[n?d.jsxs("div",{"data-slot":"temporal-loom-title",className:"flex items-center gap-3.5",children:[d.jsx("span",{"aria-hidden":"true",className:"grid size-[22px] flex-none place-items-center rounded-full border-[1.5px] border-[rgba(244,239,230,0.58)]",children:d.jsx("span",{className:"size-2 rounded-full bg-[#ffb46b] shadow-[0_0_14px_3px_rgba(255,170,90,0.7)]"})}),d.jsx("h2",{className:"m-0 text-[clamp(22px,2.2vw,30px)] font-normal leading-[1.1] tracking-[0.01em] text-[#f4efe6]",style:{fontFamily:"'DM Serif Display', Georgia, serif",textShadow:"0 1px 14px rgba(3,3,8,0.75), 0 0 3px rgba(3,3,8,0.6)"},children:n})]}):d.jsx("span",{}),h&&!k&&d.jsxs("div",{"data-slot":"temporal-loom-controls",className:"flex flex-wrap gap-2",children:[d.jsxs("button",{type:"button",id:"temporal-loom-surge","data-slot":"temporal-loom-surge",onClick:x,className:Zt,children:[d.jsx("kbd",{className:$t,children:"Click"})," send a surge"]}),d.jsxs("button",{type:"button","data-slot":"temporal-loom-orbit","aria-pressed":v,onClick:W,className:Zt,children:[d.jsx("kbd",{className:$t,children:"O"})," ",v?"exit orbit":"orbit"]}),d.jsxs("button",{type:"button","data-slot":"temporal-loom-replay",onClick:P,className:Zt,children:[d.jsx("kbd",{className:$t,children:"R"})," replay"]})]})]}),c&&d.jsx("div",{className:"pointer-events-none absolute inset-0",children:c})]})}typeof window<"u"&&(se.registerPlugin(dt),dt.config({ignoreMobileResize:!0}));function Hi(o,t){const e=t?.dependencies??[],s=t?.scope,i=U.useRef(null),a=U.useRef(void 0);U.useLayoutEffect(()=>{const r=s&&typeof s=="object"&&"current"in s?s.current:s;return i.current=se.context(()=>{},r??void 0),()=>{a.current?.(),a.current=void 0,i.current?.revert(),i.current=null}},[]),U.useLayoutEffect(()=>{if(!i.current)return;a.current?.();const r=i.current.add(o);a.current=typeof r=="function"?r:void 0},e)}const Re={January:1,February:2,March:3,April:4,May:5,June:6,July:7,August:8,September:9,October:10,November:11,December:12},Xi=[{id:"2023-june",year:"2023",month:"June",content:"Robotics D'Astha (SMAN 28): Led robotics club & engineered Line Follower Robot"},{id:"2023-october",year:"2023",month:"October",content:"D'Astha Research Team (SMAN 28): Applied analytics & scientific research"},{id:"2024-august",year:"2024",month:"August",content:"IPB University: Entered Computer Science, AI Systems & Engineering"},{id:"2026-march",year:"2026",month:"March",content:"Zae Labs: Engineering practical AI workflows, prompt systems & web builds"}],Wi=[{id:"2023-may",year:"2023",month:"May",content:"Student Integrity Movement: School campaigns and transparent governance"},{id:"2024-september",year:"2024",month:"September",content:"IT TODAY (IPB University): Staging and division coordination for national tech contest"},{id:"2025-november",year:"2025",month:"November",content:"LPK Tepi Sawah (IPB CS Volunteer): Teaching computing foundations to community youth"}];function $i({title:o="Growth Storyline",periodLabel:t="2023 — 2026",textColor:e="#ffffff",mutedTextColor:s="rgba(255, 255, 255, 0.65)",activeColor:i="#e8702a",backgroundColor:a="#000000",topItems:r=Xi,bottomItems:n=Wi}){const h=U.useRef(null),c=U.useRef(null),l=U.useMemo(()=>[...r,...n].sort((p,u)=>{const f=Number(p.year)-Number(u.year);if(f!==0)return f;const m=Re[p.month]||0,v=Re[u.month]||0;return m-v}),[r,n]);return Hi(()=>{const p=h.current,u=c.current;if(!p||!u)return;const f=Array.from(p.querySelectorAll("[data-timeline-step]")),m=Math.max(1,f.length),v=p.querySelector(".timeline-beam-track"),w=p.querySelector(".timeline-progress-fill"),k=p.querySelector(".timeline-progress-tip"),O=C=>{for(let j=0;j<f.length;j++){const St=(j+.35)/(m+.35),Tt=C>=St;f[j].classList.toggle("is-lit",Tt)}if(v&&w&&k){const j=Math.max(1,v.offsetWidth),Tt=window.innerWidth<640?145:318,ce=Tt+Math.min(1,Math.max(0,C))*(j-Tt+40),Xe=Math.min(1,Math.max(0,ce/j));w.style.transform=`scaleX(${Xe.toFixed(4)})`,k.style.transform=`translate3d(${ce.toFixed(1)}px, -50%, 0)`}};O(0);const x=()=>{const C=window.innerWidth<600?60:140;return Math.max(u.scrollWidth-window.innerWidth+C,800)},P=window.matchMedia?.("(pointer: coarse)").matches||window.innerWidth<=768;se.timeline({scrollTrigger:{trigger:p,start:"top top",end:()=>`+=${x()}`,pin:!0,scrub:P?.2:.5,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:C=>O(C.progress),onRefresh:C=>O(C.progress)}}).to(u,{x:()=>-x(),ease:"none",force3D:!0},0);let E=null,_=!1,A=u.scrollWidth,y=window.innerWidth;const L=()=>{if(window.__zaeNavScrolling){_=!0;return}const C=u.scrollWidth,j=window.innerWidth;Math.abs(C-A)<2&&j===y||(A=C,y=j,E!==null&&window.clearTimeout(E),E=window.setTimeout(()=>{E=null,_=!1,dt.refresh()},150))},Y=()=>{if(window.__zaeNavScrolling){_=!0;return}A=u.scrollWidth,y=window.innerWidth,dt.refresh()},ct=()=>{_&&(_=!1,dt.refresh())};window.addEventListener("resize",L,{passive:!0}),window.addEventListener("zae-nav-scroll-end",ct);const ut=typeof ResizeObserver<"u"?new ResizeObserver(L):null;ut&&ut.observe(u),document.fonts?.ready&&document.fonts.ready.then(Y).catch(()=>{});const Ge=setTimeout(Y,200),He=setTimeout(Y,800);let Nt=0,Ut=0,_t=!1;const le=C=>{C.touches[0]&&(Nt=C.touches[0].clientX,Ut=C.touches[0].clientY,_t=!1)},he=C=>{if(!C.touches[0])return;const j=Nt-C.touches[0].clientX,St=Ut-C.touches[0].clientY;!_t&&Math.abs(j)>Math.abs(St)+6&&Math.abs(j)>10&&(_t=!0),_t&&(window.scrollBy({top:j*.9,behavior:"instant"}),Nt=C.touches[0].clientX,Ut=C.touches[0].clientY,C.cancelable&&C.preventDefault())};return u.addEventListener("touchstart",le,{passive:!0}),u.addEventListener("touchmove",he,{passive:!1}),()=>{window.removeEventListener("resize",L),window.removeEventListener("zae-nav-scroll-end",ct),ut?.disconnect(),E!==null&&window.clearTimeout(E),clearTimeout(Ge),clearTimeout(He),u.removeEventListener("touchstart",le),u.removeEventListener("touchmove",he)}},{dependencies:[],scope:h}),d.jsxs("section",{ref:h,id:"experience",className:"w-full h-[100svh] relative z-20 overflow-hidden flex flex-col justify-center",style:{backgroundColor:a||"#000000",color:e},children:[d.jsx("style",{children:`
        .timeline-step-dot {
          transition: transform 0.35s ease, box-shadow 0.35s ease, background-color 0.35s ease;
        }
        .timeline-step-card {
          transition: border-color 0.35s ease, box-shadow 0.35s ease, opacity 0.35s ease;
          opacity: 0.82;
        }
        [data-timeline-step].is-lit .timeline-step-dot {
          transform: translate(-50%, -50%) scale(1.28);
          box-shadow: 0 0 18px #ff9b52, 0 0 6px #ffffff;
        }
        [data-timeline-step].is-lit .timeline-step-card {
          opacity: 1;
          border-color: rgba(232, 112, 42, 0.42);
          box-shadow: 0 16px 38px rgba(0, 0, 0, 0.55), 0 0 24px rgba(232, 112, 42, 0.14);
        }
      `}),d.jsxs("div",{className:"pointer-events-none absolute top-[68px] sm:top-[90px] left-[clamp(20px,5vw,56px)] z-30 flex flex-col gap-1",children:[d.jsx("span",{className:"text-[10.5px] font-semibold uppercase tracking-[0.28em]",style:{color:i},children:"Experience Storyline"}),d.jsxs("div",{className:"flex flex-wrap items-baseline gap-x-3 gap-y-1",children:[d.jsx("h3",{className:"text-xl sm:text-2xl font-medium tracking-[-0.04em] text-white m-0",children:o}),d.jsxs("span",{className:"text-xs font-mono text-zinc-400",children:[t," · Scroll down to follow"]})]})]}),d.jsxs("div",{ref:c,className:"flex items-center h-[580px] max-[600px]:h-[430px] pl-0 pr-[12vw] w-max shrink-0",style:{willChange:"transform",transform:"translateZ(0)"},children:[d.jsx("div",{className:"relative z-10 w-[88vw] sm:w-[76vw] md:w-[64vw] lg:w-[780px] h-[580px] max-[600px]:h-[430px] shrink-0 mr-[-72px] sm:mr-[-124px]",style:{WebkitMaskImage:"linear-gradient(to right, transparent 0%, #000 6%, #000 84%, transparent 100%)",maskImage:"linear-gradient(to right, transparent 0%, #000 6%, #000 84%, transparent 100%)"},children:d.jsx(Gi,{className:"w-full h-full",orientation:"horizontal",alignOutputCenter:!0,transparentBackground:!0,intro:!0})}),d.jsxs("div",{className:"relative z-0 h-[580px] max-[600px]:h-[430px] flex items-center shrink-0",children:[d.jsxs("div",{className:"timeline-beam-track pointer-events-none absolute -left-[58px] sm:-left-[182px] right-0 top-1/2 -translate-y-1/2 h-[120px] z-0",style:{WebkitMaskImage:"linear-gradient(to right, transparent 0px, rgba(0,0,0,0.5) 45px, #000 120px, #000 100%)",maskImage:"linear-gradient(to right, transparent 0px, rgba(0,0,0,0.5) 45px, #000 120px, #000 100%)"},children:[d.jsx("div",{className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-[44px] max-[600px]:h-[32px]",style:{background:"linear-gradient(180deg, transparent 0%, rgba(255,156,78,0.12) 28%, rgba(232,112,42,0.30) 50%, rgba(164,61,255,0.14) 72%, transparent 100%)"}}),d.jsx("div",{className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-[14px] max-[600px]:h-[10px]",style:{background:"linear-gradient(180deg, transparent 0%, rgba(255,176,104,0.44) 38%, rgba(232,112,42,0.52) 50%, rgba(186,104,255,0.28) 64%, transparent 100%)"}}),d.jsx("div",{className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px]",style:{background:"linear-gradient(90deg, rgba(255,228,196,0.46) 0%, rgba(255,192,132,0.28) 70%, rgba(212,170,255,0.22) 100%)"}}),d.jsxs("div",{className:"timeline-progress-fill absolute inset-0",style:{transformOrigin:"0 50%",transform:"scaleX(0.08)",willChange:"transform"},children:[d.jsx("div",{className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-[48px] max-[600px]:h-[36px]",style:{background:"linear-gradient(180deg, transparent 0%, rgba(255,168,92,0.22) 26%, rgba(255,142,64,0.46) 50%, rgba(232,112,42,0.22) 74%, transparent 100%)"}}),d.jsx("div",{className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-[16px] max-[600px]:h-[12px]",style:{background:"linear-gradient(180deg, transparent 0%, rgba(255,172,96,0.62) 30%, #ff8a3d 50%, rgba(255,152,72,0.62) 70%, transparent 100%)"}}),d.jsx("div",{className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-[6px] max-[600px]:h-[4.5px]",style:{background:"linear-gradient(180deg, rgba(255,216,176,0.65) 0%, #fff4e4 50%, rgba(255,192,128,0.65) 100%)"}}),d.jsx("div",{className:"absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2.5px]",style:{background:"linear-gradient(90deg, #fff5ea 0%, #ffffff 100%)"}})]}),d.jsx("div",{className:"timeline-progress-tip pointer-events-none absolute top-1/2 left-0 w-[120px] h-[36px] -ml-[48px]",style:{transform:"translate3d(120px, -50%, 0)",willChange:"transform",background:"radial-gradient(65% 48% at 38% 50%, rgba(255,244,228,0.92) 0%, rgba(255,168,92,0.52) 38%, rgba(232,112,42,0.18) 68%, transparent 100%)"}})]}),d.jsxs("div",{className:"flex items-center gap-[4vw] max-[600px]:gap-[5vw] relative z-10",children:[l.map((p,u)=>{const f=u%2===1,[m,v]=p.content.includes(":")?p.content.split(":",2):[p.content,""];return d.jsxs("div",{"data-timeline-step":u,className:"relative w-[270px] max-[600px]:w-[220px] h-[420px] max-[600px]:h-[360px] shrink-0 flex items-center justify-center",children:[d.jsx("div",{className:"timeline-step-dot absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 max-[600px]:w-3.5 max-[600px]:h-3.5 rounded-full z-20 ring-[3px] ring-[#07060d]/85",style:{background:"radial-gradient(circle, #fff8ee 0%, #ff9b52 55%, #e8702a 100%)",boxShadow:"0 0 14px rgba(255, 148, 72, 0.85)"}}),d.jsx("div",{className:"absolute left-1/2 -translate-x-1/2 w-[2px] z-10",style:{backgroundColor:i,boxShadow:"0 0 8px rgba(232, 112, 42, 0.75)",height:"42px",...f?{bottom:"50%"}:{top:"50%"}}}),d.jsx("div",{className:"absolute left-1/2 -translate-x-1/2 w-full z-15",style:{...f?{bottom:"calc(50% + 42px)"}:{top:"calc(50% + 42px)"}},children:d.jsxs("div",{className:"timeline-step-card p-4 max-[600px]:p-3 rounded-2xl bg-zinc-950/95 border border-white/12 shadow-xl backdrop-blur-md max-md:backdrop-blur-none hover:border-orange-500/40",children:[d.jsx("div",{className:"flex items-center gap-2 mb-1.5",children:d.jsxs("span",{className:"text-[11px] max-[600px]:text-[10px] font-bold px-2 py-0.5 rounded-full",style:{backgroundColor:"rgba(232, 112, 42, 0.16)",color:i},children:[p.year," ",p.month]})}),d.jsx("h4",{className:"text-[13px] max-[600px]:text-[12px] font-bold leading-snug text-white",children:m}),v&&d.jsx("p",{className:"text-[11.5px] max-[600px]:text-[10.5px] leading-relaxed mt-1",style:{color:s},children:v.trim()})]})})]},p.id)}),d.jsx("div",{"data-timeline-step":l.length,className:"relative z-20 w-[270px] max-[600px]:w-[220px] shrink-0 ml-[2vw] flex items-center justify-center",children:d.jsxs("div",{className:"timeline-step-card p-5 max-[600px]:p-4 rounded-2xl bg-gradient-to-br from-[#1f120b] via-[#0c0a12] to-[#050509] border border-orange-500/45 shadow-2xl text-center w-full",children:[d.jsx("span",{className:"text-[10px] font-bold uppercase tracking-wider text-orange-400",children:"Next Chapter"}),d.jsx("h4",{className:"text-sm font-bold text-white mt-1",children:"Active & Expanding"}),d.jsx("p",{className:"text-[11px] text-zinc-400 mt-1.5 leading-relaxed",children:"Scaling practical AI workflows, prompt systems & full-stack web builds."})]})})]})]})]})]})}export{$i as default};
