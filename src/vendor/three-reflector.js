// three/examples Reflector: mặt phẳng phản chiếu.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Reflector = class e extends Mesh {
  constructor(t, n = {}) {
    (super(t), (this.isReflector = !0), (this.type = `Reflector`), (this.camera = new PerspectiveCamera()));
    let r = this,
      i = n.color === void 0 ? new Color(8355711) : new Color(n.color),
      a = n.textureWidth || 512,
      o = n.textureHeight || 512,
      s = n.clipBias || 0,
      c = n.shader || e.ReflectorShader,
      l = n.multisample === void 0 ? 4 : n.multisample,
      u = new Plane(),
      d = new Vector3(),
      f = new Vector3(),
      p = new Vector3(),
      m = new Matrix4(),
      h = new Vector3(0, 0, -1),
      g = new Vector4(),
      _ = new Vector3(),
      v = new Vector3(),
      y = new Vector4(),
      b = new Matrix4(),
      x = this.camera,
      S = new WebGLRenderTarget(a, o, { samples: l, type: HalfFloatType }),
      w = new ShaderMaterial({
        name: c.name === void 0 ? `unspecified` : c.name,
        uniforms: UniformsUtils.clone(c.uniforms),
        fragmentShader: c.fragmentShader,
        vertexShader: c.vertexShader,
      });
    ((w.uniforms.tDiffuse.value = S.texture),
      (w.uniforms.color.value = i),
      (w.uniforms.textureMatrix.value = b),
      (this.material = w),
      (this.onBeforeRender = function (e, t, n) {
        if (
          (f.setFromMatrixPosition(r.matrixWorld),
          p.setFromMatrixPosition(n.matrixWorld),
          m.extractRotation(r.matrixWorld),
          d.set(0, 0, 1),
          d.applyMatrix4(m),
          _.subVectors(f, p),
          _.dot(d) > 0)
        )
          return;
        (_.reflect(d).negate(),
          _.add(f),
          m.extractRotation(n.matrixWorld),
          h.set(0, 0, -1),
          h.applyMatrix4(m),
          h.add(p),
          v.subVectors(f, h),
          v.reflect(d).negate(),
          v.add(f),
          x.position.copy(_),
          x.up.set(0, 1, 0),
          x.up.applyMatrix4(m),
          x.up.reflect(d),
          x.lookAt(v),
          (x.far = n.far),
          x.updateMatrixWorld(),
          x.projectionMatrix.copy(n.projectionMatrix),
          b.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
          b.multiply(x.projectionMatrix),
          b.multiply(x.matrixWorldInverse),
          b.multiply(r.matrixWorld),
          u.setFromNormalAndCoplanarPoint(d, f),
          u.applyMatrix4(x.matrixWorldInverse),
          g.set(u.normal.x, u.normal.y, u.normal.z, u.constant));
        let i = x.projectionMatrix;
        ((y.x = (Math.sign(g.x) + i.elements[8]) / i.elements[0]),
          (y.y = (Math.sign(g.y) + i.elements[9]) / i.elements[5]),
          (y.z = -1),
          (y.w = (1 + i.elements[10]) / i.elements[14]),
          g.multiplyScalar(2 / g.dot(y)),
          (i.elements[2] = g.x),
          (i.elements[6] = g.y),
          (i.elements[10] = g.z + 1 - s),
          (i.elements[14] = g.w),
          (r.visible = !1));
        let a = e.getRenderTarget(),
          o = e.xr.enabled,
          c = e.shadowMap.autoUpdate;
        ((e.xr.enabled = !1),
          (e.shadowMap.autoUpdate = !1),
          e.setRenderTarget(S),
          e.state.buffers.depth.setMask(!0),
          e.autoClear === !1 && e.clear(),
          e.render(t, x),
          (e.xr.enabled = o),
          (e.shadowMap.autoUpdate = c),
          e.setRenderTarget(a));
        let l = n.viewport;
        (l !== void 0 && e.state.viewport(l), (r.visible = !0));
      }),
      (this.getRenderTarget = function () {
        return S;
      }),
      (this.dispose = function () {
        (S.dispose(), r.material.dispose());
      }));
  }
};
Reflector.ReflectorShader = {
  name: `ReflectorShader`,
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
  vertexShader: `
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,
  fragmentShader: `
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`,
};
