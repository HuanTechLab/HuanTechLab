import * as THREE from './three.js'

// The terrain is a procedural illustration of the frame map, sampled at 60 Hz.
export function terrain(canvas) {
  const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true})
  const camera = new THREE.PerspectiveCamera(45,1,.1,80)
  const scene = new THREE.Scene()
  const uniforms = {phase:{value:0}}
  const material = new THREE.ShaderMaterial({
    uniforms, side:THREE.DoubleSide,
    vertexShader: `
      uniform float phase;
      varying vec3 world;
      void main(){
        float x=position.x, z=position.y;
        float t=phase*6.2831853;
        float y=0.56*sin(.71*x+.64*z+.64*sin(t))
              + 0.37*sin(1.32*z-.53*x+t)
              + 0.17*cos(1.8*x+1.24*z-t)
              + 0.09*sin(x*2.6-z*1.8+t)
              + 0.035*sin(x*4.1+z*2.3-t);
        world=vec3(x,y,z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
      }`,
    fragmentShader: `
      varying vec3 world;
      void main(){
        vec2 grid=world.xz*vec2(13.,7.);
        vec2 uv=fract(grid)-.5;
        vec2 fw=max(fwidth(grid),vec2(.001));
        float line=1.-smoothstep(.015,.035+fw.y,abs(uv.y));
        float dotLight=1.-smoothstep(.08,.14+min(.18,fw.x),length(uv));
        float h=smoothstep(-1.15,1.18,world.y);
        float farAway=smoothstep(0.,17.,-world.z);
        vec3 base=mix(vec3(.001,.008,.063),vec3(.008,.14,.69),h*h);
        base=mix(base,vec3(.048,.32,.92),farAway);
        float energy=(.04+.52*h*h)*line+dotLight*(.16+.79*h);
        vec3 light=mix(vec3(.01,.39,1.),vec3(.53,1.,1.),h*h);
        gl_FragColor=vec4(base+light*energy,1.);
        #include <colorspace_fragment>
      }`
  })
  const field = new THREE.Mesh(new THREE.PlaneGeometry(48,28,360,224),material)
  field.position.z = -6
  field.frustumCulled = false
  scene.add(field)
  let w=0,h=0
  return phase => {
    if(w!==canvas.clientWidth || h!==canvas.clientHeight){
      w=canvas.clientWidth; h=canvas.clientHeight
      renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
      renderer.setSize(w,h,false)
      camera.aspect=w/h
      camera.position.set(0,1.86,7)
      camera.lookAt(0,w<721?1.91:1.48,0)
      camera.updateProjectionMatrix()
    }
    uniforms.phase.value=phase
    renderer.render(scene,camera)
  }
}
