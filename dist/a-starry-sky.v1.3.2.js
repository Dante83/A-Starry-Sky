/**
 * @author mrdoob / http://mrdoob.com/
 */

THREE.BufferGeometryUtils = {

	computeTangents: function ( geometry ) {

		var index = geometry.index;
		var attributes = geometry.attributes;

		// based on http://www.terathon.com/code/tangent.html
		// (per vertex tangents)

		if ( index === null ||
			 attributes.position === undefined ||
			 attributes.normal === undefined ||
			 attributes.uv === undefined ) {

			console.error( 'THREE.BufferGeometryUtils: .computeTangents() failed. Missing required attributes (index, position, normal or uv)' );
			return;

		}

		var indices = index.array;
		var positions = attributes.position.array;
		var normals = attributes.normal.array;
		var uvs = attributes.uv.array;

		var nVertices = positions.length / 3;

		if ( attributes.tangent === undefined ) {

			geometry.setAttribute( 'tangent', new THREE.BufferAttribute( new Float32Array( 4 * nVertices ), 4 ) );

		}

		var tangents = attributes.tangent.array;

		var tan1 = [], tan2 = [];

		for ( var i = 0; i < nVertices; i ++ ) {

			tan1[ i ] = new THREE.Vector3();
			tan2[ i ] = new THREE.Vector3();

		}

		var vA = new THREE.Vector3(),
			vB = new THREE.Vector3(),
			vC = new THREE.Vector3(),

			uvA = new THREE.Vector2(),
			uvB = new THREE.Vector2(),
			uvC = new THREE.Vector2(),

			sdir = new THREE.Vector3(),
			tdir = new THREE.Vector3();

		function handleTriangle( a, b, c ) {

			vA.fromArray( positions, a * 3 );
			vB.fromArray( positions, b * 3 );
			vC.fromArray( positions, c * 3 );

			uvA.fromArray( uvs, a * 2 );
			uvB.fromArray( uvs, b * 2 );
			uvC.fromArray( uvs, c * 2 );

			vB.sub( vA );
			vC.sub( vA );

			uvB.sub( uvA );
			uvC.sub( uvA );

			var r = 1.0 / ( uvB.x * uvC.y - uvC.x * uvB.y );

			// silently ignore degenerate uv triangles having coincident or colinear vertices

			if ( ! isFinite( r ) ) return;

			sdir.copy( vB ).multiplyScalar( uvC.y ).addScaledVector( vC, - uvB.y ).multiplyScalar( r );
			tdir.copy( vC ).multiplyScalar( uvB.x ).addScaledVector( vB, - uvC.x ).multiplyScalar( r );

			tan1[ a ].add( sdir );
			tan1[ b ].add( sdir );
			tan1[ c ].add( sdir );

			tan2[ a ].add( tdir );
			tan2[ b ].add( tdir );
			tan2[ c ].add( tdir );

		}

		var groups = geometry.groups;

		if ( groups.length === 0 ) {

			groups = [ {
				start: 0,
				count: indices.length
			} ];

		}

		for ( var i = 0, il = groups.length; i < il; ++ i ) {

			var group = groups[ i ];

			var start = group.start;
			var count = group.count;

			for ( var j = start, jl = start + count; j < jl; j += 3 ) {

				handleTriangle(
					indices[ j + 0 ],
					indices[ j + 1 ],
					indices[ j + 2 ]
				);

			}

		}

		var tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
		var n = new THREE.Vector3(), n2 = new THREE.Vector3();
		var w, t, test;

		function handleVertex( v ) {

			n.fromArray( normals, v * 3 );
			n2.copy( n );

			t = tan1[ v ];

			// Gram-Schmidt orthogonalize

			tmp.copy( t );
			tmp.sub( n.multiplyScalar( n.dot( t ) ) ).normalize();

			// Calculate handedness

			tmp2.crossVectors( n2, t );
			test = tmp2.dot( tan2[ v ] );
			w = ( test < 0.0 ) ? - 1.0 : 1.0;

			tangents[ v * 4 ] = tmp.x;
			tangents[ v * 4 + 1 ] = tmp.y;
			tangents[ v * 4 + 2 ] = tmp.z;
			tangents[ v * 4 + 3 ] = w;

		}

		for ( var i = 0, il = groups.length; i < il; ++ i ) {

			var group = groups[ i ];

			var start = group.start;
			var count = group.count;

			for ( var j = start, jl = start + count; j < jl; j += 3 ) {

				handleVertex( indices[ j + 0 ] );
				handleVertex( indices[ j + 1 ] );
				handleVertex( indices[ j + 2 ] );

			}

		}

	},

	/**
	 * @param  {Array<THREE.BufferGeometry>} geometries
	 * @param  {Boolean} useGroups
	 * @return {THREE.BufferGeometry}
	 */
	mergeBufferGeometries: function ( geometries, useGroups ) {

		var isIndexed = geometries[ 0 ].index !== null;

		var attributesUsed = new Set( Object.keys( geometries[ 0 ].attributes ) );
		var morphAttributesUsed = new Set( Object.keys( geometries[ 0 ].morphAttributes ) );

		var attributes = {};
		var morphAttributes = {};

		var morphTargetsRelative = geometries[ 0 ].morphTargetsRelative;

		var mergedGeometry = new THREE.BufferGeometry();

		var offset = 0;

		for ( var i = 0; i < geometries.length; ++ i ) {

			var geometry = geometries[ i ];
			var attributesCount = 0;

			// ensure that all geometries are indexed, or none

			if ( isIndexed !== ( geometry.index !== null ) ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index ' + i + '. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.' );
				return null;

			}

			// gather attributes, exit early if they're different

			for ( var name in geometry.attributes ) {

				if ( ! attributesUsed.has( name ) ) {

					console.error( 'THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index ' + i + '. All geometries must have compatible attributes; make sure "' + name + '" attribute exists among all geometries, or in none of them.' );
					return null;

				}

				if ( attributes[ name ] === undefined ) attributes[ name ] = [];

				attributes[ name ].push( geometry.attributes[ name ] );

				attributesCount ++;

			}

			// ensure geometries have the same number of attributes

			if ( attributesCount !== attributesUsed.size ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index ' + i + '. Make sure all geometries have the same number of attributes.' );
				return null;

			}

			// gather morph attributes, exit early if they're different

			if ( morphTargetsRelative !== geometry.morphTargetsRelative ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index ' + i + '. .morphTargetsRelative must be consistent throughout all geometries.' );
				return null;

			}

			for ( var name in geometry.morphAttributes ) {

				if ( ! morphAttributesUsed.has( name ) ) {

					console.error( 'THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index ' + i + '.  .morphAttributes must be consistent throughout all geometries.' );
					return null;

				}

				if ( morphAttributes[ name ] === undefined ) morphAttributes[ name ] = [];

				morphAttributes[ name ].push( geometry.morphAttributes[ name ] );

			}

			// gather .userData

			mergedGeometry.userData.mergedUserData = mergedGeometry.userData.mergedUserData || [];
			mergedGeometry.userData.mergedUserData.push( geometry.userData );

			if ( useGroups ) {

				var count;

				if ( isIndexed ) {

					count = geometry.index.count;

				} else if ( geometry.attributes.position !== undefined ) {

					count = geometry.attributes.position.count;

				} else {

					console.error( 'THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index ' + i + '. The geometry must have either an index or a position attribute' );
					return null;

				}

				mergedGeometry.addGroup( offset, count, i );

				offset += count;

			}

		}

		// merge indices

		if ( isIndexed ) {

			var indexOffset = 0;
			var mergedIndex = [];

			for ( var i = 0; i < geometries.length; ++ i ) {

				var index = geometries[ i ].index;

				for ( var j = 0; j < index.count; ++ j ) {

					mergedIndex.push( index.getX( j ) + indexOffset );

				}

				indexOffset += geometries[ i ].attributes.position.count;

			}

			mergedGeometry.setIndex( mergedIndex );

		}

		// merge attributes

		for ( var name in attributes ) {

			var mergedAttribute = this.mergeBufferAttributes( attributes[ name ] );

			if ( ! mergedAttribute ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the ' + name + ' attribute.' );
				return null;

			}

			mergedGeometry.setAttribute( name, mergedAttribute );

		}

		// merge morph attributes

		for ( var name in morphAttributes ) {

			var numMorphTargets = morphAttributes[ name ][ 0 ].length;

			if ( numMorphTargets === 0 ) break;

			mergedGeometry.morphAttributes = mergedGeometry.morphAttributes || {};
			mergedGeometry.morphAttributes[ name ] = [];

			for ( var i = 0; i < numMorphTargets; ++ i ) {

				var morphAttributesToMerge = [];

				for ( var j = 0; j < morphAttributes[ name ].length; ++ j ) {

					morphAttributesToMerge.push( morphAttributes[ name ][ j ][ i ] );

				}

				var mergedMorphAttribute = this.mergeBufferAttributes( morphAttributesToMerge );

				if ( ! mergedMorphAttribute ) {

					console.error( 'THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the ' + name + ' morphAttribute.' );
					return null;

				}

				mergedGeometry.morphAttributes[ name ].push( mergedMorphAttribute );

			}

		}

		return mergedGeometry;

	},

	/**
	 * @param {Array<THREE.BufferAttribute>} attributes
	 * @return {THREE.BufferAttribute}
	 */
	mergeBufferAttributes: function ( attributes ) {

		var TypedArray;
		var itemSize;
		var normalized;
		var arrayLength = 0;

		for ( var i = 0; i < attributes.length; ++ i ) {

			var attribute = attributes[ i ];

			if ( attribute.isInterleavedBufferAttribute ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported.' );
				return null;

			}

			if ( TypedArray === undefined ) TypedArray = attribute.array.constructor;
			if ( TypedArray !== attribute.array.constructor ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.' );
				return null;

			}

			if ( itemSize === undefined ) itemSize = attribute.itemSize;
			if ( itemSize !== attribute.itemSize ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.' );
				return null;

			}

			if ( normalized === undefined ) normalized = attribute.normalized;
			if ( normalized !== attribute.normalized ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.' );
				return null;

			}

			arrayLength += attribute.array.length;

		}

		var array = new TypedArray( arrayLength );
		var offset = 0;

		for ( var i = 0; i < attributes.length; ++ i ) {

			array.set( attributes[ i ].array, offset );

			offset += attributes[ i ].array.length;

		}

		return new THREE.BufferAttribute( array, itemSize, normalized );

	},

	/**
	 * @param {Array<THREE.BufferAttribute>} attributes
	 * @return {Array<THREE.InterleavedBufferAttribute>}
	 */
	interleaveAttributes: function ( attributes ) {

		// Interleaves the provided attributes into an InterleavedBuffer and returns
		// a set of InterleavedBufferAttributes for each attribute
		var TypedArray;
		var arrayLength = 0;
		var stride = 0;

		// calculate the the length and type of the interleavedBuffer
		for ( var i = 0, l = attributes.length; i < l; ++ i ) {

			var attribute = attributes[ i ];

			if ( TypedArray === undefined ) TypedArray = attribute.array.constructor;
			if ( TypedArray !== attribute.array.constructor ) {

				console.error( 'AttributeBuffers of different types cannot be interleaved' );
				return null;

			}

			arrayLength += attribute.array.length;
			stride += attribute.itemSize;

		}

		// Create the set of buffer attributes
		var interleavedBuffer = new THREE.InterleavedBuffer( new TypedArray( arrayLength ), stride );
		var offset = 0;
		var res = [];
		var getters = [ 'getX', 'getY', 'getZ', 'getW' ];
		var setters = [ 'setX', 'setY', 'setZ', 'setW' ];

		for ( var j = 0, l = attributes.length; j < l; j ++ ) {

			var attribute = attributes[ j ];
			var itemSize = attribute.itemSize;
			var count = attribute.count;
			var iba = new THREE.InterleavedBufferAttribute( interleavedBuffer, itemSize, offset, attribute.normalized );
			res.push( iba );

			offset += itemSize;

			// Move the data for each attribute into the new interleavedBuffer
			// at the appropriate offset
			for ( var c = 0; c < count; c ++ ) {

				for ( var k = 0; k < itemSize; k ++ ) {

					iba[ setters[ k ] ]( c, attribute[ getters[ k ] ]( c ) );

				}

			}

		}

		return res;

	},

	/**
	 * @param {Array<THREE.BufferGeometry>} geometry
	 * @return {number}
	 */
	estimateBytesUsed: function ( geometry ) {

		// Return the estimated memory used by this geometry in bytes
		// Calculate using itemSize, count, and BYTES_PER_ELEMENT to account
		// for InterleavedBufferAttributes.
		var mem = 0;
		for ( var name in geometry.attributes ) {

			var attr = geometry.getAttribute( name );
			mem += attr.count * attr.itemSize * attr.array.BYTES_PER_ELEMENT;

		}

		var indices = geometry.getIndex();
		mem += indices ? indices.count * indices.itemSize * indices.array.BYTES_PER_ELEMENT : 0;
		return mem;

	},

	/**
	 * @param {THREE.BufferGeometry} geometry
	 * @param {number} tolerance
	 * @return {THREE.BufferGeometry>}
	 */
	mergeVertices: function ( geometry, tolerance = 1e-4 ) {

		tolerance = Math.max( tolerance, Number.EPSILON );

		// Generate an index buffer if the geometry doesn't have one, or optimize it
		// if it's already available.
		var hashToIndex = {};
		var indices = geometry.getIndex();
		var positions = geometry.getAttribute( 'position' );
		var vertexCount = indices ? indices.count : positions.count;

		// next value for triangle indices
		var nextIndex = 0;

		// attributes and new attribute arrays
		var attributeNames = Object.keys( geometry.attributes );
		var attrArrays = {};
		var morphAttrsArrays = {};
		var newIndices = [];
		var getters = [ 'getX', 'getY', 'getZ', 'getW' ];

		// initialize the arrays
		for ( var i = 0, l = attributeNames.length; i < l; i ++ ) {

			var name = attributeNames[ i ];

			attrArrays[ name ] = [];

			var morphAttr = geometry.morphAttributes[ name ];
			if ( morphAttr ) {

				morphAttrsArrays[ name ] = new Array( morphAttr.length ).fill().map( () => [] );

			}

		}

		// convert the error tolerance to an amount of decimal places to truncate to
		var decimalShift = Math.log10( 1 / tolerance );
		var shiftMultiplier = Math.pow( 10, decimalShift );
		for ( var i = 0; i < vertexCount; i ++ ) {

			var index = indices ? indices.getX( i ) : i;

			// Generate a hash for the vertex attributes at the current index 'i'
			var hash = '';
			for ( var j = 0, l = attributeNames.length; j < l; j ++ ) {

				var name = attributeNames[ j ];
				var attribute = geometry.getAttribute( name );
				var itemSize = attribute.itemSize;

				for ( var k = 0; k < itemSize; k ++ ) {

					// double tilde truncates the decimal value
					hash += `${ ~ ~ ( attribute[ getters[ k ] ]( index ) * shiftMultiplier ) },`;

				}

			}

			// Add another reference to the vertex if it's already
			// used by another index
			if ( hash in hashToIndex ) {

				newIndices.push( hashToIndex[ hash ] );

			} else {

				// copy data to the new index in the attribute arrays
				for ( var j = 0, l = attributeNames.length; j < l; j ++ ) {

					var name = attributeNames[ j ];
					var attribute = geometry.getAttribute( name );
					var morphAttr = geometry.morphAttributes[ name ];
					var itemSize = attribute.itemSize;
					var newarray = attrArrays[ name ];
					var newMorphArrays = morphAttrsArrays[ name ];

					for ( var k = 0; k < itemSize; k ++ ) {

						var getterFunc = getters[ k ];
						newarray.push( attribute[ getterFunc ]( index ) );

						if ( morphAttr ) {

							for ( var m = 0, ml = morphAttr.length; m < ml; m ++ ) {

								newMorphArrays[ m ].push( morphAttr[ m ][ getterFunc ]( index ) );

							}

						}

					}

				}

				hashToIndex[ hash ] = nextIndex;
				newIndices.push( nextIndex );
				nextIndex ++;

			}

		}

		// Generate typed arrays from new attribute arrays and update
		// the attributeBuffers
		const result = geometry.clone();
		for ( var i = 0, l = attributeNames.length; i < l; i ++ ) {

			var name = attributeNames[ i ];
			var oldAttribute = geometry.getAttribute( name );

			var buffer = new oldAttribute.array.constructor( attrArrays[ name ] );
			var attribute = new THREE.BufferAttribute( buffer, oldAttribute.itemSize, oldAttribute.normalized );

			result.setAttribute( name, attribute );

			// Update the attribute arrays
			if ( name in morphAttrsArrays ) {

				for ( var j = 0; j < morphAttrsArrays[ name ].length; j ++ ) {

					var oldMorphAttribute = geometry.morphAttributes[ name ][ j ];

					var buffer = new oldMorphAttribute.array.constructor( morphAttrsArrays[ name ][ j ] );
					var morphAttribute = new THREE.BufferAttribute( buffer, oldMorphAttribute.itemSize, oldMorphAttribute.normalized );
					result.morphAttributes[ name ][ j ] = morphAttribute;

				}

			}

		}

		// indices

		result.setIndex( newIndices );

		return result;

	},

	/**
	 * @param {THREE.BufferGeometry} geometry
	 * @param {number} drawMode
	 * @return {THREE.BufferGeometry>}
	 */
	toTrianglesDrawMode: function ( geometry, drawMode ) {

		if ( drawMode === THREE.TrianglesDrawMode ) {

			console.warn( 'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.' );
			return geometry;

		}

		if ( drawMode === THREE.TriangleFanDrawMode || drawMode === THREE.TriangleStripDrawMode ) {

			var index = geometry.getIndex();

			// generate index if not present

			if ( index === null ) {

				var indices = [];

				var position = geometry.getAttribute( 'position' );

				if ( position !== undefined ) {

					for ( var i = 0; i < position.count; i ++ ) {

						indices.push( i );

					}

					geometry.setIndex( indices );
					index = geometry.getIndex();

				} else {

					console.error( 'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.' );
					return geometry;

				}

			}

			//

			var numberOfTriangles = index.count - 2;
			var newIndices = [];

			if ( drawMode === THREE.TriangleFanDrawMode ) {

				// gl.TRIANGLE_FAN

				for ( var i = 1; i <= numberOfTriangles; i ++ ) {

					newIndices.push( index.getX( 0 ) );
					newIndices.push( index.getX( i ) );
					newIndices.push( index.getX( i + 1 ) );

				}

			} else {

				// gl.TRIANGLE_STRIP

				for ( var i = 0; i < numberOfTriangles; i ++ ) {

					if ( i % 2 === 0 ) {

						newIndices.push( index.getX( i ) );
						newIndices.push( index.getX( i + 1 ) );
						newIndices.push( index.getX( i + 2 ) );


					} else {

						newIndices.push( index.getX( i + 2 ) );
						newIndices.push( index.getX( i + 1 ) );
						newIndices.push( index.getX( i ) );

					}

				}

			}

			if ( ( newIndices.length / 3 ) !== numberOfTriangles ) {

				console.error( 'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.' );

			}

			// build final geometry

			var newGeometry = geometry.clone();
			newGeometry.setIndex( newIndices );
			newGeometry.clearGroups();

			return newGeometry;

		} else {

			console.error( 'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:', drawMode );
			return geometry;

		}

	}

};

( function () {

	class Pass {

		constructor() {

			// if set to true, the pass is processed by the composer
			this.enabled = true; // if set to true, the pass indicates to swap read and write buffer after rendering

			this.needsSwap = true; // if set to true, the pass clears its buffer before rendering

			this.clear = false; // if set to true, the result of the pass is rendered to screen. This is set automatically by EffectComposer.

			this.renderToScreen = false;

		}

		setSize() {}

		render() {

			console.error( 'THREE.Pass: .render() must be implemented in derived pass.' );

		}

	} // Helper for passes that need to fill the viewport with a single quad.


	const _camera = new THREE.OrthographicCamera( - 1, 1, 1, - 1, 0, 1 ); // https://github.com/mrdoob/three.js/pull/21358


	const _geometry = new THREE.BufferGeometry();

	_geometry.setAttribute( 'position', new THREE.BufferAttribute( new Float32Array( [ - 1, 3, 0, - 1, - 1, 0, 3, - 1, 0 ] ), 3 ) );

	_geometry.setAttribute( 'uv', new THREE.BufferAttribute( new Float32Array( [ 0, 2, 0, 0, 2, 0 ] ), 2 ) );

	class FullScreenQuad {

		constructor( material ) {

			this._mesh = new THREE.Mesh( _geometry, material );

		}

		dispose() {

			this._mesh.material.dispose();

		}

		render( renderer ) {

			renderer.render( this._mesh, _camera );

		}

		get material() {

			return this._mesh.material;

		}

		set material( value ) {

			this._mesh.material = value;

		}

	}

	THREE.FullScreenQuad = FullScreenQuad;
	THREE.Pass = Pass;

} )();

( function () {

	/**
 * Full-screen textured quad shader
 */
	const CopyShader = {
		uniforms: {
			'tDiffuse': {
				value: null
			},
			'opacity': {
				value: 1.0
			}
		},
		vertexShader:
  /* glsl */
  `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
		fragmentShader:
  /* glsl */
  `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );
			gl_FragColor.a *= opacity;


		}`
	};

	THREE.CopyShader = CopyShader;

} )();

( function () {

	class RenderPass extends THREE.Pass {

		constructor( scene, camera, overrideMaterial, clearColor, clearAlpha ) {

			super();
			this.scene = scene;
			this.camera = camera;
			this.overrideMaterial = overrideMaterial;
			this.clearColor = clearColor;
			this.clearAlpha = clearAlpha !== undefined ? clearAlpha : 0;
			this.clear = true;
			this.clearDepth = false;
			this.needsSwap = false;
			this._oldClearColor = new THREE.Color();

		}

		render( renderer, writeBuffer, readBuffer
			/*, deltaTime, maskActive */
		) {

			const oldAutoClear = renderer.autoClear;
			renderer.autoClear = false;
			let oldClearAlpha, oldOverrideMaterial;

			if ( this.overrideMaterial !== undefined ) {

				oldOverrideMaterial = this.scene.overrideMaterial;
				this.scene.overrideMaterial = this.overrideMaterial;

			}

			if ( this.clearColor ) {

				renderer.getClearColor( this._oldClearColor );
				oldClearAlpha = renderer.getClearAlpha();
				renderer.setClearColor( this.clearColor, this.clearAlpha );

			}

			if ( this.clearDepth ) {

				renderer.clearDepth();

			}

			renderer.setRenderTarget( this.renderToScreen ? null : readBuffer ); // TODO: Avoid using autoClear properties, see https://github.com/mrdoob/three.js/pull/15571#issuecomment-465669600

			if ( this.clear ) renderer.clear( renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil );
			renderer.render( this.scene, this.camera );

			if ( this.clearColor ) {

				renderer.setClearColor( this._oldClearColor, oldClearAlpha );

			}

			if ( this.overrideMaterial !== undefined ) {

				this.scene.overrideMaterial = oldOverrideMaterial;

			}

			renderer.autoClear = oldAutoClear;

		}

	}

	THREE.RenderPass = RenderPass;

} )();

( function () {

	class ShaderPass extends THREE.Pass {

		constructor( shader, textureID ) {

			super();
			this.textureID = textureID !== undefined ? textureID : 'tDiffuse';

			if ( shader instanceof THREE.ShaderMaterial ) {

				this.uniforms = shader.uniforms;
				this.material = shader;

			} else if ( shader ) {

				this.uniforms = THREE.UniformsUtils.clone( shader.uniforms );
				this.material = new THREE.ShaderMaterial( {
					defines: Object.assign( {}, shader.defines ),
					uniforms: this.uniforms,
					vertexShader: shader.vertexShader,
					fragmentShader: shader.fragmentShader
				} );

			}

			this.fsQuad = new THREE.FullScreenQuad( this.material );

		}

		render( renderer, writeBuffer, readBuffer
			/*, deltaTime, maskActive */
		) {

			if ( this.uniforms[ this.textureID ] ) {

				this.uniforms[ this.textureID ].value = readBuffer.texture;

			}

			this.fsQuad.material = this.material;

			if ( this.renderToScreen ) {

				renderer.setRenderTarget( null );
				this.fsQuad.render( renderer );

			} else {

				renderer.setRenderTarget( writeBuffer ); // TODO: Avoid using autoClear properties, see https://github.com/mrdoob/three.js/pull/15571#issuecomment-465669600

				if ( this.clear ) renderer.clear( renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil );
				this.fsQuad.render( renderer );

			}

		}

	}

	THREE.ShaderPass = ShaderPass;

} )();

( function () {

	class EffectComposer {

		constructor( renderer, renderTarget ) {

			this.renderer = renderer;

			if ( renderTarget === undefined ) {

				const size = renderer.getSize( new THREE.Vector2() );
				this._pixelRatio = renderer.getPixelRatio();
				this._width = size.width;
				this._height = size.height;
				renderTarget = new THREE.WebGLRenderTarget( this._width * this._pixelRatio, this._height * this._pixelRatio );
				renderTarget.texture.name = 'EffectComposer.rt1';

			} else {

				this._pixelRatio = 1;
				this._width = renderTarget.width;
				this._height = renderTarget.height;

			}

			this.renderTarget1 = renderTarget;
			this.renderTarget2 = renderTarget.clone();
			this.renderTarget2.texture.name = 'EffectComposer.rt2';
			this.writeBuffer = this.renderTarget1;
			this.readBuffer = this.renderTarget2;
			this.renderToScreen = true;
			this.passes = []; // dependencies

			if ( THREE.CopyShader === undefined ) {

				console.error( 'THREE.EffectComposer relies on THREE.CopyShader' );

			}

			if ( THREE.ShaderPass === undefined ) {

				console.error( 'THREE.EffectComposer relies on THREE.ShaderPass' );

			}

			this.copyPass = new THREE.ShaderPass( THREE.CopyShader );
			this.clock = new THREE.Clock();

		}

		swapBuffers() {

			const tmp = this.readBuffer;
			this.readBuffer = this.writeBuffer;
			this.writeBuffer = tmp;

		}

		addPass( pass ) {

			this.passes.push( pass );
			pass.setSize( this._width * this._pixelRatio, this._height * this._pixelRatio );

		}

		insertPass( pass, index ) {

			this.passes.splice( index, 0, pass );
			pass.setSize( this._width * this._pixelRatio, this._height * this._pixelRatio );

		}

		removePass( pass ) {

			const index = this.passes.indexOf( pass );

			if ( index !== - 1 ) {

				this.passes.splice( index, 1 );

			}

		}

		isLastEnabledPass( passIndex ) {

			for ( let i = passIndex + 1; i < this.passes.length; i ++ ) {

				if ( this.passes[ i ].enabled ) {

					return false;

				}

			}

			return true;

		}

		render( deltaTime ) {

			// deltaTime value is in seconds
			if ( deltaTime === undefined ) {

				deltaTime = this.clock.getDelta();

			}

			const currentRenderTarget = this.renderer.getRenderTarget();
			let maskActive = false;

			for ( let i = 0, il = this.passes.length; i < il; i ++ ) {

				const pass = this.passes[ i ];
				if ( pass.enabled === false ) continue;
				pass.renderToScreen = this.renderToScreen && this.isLastEnabledPass( i );
				pass.render( this.renderer, this.writeBuffer, this.readBuffer, deltaTime, maskActive );

				if ( pass.needsSwap ) {

					if ( maskActive ) {

						const context = this.renderer.getContext();
						const stencil = this.renderer.state.buffers.stencil; //context.stencilFunc( context.NOTEQUAL, 1, 0xffffffff );

						stencil.setFunc( context.NOTEQUAL, 1, 0xffffffff );
						this.copyPass.render( this.renderer, this.writeBuffer, this.readBuffer, deltaTime ); //context.stencilFunc( context.EQUAL, 1, 0xffffffff );

						stencil.setFunc( context.EQUAL, 1, 0xffffffff );

					}

					this.swapBuffers();

				}

				if ( THREE.MaskPass !== undefined ) {

					if ( pass instanceof THREE.MaskPass ) {

						maskActive = true;

					} else if ( pass instanceof THREE.ClearMaskPass ) {

						maskActive = false;

					}

				}

			}

			this.renderer.setRenderTarget( currentRenderTarget );

		}

		reset( renderTarget ) {

			if ( renderTarget === undefined ) {

				const size = this.renderer.getSize( new THREE.Vector2() );
				this._pixelRatio = this.renderer.getPixelRatio();
				this._width = size.width;
				this._height = size.height;
				renderTarget = this.renderTarget1.clone();
				renderTarget.setSize( this._width * this._pixelRatio, this._height * this._pixelRatio );

			}

			this.renderTarget1.dispose();
			this.renderTarget2.dispose();
			this.renderTarget1 = renderTarget;
			this.renderTarget2 = renderTarget.clone();
			this.writeBuffer = this.renderTarget1;
			this.readBuffer = this.renderTarget2;

		}

		setSize( width, height ) {

			this._width = width;
			this._height = height;
			const effectiveWidth = this._width * this._pixelRatio;
			const effectiveHeight = this._height * this._pixelRatio;
			this.renderTarget1.setSize( effectiveWidth, effectiveHeight );
			this.renderTarget2.setSize( effectiveWidth, effectiveHeight );

			for ( let i = 0; i < this.passes.length; i ++ ) {

				this.passes[ i ].setSize( effectiveWidth, effectiveHeight );

			}

		}

		setPixelRatio( pixelRatio ) {

			this._pixelRatio = pixelRatio;
			this.setSize( this._width, this._height );

		}

	}

	THREE.EffectComposer = EffectComposer;

} )();

( function () {

	/**
 * Luminosity
 * http://en.wikipedia.org/wiki/Luminosity
 */

	const LuminosityHighPassShader = {
		shaderID: 'luminosityHighPass',
		uniforms: {
			'tDiffuse': {
				value: null
			},
			'luminosityThreshold': {
				value: 1.0
			},
			'smoothWidth': {
				value: 1.0
			},
			'defaultColor': {
				value: new THREE.Color( 0x000000 )
			},
			'defaultOpacity': {
				value: 0.0
			}
		},
		vertexShader:
  /* glsl */
  `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
		fragmentShader:
  /* glsl */
  `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`
	};

	THREE.LuminosityHighPassShader = LuminosityHighPassShader;

} )();

( function () {

	/**
 * UnrealBloomPass is inspired by the bloom pass of Unreal Engine. It creates a
 * mip map chain of bloom textures and blurs them with different radii. Because
 * of the weighted combination of mips, and because larger blurs are done on
 * higher mips, this effect provides good quality and performance.
 *
 * Reference:
 * - https://docs.unrealengine.com/latest/INT/Engine/Rendering/PostProcessEffects/Bloom/
 */

	class UnrealBloomPass extends THREE.Pass {

		constructor( resolution, strength, radius, threshold ) {

			super();
			this.strength = strength !== undefined ? strength : 1;
			this.radius = radius;
			this.threshold = threshold;
			this.resolution = resolution !== undefined ? new THREE.Vector2( resolution.x, resolution.y ) : new THREE.Vector2( 256, 256 ); // create color only once here, reuse it later inside the render function

			this.clearColor = new THREE.Color( 0, 0, 0 ); // render targets

			this.renderTargetsHorizontal = [];
			this.renderTargetsVertical = [];
			this.nMips = 5;
			let resx = Math.round( this.resolution.x / 2 );
			let resy = Math.round( this.resolution.y / 2 );
			//Half float targets: the default 8-bit targets clamp our HDR sun/corona to 1.0
			//before it is blurred, throwing away the energy that makes eclipse bloom.
			const hdrTargetOptions = { type: THREE.HalfFloatType };
			this.renderTargetBright = new THREE.WebGLRenderTarget( resx, resy, hdrTargetOptions );
			this.renderTargetBright.texture.name = 'UnrealBloomPass.bright';
			this.renderTargetBright.texture.generateMipmaps = false;

			for ( let i = 0; i < this.nMips; i ++ ) {

				const renderTargetHorizonal = new THREE.WebGLRenderTarget( resx, resy, hdrTargetOptions );
				renderTargetHorizonal.texture.name = 'UnrealBloomPass.h' + i;
				renderTargetHorizonal.texture.generateMipmaps = false;
				this.renderTargetsHorizontal.push( renderTargetHorizonal );
				const renderTargetVertical = new THREE.WebGLRenderTarget( resx, resy, hdrTargetOptions );
				renderTargetVertical.texture.name = 'UnrealBloomPass.v' + i;
				renderTargetVertical.texture.generateMipmaps = false;
				this.renderTargetsVertical.push( renderTargetVertical );
				resx = Math.round( resx / 2 );
				resy = Math.round( resy / 2 );

			} // luminosity high pass material


			if ( THREE.LuminosityHighPassShader === undefined ) console.error( 'THREE.UnrealBloomPass relies on THREE.LuminosityHighPassShader' );
			const highPassShader = THREE.LuminosityHighPassShader;
			this.highPassUniforms = THREE.UniformsUtils.clone( highPassShader.uniforms );
			this.highPassUniforms[ 'luminosityThreshold' ].value = threshold;
			this.highPassUniforms[ 'smoothWidth' ].value = 0.02;
			//Cap on the energy that can enter the blur. A near-total eclipse leaves a sliver of
			//disc at ~90x the corona; blurring that with truncated separable kernels leaves a
			//hazy axis-aligned cross and drowns the corona. Capping the brightest channel
			//(hue preserved) keeps the disc bright but lets the corona read against it.
			this.maxEnergy = 1.0e4;
			this.highPassUniforms[ 'maxEnergy' ] = { value: this.maxEnergy };
			this.materialHighPassFilter = new THREE.ShaderMaterial( {
				uniforms: this.highPassUniforms,
				vertexShader: highPassShader.vertexShader,
				fragmentShader: `uniform sampler2D tDiffuse;
				uniform vec3 defaultColor;
				uniform float defaultOpacity;
				uniform float luminosityThreshold;
				uniform float smoothWidth;
				uniform float maxEnergy;
				varying vec2 vUv;
				void main() {
					vec4 texel = texture2D( tDiffuse, vUv );
					float v = dot( texel.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
					vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );
					float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );
					float peak = max( texel.r, max( texel.g, texel.b ) );
					texel.rgb *= min( 1.0, maxEnergy / max( peak, 1.0e-4 ) );
					gl_FragColor = mix( outputColor, texel, alpha );
				}`,
				defines: {}
			} ); // Gaussian Blur Materials

			this.separableBlurMaterials = [];
			const kernelSizeArray = [ 3, 5, 7, 9, 11 ];
			resx = Math.round( this.resolution.x / 2 );
			resy = Math.round( this.resolution.y / 2 );

			for ( let i = 0; i < this.nMips; i ++ ) {

				this.separableBlurMaterials.push( this.getSeperableBlurMaterial( kernelSizeArray[ i ] ) );
				this.separableBlurMaterials[ i ].uniforms[ 'texSize' ].value = new THREE.Vector2( resx, resy );
				resx = Math.round( resx / 2 );
				resy = Math.round( resy / 2 );

			} // Composite material


			this.compositeMaterial = this.getCompositeMaterial( this.nMips );
			this.compositeMaterial.uniforms[ 'blurTexture1' ].value = this.renderTargetsVertical[ 0 ].texture;
			this.compositeMaterial.uniforms[ 'blurTexture2' ].value = this.renderTargetsVertical[ 1 ].texture;
			this.compositeMaterial.uniforms[ 'blurTexture3' ].value = this.renderTargetsVertical[ 2 ].texture;
			this.compositeMaterial.uniforms[ 'blurTexture4' ].value = this.renderTargetsVertical[ 3 ].texture;
			this.compositeMaterial.uniforms[ 'blurTexture5' ].value = this.renderTargetsVertical[ 4 ].texture;
			this.compositeMaterial.uniforms[ 'bloomStrength' ].value = strength;
			this.compositeMaterial.uniforms[ 'bloomRadius' ].value = 0.1;
			this.compositeMaterial.needsUpdate = true;
			this.bloomFactors = [ 1.0, 0.8, 0.6, 0.4, 0.2 ];
			this.compositeMaterial.uniforms[ 'bloomFactors' ].value = this.bloomFactors;
			this.bloomTintColors = [ new THREE.Vector3( 1, 1, 1 ), new THREE.Vector3( 1.0, 0.98, 0.94 ), new THREE.Vector3( 1.0, 0.95, 0.88 ), new THREE.Vector3( 1.0, 0.92, 0.82 ), new THREE.Vector3( 1.0, 0.88, 0.75 ) ];
			this.compositeMaterial.uniforms[ 'bloomTintColors' ].value = this.bloomTintColors; // copy material

			if ( THREE.CopyShader === undefined ) {

				console.error( 'THREE.UnrealBloomPass relies on THREE.CopyShader' );

			}

			const copyShader = THREE.CopyShader;
			this.copyUniforms = THREE.UniformsUtils.clone( copyShader.uniforms );
			this.copyUniforms[ 'opacity' ].value = 1.0;
			this.materialCopy = new THREE.ShaderMaterial( {
				uniforms: this.copyUniforms,
				vertexShader: copyShader.vertexShader,
				fragmentShader: copyShader.fragmentShader,
				//Same as additive blending for colour, but leave the destination alpha alone:
				//the sun pass carries the corona in alpha so it can skip the bloom.
				blending: THREE.CustomBlending,
				blendEquation: THREE.AddEquation,
				blendSrc: THREE.SrcAlphaFactor,
				blendDst: THREE.OneFactor,
				blendSrcAlpha: THREE.ZeroFactor,
				blendDstAlpha: THREE.OneFactor,
				depthTest: false,
				depthWrite: false,
				transparent: true
			} );
			this.enabled = true;
			this.needsSwap = false;
			this._oldClearColor = new THREE.Color();
			this.oldClearAlpha = 1;
			this.basic = new THREE.MeshBasicMaterial();
			this.fsQuad = new THREE.FullScreenQuad( null );

		}

		dispose() {

			for ( let i = 0; i < this.renderTargetsHorizontal.length; i ++ ) {

				this.renderTargetsHorizontal[ i ].dispose();

			}

			for ( let i = 0; i < this.renderTargetsVertical.length; i ++ ) {

				this.renderTargetsVertical[ i ].dispose();

			}

			this.renderTargetBright.dispose();

		}

		setSize( width, height ) {

			let resx = Math.round( width / 2 );
			let resy = Math.round( height / 2 );
			this.renderTargetBright.setSize( resx, resy );

			for ( let i = 0; i < this.nMips; i ++ ) {

				this.renderTargetsHorizontal[ i ].setSize( resx, resy );
				this.renderTargetsVertical[ i ].setSize( resx, resy );
				this.separableBlurMaterials[ i ].uniforms[ 'texSize' ].value.set( resx, resy );
				resx = Math.round( resx / 2 );
				resy = Math.round( resy / 2 );

			}

		}

		render( renderer, writeBuffer, readBuffer, deltaTime, maskActive ) {

			//Nothing to bloom (e.g. the body is well below the horizon): skip all of our draws.
			if ( this.skipRender ) return;

			if ( !this._floatBlendReady ) {

				renderer.getContext().getExtension( 'EXT_float_blend' );
				this._floatBlendReady = true;

			}

			renderer.getClearColor( this._oldClearColor );
			this.oldClearAlpha = renderer.getClearAlpha();
			const oldAutoClear = renderer.autoClear;
			renderer.autoClear = false;
			renderer.setClearColor( this.clearColor, 0 );
			if ( maskActive ) renderer.state.buffers.stencil.setTest( false ); // Render input to screen

			if ( this.renderToScreen ) {

				this.fsQuad.material = this.basic;
				this.basic.map = readBuffer.texture;
				renderer.setRenderTarget( null );
				renderer.clear();
				this.fsQuad.render( renderer );

			} // 1. Extract Bright Areas


			this.highPassUniforms[ 'tDiffuse' ].value = readBuffer.texture;
			this.highPassUniforms[ 'luminosityThreshold' ].value = this.threshold;
			this.highPassUniforms[ 'maxEnergy' ].value = this.maxEnergy;
			//Soft knee that scales with the threshold, so bloom fades in smoothly as the
			//sun/moon crosses it instead of popping on.
			this.highPassUniforms[ 'smoothWidth' ].value = Math.max( 0.02, 0.5 * this.threshold );
			this.fsQuad.material = this.materialHighPassFilter;
			renderer.setRenderTarget( this.renderTargetBright );
			renderer.clear();
			this.fsQuad.render( renderer ); // 2. Blur All the mips progressively

			let inputRenderTarget = this.renderTargetBright;

			for ( let i = 0; i < this.nMips; i ++ ) {

				this.fsQuad.material = this.separableBlurMaterials[ i ];
				this.separableBlurMaterials[ i ].uniforms[ 'colorTexture' ].value = inputRenderTarget.texture;
				this.separableBlurMaterials[ i ].uniforms[ 'direction' ].value = UnrealBloomPass.BlurDirectionX;
				renderer.setRenderTarget( this.renderTargetsHorizontal[ i ] );
				renderer.clear();
				this.fsQuad.render( renderer );
				this.separableBlurMaterials[ i ].uniforms[ 'colorTexture' ].value = this.renderTargetsHorizontal[ i ].texture;
				this.separableBlurMaterials[ i ].uniforms[ 'direction' ].value = UnrealBloomPass.BlurDirectionY;
				renderer.setRenderTarget( this.renderTargetsVertical[ i ] );
				renderer.clear();
				this.fsQuad.render( renderer );
				inputRenderTarget = this.renderTargetsVertical[ i ];

			} // Composite All the mips


			this.fsQuad.material = this.compositeMaterial;
			this.compositeMaterial.uniforms[ 'bloomStrength' ].value = this.strength;
			this.compositeMaterial.uniforms[ 'bloomRadius' ].value = this.radius;
			this.compositeMaterial.uniforms[ 'bloomTintColors' ].value = this.bloomTintColors;
			this.compositeMaterial.uniforms[ 'bloomFactors' ].value = this.bloomFactors;
			renderer.setRenderTarget( this.renderTargetsHorizontal[ 0 ] );
			renderer.clear();
			this.fsQuad.render( renderer ); // Blend it additively over the input texture

			this.fsQuad.material = this.materialCopy;
			this.copyUniforms[ 'tDiffuse' ].value = this.renderTargetsHorizontal[ 0 ].texture;
			if ( maskActive ) renderer.state.buffers.stencil.setTest( true );

			if ( this.renderToScreen ) {

				renderer.setRenderTarget( null );
				this.fsQuad.render( renderer );

			} else {

				renderer.setRenderTarget( readBuffer );
				this.fsQuad.render( renderer );

			} // Restore renderer settings


			renderer.setClearColor( this._oldClearColor, this.oldClearAlpha );
			renderer.autoClear = oldAutoClear;

		}

		getSeperableBlurMaterial( kernelRadius ) {

			return new THREE.ShaderMaterial( {
				defines: {
					'KERNEL_RADIUS': kernelRadius,
					'SIGMA': Math.max(1.0, kernelRadius / 2.0)
				},
				uniforms: {
					'colorTexture': {
						value: null
					},
					'texSize': {
						value: new THREE.Vector2( 0.5, 0.5 )
					},
					//Normalized Gaussian weights, computed once here instead of calling
					//exp() per tap per pixel in the shader.
					'kernelWeights': {
						value: BloomKernelWeights( kernelRadius, Math.max( 1.0, kernelRadius / 2.0 ) )
					},
					'direction': {
						value: new THREE.Vector2( 0.5, 0.5 )
					}
				},
				vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
				fragmentShader: `#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 texSize;
				uniform vec2 direction;
					uniform float kernelWeights[KERNEL_RADIUS];

					void main() {
						vec2 invSize = 1.0 / texSize;
						vec3 diffuseSum = texture2D( colorTexture, vUv).rgb * kernelWeights[0];
						for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
							vec2 uvOffset = direction * invSize * float(i);
							vec3 sample1 = texture2D( colorTexture, vUv + uvOffset).rgb;
							vec3 sample2 = texture2D( colorTexture, vUv - uvOffset).rgb;
							diffuseSum += (sample1 + sample2) * kernelWeights[i];
						}
						gl_FragColor = vec4(diffuseSum, 1.0);
					}`
			} );

		}

		getCompositeMaterial( nMips ) {

			return new THREE.ShaderMaterial( {
				defines: {
					'NUM_MIPS': nMips
				},
				uniforms: {
					'blurTexture1': {
						value: null
					},
					'blurTexture2': {
						value: null
					},
					'blurTexture3': {
						value: null
					},
					'blurTexture4': {
						value: null
					},
					'blurTexture5': {
						value: null
					},
					'dirtTexture': {
						value: null
					},
					'bloomStrength': {
						value: 1.0
					},
					'bloomFactors': {
						value: null
					},
					'bloomTintColors': {
						value: null
					},
					'bloomRadius': {
						value: 0.0
					}
				},
				vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
				fragmentShader: `varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform sampler2D dirtTexture;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					//Normalize the mip weights so radius reshapes the bloom without changing
						//its total energy. 3.0 matches the unnormalized sum at the default radius (0.4).
						float weightSum = 0.0;
						for(int i = 0; i < NUM_MIPS; ++i){
							weightSum += lerpBloomFactor(bloomFactors[i]);
						}
						float energyNormalization = 3.0 / weightSum;
						gl_FragColor = energyNormalization * bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`
			} );

		}

	}

	//Weights w[0..radius-1] such that w[0] + 2 * sum(w[1..]) = 1.
	function BloomKernelWeights( kernelRadius, sigma ) {

		const weights = [];
		let sum = 0;
		for ( let i = 0; i < kernelRadius; i ++ ) {

			const w = Math.exp( - 0.5 * i * i / ( sigma * sigma ) );
			weights.push( w );
			sum += i === 0 ? w : 2 * w;

		}

		return weights.map( w => w / sum );

	}

	UnrealBloomPass.BlurDirectionX = new THREE.Vector2( 1.0, 0.0 );
	UnrealBloomPass.BlurDirectionY = new THREE.Vector2( 0.0, 1.0 );

	THREE.UnrealBloomPass = UnrealBloomPass;

} )();

/**
 * @author yomboprime https://github.com/yomboprime
 *
 * StarrySkyComputationRenderer, based on SimulationRenderer by zz85
 *
 * The StarrySkyComputationRenderer uses the concept of variables. These variables are RGBA float textures that hold 4 floats
 * for each compute element (texel)
 *
 * Each variable has a fragment shader that defines the computation made to obtain the variable in question.
 * You can use as many variables you need, and make dependencies so you can use textures of other variables in the shader
 * (the sampler uniforms are added automatically) Most of the variables will need themselves as dependency.
 *
 * The renderer has actually two render targets per variable, to make ping-pong. Textures from the current frame are used
 * as inputs to render the textures of the next frame.
 *
 * The render targets of the variables can be used as input textures for your visualization shaders.
 *
 * Variable names should be valid identifiers and should not collide with THREE GLSL used identifiers.
 * a common approach could be to use 'texture' prefixing the variable name; i.e texturePosition, textureVelocity...
 *
 * The size of the computation (sizeX * sizeY) is defined as 'resolution' automatically in the shader. For example:
 * #DEFINE resolution vec2( 1024.0, 1024.0 )
 *
 * -------------
 *
 * Basic use:
 *
 * // Initialization...
 *
 * // Create computation renderer
 * var gpuCompute = new THREE.StarrySkyComputationRenderer( 1024, 1024, renderer );
 *
 * // Create initial state float textures
 * var pos0 = gpuCompute.createTexture();
 * var vel0 = gpuCompute.createTexture();
 * // and fill in here the texture data...
 *
 * // Add texture variables
 * var velVar = gpuCompute.addVariable( "textureVelocity", fragmentShaderVel, pos0 );
 * var posVar = gpuCompute.addVariable( "texturePosition", fragmentShaderPos, vel0 );
 *
 * // Add variable dependencies
 * gpuCompute.setVariableDependencies( velVar, [ velVar, posVar ] );
 * gpuCompute.setVariableDependencies( posVar, [ velVar, posVar ] );
 *
 * // Add custom uniforms
 * velVar.material.uniforms.time = { value: 0.0 };
 *
 * // Check for completeness
 * var error = gpuCompute.init();
 * if ( error !== null ) {
 *		console.error( error );
  * }
 *
 *
 * // In each frame...
 *
 * // Compute!
 * gpuCompute.compute();
 *
 * // Update texture uniforms in your visualization materials with the gpu renderer output
 * myMaterial.uniforms.myTexture.value = gpuCompute.getCurrentRenderTarget( posVar ).texture;
 *
 * // Do your rendering
 * renderer.render( myScene, myCamera );
 *
 * -------------
 *
 * Also, you can use utility functions to create ShaderMaterial and perform computations (rendering between textures)
 * Note that the shaders can have multiple input textures.
 *
 * var myFilter1 = gpuCompute.createShaderMaterial( myFilterFragmentShader1, { theTexture: { value: null } } );
 * var myFilter2 = gpuCompute.createShaderMaterial( myFilterFragmentShader2, { theTexture: { value: null } } );
 *
 * var inputTexture = gpuCompute.createTexture();
 *
 * // Fill in here inputTexture...
 *
 * myFilter1.uniforms.theTexture.value = inputTexture;
 *
 * var myRenderTarget = gpuCompute.createRenderTarget();
 * myFilter2.uniforms.theTexture.value = myRenderTarget.texture;
 *
 * var outputRenderTarget = gpuCompute.createRenderTarget();
 *
 * // Now use the output texture where you want:
 * myMaterial.uniforms.map.value = outputRenderTarget.texture;
 *
 * // And compute each frame, before rendering to screen:
 * gpuCompute.doRenderTarget( myFilter1, myRenderTarget );
 * gpuCompute.doRenderTarget( myFilter2, outputRenderTarget );
 *
 *
 *
 * @param {int} sizeX Computation problem size is always 2d: sizeX * sizeY elements.
 * @param {int} sizeY Computation problem size is always 2d: sizeX * sizeY elements.
 * @param {WebGLRenderer} renderer The renderer
  */

//Like our normal GPU Compute Renderer, but with calculated tangents
//
//NOTE: This is almost like GPU Compute renderer, but it also includes attributes for our tangents
//so we can do multi-pass rendering on our moon.
//
THREE.StarrySkyComputationRenderer = function ( sizeX, sizeY, renderer, computeTangets = false) {

	this.variables = [];

	this.currentTextureIndex = 0;

	var scene = new THREE.Scene();

	var camera = new THREE.Camera();
	camera.position.z = 1;

	var passThruUniforms = {
		passThruTexture: { value: null }
	};

	var passThruShader = createShaderMaterial( getPassThroughFragmentShader(), passThruUniforms );

  let planeGeometry = new THREE.PlaneGeometry( 2, 2 );
  if(computeTangets){
    THREE.BufferGeometryUtils.computeTangents(planeGeometry);
  }
	let mesh = new THREE.Mesh(planeGeometry , passThruShader );
	scene.add( mesh );

  let self = this;
	this.addVariable = function ( variableName, computeFragmentShader, initialValueTexture ) {

		var material = this.createShaderMaterial( computeFragmentShader );

		var variable = {
			name: variableName,
			initialValueTexture: initialValueTexture,
			material: material,
			dependencies: null,
			renderTargets: [],
			wrapS: null,
			wrapT: null,
			minFilter: THREE.NearestFilter,
			magFilter: THREE.NearestFilter
		};

		this.variables.push( variable );

		return variable;

	};

	this.setVariableDependencies = function ( variable, dependencies ) {

		variable.dependencies = dependencies;

	};

	this.init = function () {

		if ( ! renderer.capabilities.isWebGL2 &&
			 ! renderer.extensions.get( "OES_texture_float" ) ) {

			return "No OES_texture_float support for float textures.";

		}

		if ( renderer.capabilities.maxVertexTextures === 0 ) {

			return "No support for vertex shader textures.";

		}

		for ( var i = 0; i < this.variables.length; i ++ ) {

			var variable = this.variables[ i ];

			// Creates rendertargets and initialize them with input texture
			variable.renderTargets[ 0 ] = this.createRenderTarget( sizeX, sizeY, variable.wrapS, variable.wrapT, variable.minFilter, variable.magFilter );
			variable.renderTargets[ 1 ] = this.createRenderTarget( sizeX, sizeY, variable.wrapS, variable.wrapT, variable.minFilter, variable.magFilter );
			this.renderTexture( variable.initialValueTexture, variable.renderTargets[ 0 ] );
			this.renderTexture( variable.initialValueTexture, variable.renderTargets[ 1 ] );

			// Adds dependencies uniforms to the ShaderMaterial
			var material = variable.material;
			var uniforms = material.uniforms;
			if ( variable.dependencies !== null ) {

				for ( var d = 0; d < variable.dependencies.length; d ++ ) {

					var depVar = variable.dependencies[ d ];

					if ( depVar.name !== variable.name ) {

						// Checks if variable exists
						var found = false;
						for ( var j = 0; j < this.variables.length; j ++ ) {

							if ( depVar.name === this.variables[ j ].name ) {

								found = true;
								break;

							}

						}
						if ( ! found ) {

							return "Variable dependency not found. Variable=" + variable.name + ", dependency=" + depVar.name;

						}

					}

					uniforms[ depVar.name ] = { value: null };

					material.fragmentShader = "\nuniform sampler2D " + depVar.name + ";\n" + material.fragmentShader;

				}

			}

		}

		this.currentTextureIndex = 0;

		return null;

	};

	this.compute = function () {

		var currentTextureIndex = this.currentTextureIndex;
		var nextTextureIndex = this.currentTextureIndex === 0 ? 1 : 0;

		for ( var i = 0, il = this.variables.length; i < il; i ++ ) {

			var variable = this.variables[ i ];

			// Sets texture dependencies uniforms
			if ( variable.dependencies !== null ) {

				var uniforms = variable.material.uniforms;
				for ( var d = 0, dl = variable.dependencies.length; d < dl; d ++ ) {

					var depVar = variable.dependencies[ d ];

					uniforms[ depVar.name ].value = depVar.renderTargets[ currentTextureIndex ].texture;

				}

			}

			// Performs the computation for this variable
			this.doRenderTarget( variable.material, variable.renderTargets[ nextTextureIndex ] );

		}

		this.currentTextureIndex = nextTextureIndex;

	};

	this.getCurrentRenderTarget = function ( variable ) {

		return variable.renderTargets[ this.currentTextureIndex ];

	};

	this.getAlternateRenderTarget = function ( variable ) {

		return variable.renderTargets[ this.currentTextureIndex === 0 ? 1 : 0 ];

	};

	function addResolutionDefine( materialShader ) {

		materialShader.defines.resolution = 'vec2( ' + sizeX.toFixed( 1 ) + ', ' + sizeY.toFixed( 1 ) + " )";

	}
	this.addResolutionDefine = addResolutionDefine;


	// The following functions can be used to compute things manually

	function createShaderMaterial( computeFragmentShader, uniforms ) {

		uniforms = uniforms || {};

		var material = new THREE.ShaderMaterial( {
			uniforms: uniforms,
			vertexShader: getPassThroughVertexShader(),
			fragmentShader: computeFragmentShader
		} );

		addResolutionDefine( material );

		return material;

	}

	this.createShaderMaterial = createShaderMaterial;

	this.createRenderTarget = function ( sizeXTexture, sizeYTexture, wrapS, wrapT, minFilter, magFilter ) {

		sizeXTexture = sizeXTexture || sizeX;
		sizeYTexture = sizeYTexture || sizeY;

		wrapS = wrapS || THREE.ClampToEdgeWrapping;
		wrapT = wrapT || THREE.ClampToEdgeWrapping;

		minFilter = minFilter || THREE.NearestFilter;
		magFilter = magFilter || THREE.NearestFilter;

		var renderTarget = new THREE.WebGLRenderTarget( sizeXTexture, sizeYTexture, {
			wrapS: wrapS,
			wrapT: wrapT,
			minFilter: minFilter,
			magFilter: magFilter,
			type: ( /(iPad|iPhone|iPod)/g.test( navigator.userAgent ) ) ? THREE.HalfFloatType : THREE.FloatType,
			stencilBuffer: false,
			depthBuffer: false
		} );

		return renderTarget;

	};

	this.createTexture = function (inData = false) {
    var data
    if(!inData){
		  data = new Float32Array( sizeX * sizeY * 4 );
    }
    else{
      data = inData;
    }
		return new THREE.DataTexture( data, sizeX, sizeY );
	};

	this.renderTexture = function ( input, output ) {

		// Takes a texture, and render out in rendertarget
		// input = Texture
		// output = RenderTarget

		passThruUniforms.passThruTexture.value = input;

		this.doRenderTarget( passThruShader, output );

		passThruUniforms.passThruTexture.value = null;

	};

	this.doRenderTarget = function ( material, output ) {

		var currentRenderTarget = renderer.getRenderTarget();

		mesh.material = material;

		//Using guidance from https://github.com/mrdoob/three.js/issues/18746#issuecomment-591441598
		var currentXrEnabled = renderer.xr.enabled;
		var currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;

		renderer.xr.enabled = false;
		renderer.shadowMap.autoUpdate = false;

		renderer.setRenderTarget( output );
		renderer.clear();

    renderer.render( scene, camera );

		renderer.xr.enabled = currentXrEnabled;
		renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;

		mesh.material = passThruShader;

		renderer.setRenderTarget( currentRenderTarget );
	};

	// Shaders

	function getPassThroughVertexShader() {

		return	"void main()	{\n" +
				"\n" +
				"	gl_Position = vec4( position, 1.0 );\n" +
				"\n" +
				"}\n";

	}

	function getPassThroughFragmentShader() {

		return	"uniform sampler2D passThruTexture;\n" +
				"\n" +
				"void main() {\n" +
				"\n" +
				"	vec2 uv = gl_FragCoord.xy / resolution.xy;\n" +
				"\n" +
				"	gl_FragColor = texture( passThruTexture, uv );\n" +
				"\n" +
				"}\n";

	}

};

//Basic skeleton for the overall namespace of the A-Starry-Sky
StarrySky = {
  skyDirectorRef: null,
  assetPaths: {},
  DefaultData: {},
  LUTlibraries: {},
  Materials: {
    Atmosphere: {},
    Aurora: {},
    Autoexposure: {},
    Clouds: {},
    Fog: {},
    Halos: {},
    Moon: {},
    Postprocessing: {},
    Stars: {},
    Sun: {},
    WorldLighting: {}
  },
  Renderers: {},
  Methods: {
    getSunPosition: () => {return new THREE.Vector3();},
    getMoonPosition: () => {return new THREE.Vector3();},
    getSunRadius: () => {return 0.0;},
    getMoonRadius: () => {return 0.0;},
    getDominantLightColor: () => {return new THREE.Color(0.0, 0.0, 0.0);},
    getDominantLightIntensity: () => {return 0.0;},
    getIsDominantLightSun: () => {return false;},
    getDominantLightDirection: (out) => {return (out || new THREE.Vector3()).set(0.0, 0.0, 0.0);},
    getAmbientLights: () => {return {
      x: null,
      y: null,
      z: null
    }},
    setActiveCamera: (camera) => {
      if(StarrySky.skyDirectorRef !== null){
        StarrySky.skyDirectorRef.camera = camera;
      }
    },
    getActiveCamera: () => {
      if(StarrySky.skyDirectorRef !== null){
        return StarrySky.skyDirectorRef.camera;
      }
      return false;
    }
  }
};

//Collapses a family of same-shape textures into a single sampler2DArray, so that
//N texture units become 1. WebGL2 only guarantees MAX_TEXTURE_IMAGE_UNITS >= 16 and
//our moon pass was asking for 19, which does not link at all on such a device -- there
//is no degraded path, the program simply fails.
//
//Every family is built the same way: render each member into one layer of a
//WebGLArrayRenderTarget. We deliberately avoid composing arrays on the CPU through a
//2D canvas, because getImageData round-trips through premultiplied alpha and the lunar
//diffuse map's alpha channel is the moon's occlusion mask. A GPU blit is exact, and it
//is the same code path a render-target family (our star data LUTs) needs anyway.
//
//Layers may be smaller than the array. A smaller member is rendered at its native size
//into the bottom-left corner of its layer via the viewport, so the member's own shader
//keeps seeing the resolution it was written for. Consumers must then read the array with
//texelFetch and integer indices rather than normalized UVs, since the unused remainder of
//the layer would otherwise be inside the [0, 1] range.
StarrySky.TextureArrayBuilder = (function(){
  //One quad, one camera, one scene, shared by every build. THREE.Camera has identity
  //matrices, so the vertex shader below can write clip space directly.
  let scene = null;
  let camera = null;
  let mesh = null;
  let copyMaterial = null;

  const vertexShader = [
    'void main(){',
    '  gl_Position = vec4(position, 1.0);',
    '}'
  ].join('\n');

  //A 1:1 blit. The source is bound with NearestFilter by the caller, so each destination
  //texel takes exactly one source texel and an 8 bit source round-trips byte-exact
  //through an 8 bit destination.
  const copyFragmentShader = [
    'precision highp float;',
    'uniform sampler2D sourceTexture;',
    'void main(){',
    '  gl_FragColor = texture(sourceTexture, gl_FragCoord.xy / resolution.xy);',
    '}'
  ].join('\n');

  const lazyInitialize = function(){
    if(scene !== null){
      return;
    }
    scene = new THREE.Scene();
    camera = new THREE.Camera();
    mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
    mesh.frustumCulled = false;
    scene.add(mesh);

    copyMaterial = new THREE.ShaderMaterial({
      uniforms: {sourceTexture: {value: null}},
      vertexShader: vertexShader,
      fragmentShader: copyFragmentShader,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false
    });
  };

  return {
    vertexShader: vertexShader,

    //Materials handed to renderLayer must use this vertex shader and must read their
    //destination size from the `resolution` define, exactly as the GPGPU bakes do.
    createMaterial: function(fragmentShader, uniforms){
      lazyInitialize();
      return new THREE.ShaderMaterial({
        uniforms: uniforms === undefined ? {} : uniforms,
        vertexShader: vertexShader,
        fragmentShader: fragmentShader,
        blending: THREE.NoBlending,
        depthTest: false,
        depthWrite: false
      });
    },

    build: function(options){
      const renderTarget = new THREE.WebGLArrayRenderTarget(options.width, options.height, options.layers, {
        wrapS: options.wrapS === undefined ? THREE.ClampToEdgeWrapping : options.wrapS,
        wrapT: options.wrapT === undefined ? THREE.ClampToEdgeWrapping : options.wrapT,
        minFilter: options.minFilter === undefined ? THREE.NearestFilter : options.minFilter,
        magFilter: options.magFilter === undefined ? THREE.NearestFilter : options.magFilter,
        format: options.format === undefined ? THREE.RGBAFormat : options.format,
        type: options.type === undefined ? THREE.UnsignedByteType : options.type,
        colorSpace: options.colorSpace === undefined ? THREE.LinearSRGBColorSpace : options.colorSpace,
        anisotropy: options.anisotropy === undefined ? 1 : options.anisotropy,
        generateMipmaps: options.generateMipmaps === true,
        stencilBuffer: false,
        depthBuffer: false
      });

      //Older and newer three builds disagree about whether generateMipmaps survives the
      //options object, and it has to be true before the first setRenderTarget or the
      //texture gets allocated with a single mip level.
      renderTarget.texture.generateMipmaps = options.generateMipmaps === true;
      renderTarget.texture.anisotropy = options.anisotropy === undefined ? 1 : options.anisotropy;

      return renderTarget;
    },

    //Draws one member into `layerIndex`. `width` and `height` default to the full layer;
    //pass smaller values for a member that only occupies a corner of it.
    renderLayer: function(renderer, arrayRenderTarget, layerIndex, material, width, height){
      lazyInitialize();

      const layerWidth = width === undefined ? arrayRenderTarget.width : width;
      const layerHeight = height === undefined ? arrayRenderTarget.height : height;

      //The member's shader reads its own size from `resolution`, so it has to describe the
      //viewport we are about to set, not the array. A define only reaches the program
      //through a recompile, so one material shared across differently sized layers has to
      //ask for one -- but only when the value actually moved.
      if(material.defines === undefined){
        material.defines = {};
      }
      const resolutionDefine = 'vec2( ' + layerWidth.toFixed(1) + ', ' + layerHeight.toFixed(1) + ' )';
      if(material.defines.resolution !== resolutionDefine){
        material.defines.resolution = resolutionDefine;
        material.needsUpdate = true;
      }

      const previousRenderTarget = renderer.getRenderTarget();
      const previousActiveCubeFace = renderer.getActiveCubeFace();
      const previousActiveMipmapLevel = renderer.getActiveMipmapLevel();
      const previousAutoClear = renderer.autoClear;
      const previousXrEnabled = renderer.xr.enabled;
      const previousShadowAutoUpdate = renderer.shadowMap.autoUpdate;

      renderer.xr.enabled = false;
      renderer.shadowMap.autoUpdate = false;
      //Nothing outside the viewport is ever read, and clearing would only cost us a
      //full-layer wipe per member.
      renderer.autoClear = false;

      mesh.material = material;
      //The viewport rides on the render target, NOT on renderer.setViewport. A bound
      //target takes its viewport from renderTarget.viewport, and that path is not scaled
      //by the device pixel ratio -- setViewport is, so on a retina display it would blow a
      //32x32 member up to 64x64. Binding the target also restores the scissor state from
      //the target itself, so a scissor rect A-Frame left behind cannot clip the blit.
      arrayRenderTarget.viewport.set(0, 0, layerWidth, layerHeight);
      renderer.setRenderTarget(arrayRenderTarget, layerIndex);
      renderer.render(scene, camera);

      //Hand the quad back a real material: a null one would throw if anything else ever
      //walked this scene.
      mesh.material = copyMaterial;
      renderer.autoClear = previousAutoClear;
      renderer.xr.enabled = previousXrEnabled;
      renderer.shadowMap.autoUpdate = previousShadowAutoUpdate;
      renderer.setRenderTarget(previousRenderTarget, previousActiveCubeFace, previousActiveMipmapLevel);
    },

    //Convenience wrapper for an image-backed family: blit each loaded texture into its
    //own layer. The sources are left untouched, so the caller can dispose them.
    copyTextureToLayer: function(renderer, arrayRenderTarget, layerIndex, sourceTexture, width, height){
      lazyInitialize();
      copyMaterial.uniforms.sourceTexture.value = sourceTexture;
      this.renderLayer(renderer, arrayRenderTarget, layerIndex, copyMaterial, width, height);
      copyMaterial.uniforms.sourceTexture.value = null;
    },

    //Call after the last layer is written, and use the texture it hands back.
    //
    //Mipmaps need no help from us: three ends every render() by calling
    //updateRenderTargetMipmap on the bound target, and that resolves its texture target
    //through getTargetType, which answers TEXTURE_2D_ARRAY for an array render target.
    //So each layer render regenerates the whole chain from every layer's level zero, and
    //the pass that follows the last layer is the one that ends up on screen.
    finalize: function(renderer, arrayRenderTarget){
      return arrayRenderTarget.texture;
    }
  };
})();

//This is not your usual file, instead it is a kind of fragment file that contains
//a partial glsl fragment file with functions that are used in multiple locations
StarrySky.Materials.Atmosphere.atmosphereFunctions = {
  partialFragmentShader: function(textureWidth, textureHeight, packingWidth, packingHeight, atmosphericParameters){
    let originalGLSL = [
    '//Based on the work of Oskar Elek',
    '//http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf',
    '//and the thesis from http://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf',
    '//by Gustav Bodare and Edvard Sandberg',

    'const float PI = 3.14159265359;',
    'const float PI_TIMES_FOUR = 12.5663706144;',
    'const float PI_TIMES_TWO = 6.28318530718;',
    'const float PI_OVER_TWO = 1.57079632679;',
    'const float RADIUS_OF_EARTH = $radiusOfEarth;',
    'const float RADIUS_OF_AURORA_BOTTOM = $radiusOfAuroraBottom;',
    'const float RADIUS_OF_AURORA_TOP = $radiusOfAuroraTop;',
    'const float RADIUS_OF_EARTH_SQUARED = $radiusOfEarthSquared;',
    'const float RADIUS_OF_EARTH_PLUS_RADIUS_OF_ATMOSPHERE_SQUARED = $radiusOfEarthPlusRadiusOfAtmospherSquared;',
    'const float RADIUS_ATM_SQUARED_MINUS_RADIUS_EARTH_SQUARED = $radiusAtmosphereSquaredMinusRadiusOfEarthSquared;',
    'const float ATMOSPHERE_HEIGHT = $atmosphereHeight;',
    'const float ATMOSPHERE_HEIGHT_SQUARED = $atmosphereHeightSquared;',
    'const float ONE_OVER_MIE_SCALE_HEIGHT = $oneOverMieScaleHeight;',
    'const float ONE_OVER_RAYLEIGH_SCALE_HEIGHT = $oneOverRayleighScaleHeight;',
    '//Mie extinction coefficient (beta_ext). Single-scattering albedo (0.9 for atmospheric Mie)',
    '//is applied at the LUT bake step, so this is the raw extinction. Reference:',
    '//https://web.archive.org/web/20170215054740/http://www-ljk.imag.fr/Publications/Basilic/com.lmc.publi.PUBLI_Article@11e7cdda2f7_f64b69/article.pdf',
    'const vec3 EARTH_MIE_BETA_EXTINCTION = $mieBeta;',
    'const float ELOK_Z_CONST = 0.97267627755;',
    'const float ONE_OVER_EIGHT_PI = 0.039788735772;',
    'const float ONE_OVER_FOUR_PI = 0.079577471545;',
    'const float THREE_OVER_SIXTEEN_PI = 0.05968310365946075;',
    'const float METERS_TO_KM = 0.001;',

    'const float MIE_G = $mieG;',
    'const float MIE_G_SQUARED = $mieGSquared;',
    'const float MIE_PHASE_FUNCTION_COEFFICIENT = $miePhaseFunctionCoefficient; //(1.5 * (1.0 - MIE_G_SQUARED) / (2.0 + MIE_G_SQUARED))',

    '//8 * (PI^3) *(( (n_air^2) - 1)^2) / (3 * N_atmos * ((lambda_color)^4))',
    '//I actually found the values from the ET Engine by Illation',
    '//https://github.com/Illation/ETEngine',
    '//Far more helpful for determining my mie and rayleigh values',
    'const vec3 RAYLEIGH_BETA = $rayleighBeta;',

    '//As per http://skyrenderer.blogspot.com/2012/10/ozone-absorption.html',
    'const float OZONE_PERCENT_OF_RAYLEIGH = $ozonePercentOfRayleigh;',
    'const vec3 OZONE_BETA = $ozoneBeta;',

    '//',
    '//General methods',
    '//',
    'float fModulo(float a, float b){',
      'return (a - (b * floor(a / b)));',
    '}',

    'vec3 vec3Modulo(vec3 a, vec3 b){',
      'float x = (a.x - (b.x * floor(a.x / b.x)));',
      'float y = (a.y - (b.y * floor(a.y / b.y)));',
      'float z = (a.z - (b.z * floor(a.z / b.z)));',
      'return vec3(x, y, z);',
    '}',

    'vec4 sRGBToLinear( in vec4 value ) {',
    '	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );',
    '}',

    'vec4 LinearTosRGB( in vec4 value ) {',
    '	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );',
    '}',

    '//',
    '//Scattering functions',
    '//',
    'float rayleighPhaseFunction(float cosTheta){',
      'return THREE_OVER_SIXTEEN_PI * (1.0 + cosTheta * cosTheta);',
    '}',

    'float miePhaseFunction(float cosTheta){',
      'float t = 1.0 + MIE_G_SQUARED - 2.0 * MIE_G * cosTheta;',
      'return MIE_PHASE_FUNCTION_COEFFICIENT * ((1.0 + cosTheta * cosTheta) / (t * sqrt(t)));',
    '}',

    '//',
    '//Sphere Collision methods',
    '//',
    'vec2 intersectRaySphere(vec2 rayOrigin, vec2 rayDirection) {',
        'float radius = RADIUS_OF_EARTH + ATMOSPHERE_HEIGHT;',
        'float a = dot(rayDirection, rayDirection);',
        'float b = 2.0 * dot(rayDirection, rayOrigin);',
        'float c = dot(rayOrigin, rayOrigin) - radius * radius;',
        'float discriminate = sqrt(max(0.0, b * b - 4.0 * a * c));',
        'float t0 = (-b - discriminate) /  (2.0 * a);',
        'float t1 = (-b + discriminate) /  (2.0 * a);',
        'vec2 ray0 = rayOrigin + t0 * rayDirection;',
        'vec2 ray1 = rayOrigin + t1 * rayDirection;',

        'if(t1 > t0){',
          'return ray1;',
        '}',
        'return ray0;',
    '}',

    'vec3 intersectRaySphere3D(vec3 rayOrigin, vec3 rayDirection, float radius) {',
        'float a = dot(rayDirection, rayDirection);',
        'float b = 2.0 * dot(rayDirection, rayOrigin);',
        'float c = dot(rayOrigin, rayOrigin) - radius * radius;',
        'float discriminate = sqrt(max(0.0, b * b - 4.0 * a * c));',
        'float t0 = (-b - discriminate) /  (2.0 * a);',
        'float t1 = (-b + discriminate) /  (2.0 * a);',
        'vec3 ray0 = rayOrigin + t0 * rayDirection;',
        'vec3 ray1 = rayOrigin + t1 * rayDirection;',

        'if(dot(rayDirection, ray0) > 0.0){',
          'return ray0;',
        '}',
        'return ray1;',
    '}',

    '//From page 178 of Real Time Collision Detection by Christer Ericson',
    'bool intersectsSphere(vec2 origin, vec2 direction, float radius){',
      '//presume that the sphere is located at the origin (0,0)',
      'bool collides = true;',
      'float b = dot(origin, direction);',
      'float c = dot(origin, origin) - radius * radius;',
      'if(c > 0.0 && b > 0.0){',
        'collides = false;',
      '}',
      'else{',
        'collides = (b * b - c) < 0.0 ? false : true;',
      '}',
      'return collides;',
    '}',

    'bool intersectsSphere3D(vec3 origin, vec3 direction, float radius){',
      '//presume that the sphere is located at the origin (0,0)',
      'bool collides = true;',
      'float b = dot(origin, direction);',
      'float c = dot(origin, origin) - radius * radius;',
      'if(c > 0.0 && b > 0.0){',
        'collides = false;',
      '}',
      'else{',
        'collides = (b * b - c) < 0.0 ? false : true;',
      '}',
      'return collides;',
    '}',

    '//Earth-shadow geometry -- runs the bisection ONCE per (viewDir, lightDir).',
    '//state: 1.0 = full sun (no shadow), 0.0 = full shadow, 0.5 = needs density weighting',
    '//via earthsShadowDensityRatio. This split halves the cost when both Mie and',
    '//Rayleigh need a shadow ratio because only the final exponential differs.',
    '//sunsetHeight / startingHeightKm carry the GEOMETRIC altitudes of the bisection',
    '//endpoints. The previous implementation used sunsetPosition.y - startingTargetPoint.y,',
    '//which is only an altitude difference for vertical view rays -- for any tilted',
    "//view the y-component understates the true radial altitude (the bisection's",
    '//sunsetPosition lies on a sphere of radius R+sunsetHeight regardless of where',
    '//on that sphere it ends up).',
    'struct EarthShadowGeometry {',
      'vec3 startingTargetPoint;',
      'vec3 finalTargetPoint;',
      'vec3 sunsetPosition;',
      'float startingHeightKm;',
      'float sunsetHeight;',
      'float state;',
    '};',

    'EarthShadowGeometry earthsShadowGeometry(vec3 viewDirection, vec3 lightDirection, float startingHeight, float endingHeight){',
      'EarthShadowGeometry g;',
      'g.startingHeightKm = startingHeight;',
      'g.sunsetHeight = endingHeight;',
      'float earthCentricStartingHeight = RADIUS_OF_EARTH + startingHeight + 0.01;',
      'float earthCentricEndingHeight = RADIUS_OF_EARTH + endingHeight;',
      'g.startingTargetPoint = vec3(0.0, earthCentricStartingHeight, 0.0);',
      'g.finalTargetPoint = intersectRaySphere3D(g.startingTargetPoint, viewDirection, earthCentricEndingHeight);',
      'g.sunsetPosition = g.finalTargetPoint;',

      'bool intersection1 = intersectsSphere3D(g.startingTargetPoint, lightDirection, RADIUS_OF_EARTH);',
      'bool intersection2 = intersectsSphere3D(g.finalTargetPoint, lightDirection, RADIUS_OF_EARTH);',

      '//Both ends see the sun -> no shadow.',
      'if(!intersection1 && !intersection2){',
        'g.state = 1.0;',
        'return g;',
      '}',
      "//Neither end sees the sun -> fully in Earth's umbra.",
      'if(intersection1 && intersection2){',
        'g.state = 0.0;',
        'return g;',
      '}',

      '//Otherwise bisect along the view ray to find the terminator height.',
      'float heightDiff = (endingHeight - startingHeight) * 0.5;',
      'float sunsetHeight = endingHeight - heightDiff;',
      'for(int i = 0; i < 8; i++){',
        'g.sunsetPosition = intersectRaySphere3D(g.startingTargetPoint, viewDirection, RADIUS_OF_EARTH + sunsetHeight);',
        'intersection2 = intersectsSphere3D(g.sunsetPosition, lightDirection, RADIUS_OF_EARTH);',
        'heightDiff *= 0.5;',
        'sunsetHeight += intersection2 ? heightDiff : -heightDiff;',
      '}',
      'g.sunsetHeight = sunsetHeight;',
      'g.state = 0.5;',
      'return g;',
    '}',

    '//Fraction of inscattering mass on the view ray that is unshadowed.',
    '//Approximates integral_sunsetH^inf rho(h)dh / integral_startH^inf rho(h)dh ~ exp(-(sunsetH-startH)/H)',
    '//for an exponential atmosphere with scale height H (= 1/scaleHeight). The',
    '//previous form (1 - exp((sunsetY - finalY)*scaleHeight)) returned the wrong',
    '//shape AND used y-coordinates instead of geometric altitude -- its shadow only',
    '//kicked in when sunset reached the very top of the atmosphere, producing a',
    '//narrow ~1 deg band of sharp falloff right before state=0.0 instead of a smooth',
    '//ramp across twilight.',
    'float earthsShadowDensityRatio(EarthShadowGeometry g, float scaleHeight){',
      'if(g.state > 0.99){ return 1.0; }',
      'if(g.state < 0.01){ return 0.0; }',
      'return clamp(exp(-(g.sunsetHeight - g.startingHeightKm) * scaleHeight), 0.0, 1.0);',
    '}',

    '//Backwards-compat wrapper -- single-scaleHeight callers (none in production',
    '//code today, but kept for symmetry).',
    'float earthsShadowIntensity(vec3 viewDirection, vec3 lightDirection, float startingHeight, float endingHeight, float scaleHeight){',
      'EarthShadowGeometry g = earthsShadowGeometry(viewDirection, lightDirection, startingHeight, endingHeight);',
      'return earthsShadowDensityRatio(g, scaleHeight);',
    '}',

    '//solar-zenith angle parameterization methods',
    'float inverseParameterizationOfZToCosOfSourceZenith(float z){',
        'return -(log(1.0 - z * ELOK_Z_CONST) + 0.8) / 2.8;',
    '}',

    'float parameterizationOfCosOfSourceZenithToZ(float cosOfSolarZenithAngle){',
      'return (1.0 - exp(-2.8 * cosOfSolarZenithAngle - 0.8)) / ELOK_Z_CONST;',
    '}',

    '//view-zenith angle parameterization methods',
    'float inverseParameterizationOfXToCosOfViewZenith(float x){',
      'return 2.0 * x - 1.0;',
    '}',

    '//height parameterization methods',
    '//[0, 1]',
    'float parameterizationOfCosOfViewZenithToX(float cosOfTheViewAngle){',
      'return 0.5 * (1.0 + cosOfTheViewAngle);',
    '}',

    '//',
    '//Converts the parameterized y to a radius (r + R_e) between R_e and R_e + 80',
    '//[R_earth, R_earth + 80km]',
    'float inverseParameterizationOfYToRPlusRe(float y){',
      'return sqrt(y * y * RADIUS_ATM_SQUARED_MINUS_RADIUS_EARTH_SQUARED + RADIUS_OF_EARTH_SQUARED);',
    '}',

    '//Converts radius (r + R_e) to a y value between 0 and 1',
    '//Clamped at zero: a radius at ground level can round a hair below the Earth, and the',
    '//square root of a negative number is a NaN texture coordinate.',
    'float parameterizationOfHeightToY(float r){',
      'return sqrt(max(r * r - RADIUS_OF_EARTH_SQUARED, 0.0) / RADIUS_ATM_SQUARED_MINUS_RADIUS_EARTH_SQUARED);',
    '}',

    '//2D-3D texture conversion methods',
    '//All of this stuff is zero-indexed',
    'const float textureWidth = $textureWidth;',
    'const float textureHeight = $textureHeight;',
    'const float packingWidth = $packingWidth;',
    'const float packingHeight = $packingHeight;',

    'vec3 get3DUVFrom2DUV(vec2 uv2){',
      'vec3 uv3;',
      'vec2 parentTextureDimensions = vec2(textureWidth, textureHeight * packingHeight);',
      'vec2 pixelPosition = uv2 * parentTextureDimensions;',
      'float row = floor(pixelPosition.y / textureHeight);',
      'float rowRemainder = pixelPosition.y - row * textureHeight;',
      'uv3.x = pixelPosition.x / textureWidth;',
      'uv3.y = rowRemainder / textureHeight;',
      'uv3.z = row / packingHeight;',

      'return uv3;',
    '}',
    ];

    const mieG = atmosphericParameters.mieDirectionalG;
    const textureDepth = packingWidth * packingHeight;
    const mieGSquared = mieG * mieG;
    // Properly normalized Cornette-Shanks: 3/(8pi) x (1-g^2)/(2+g^2). The 1/(4pi) factor
    // (i.e. the difference between this and the bare 1.5x(1-g^2)/(2+g^2)) used to be
    // partially offset by a ONE_OVER_EIGHT_PIx(1/0.9) factor in the LUT bake; both
    // sides are now consistent. See single-scattering.glsl / kth-inscattering.glsl.
    const miePhaseCoefficient = (3.0 / (8.0 * Math.PI)) * (1.0 - mieGSquared) / (2.0 + mieGSquared);
    const ozBet = atmosphericParameters.ozoneBeta;
    const mieBet = atmosphericParameters.mieBeta;
    const rayBet = atmosphericParameters.rayleighBeta;
    const ozoneBeta = `vec3(${ozBet.red.toFixed(16)}, ${ozBet.green.toFixed(16)}, ${ozBet.blue.toFixed(16)})`;
    const mieBeta = `vec3(${mieBet.red.toFixed(16)}, ${mieBet.green.toFixed(16)}, ${mieBet.blue.toFixed(16)})`;
    const rayleighBeta = `vec3(${rayBet.red.toFixed(16)}, ${rayBet.green.toFixed(16)}, ${rayBet.blue.toFixed(16)})`;

    const atmosphereHeight = atmosphericParameters.atmosphereHeight;
    const atmosphereHeightSquared = atmosphereHeight * atmosphereHeight;
    const radiusOfEarth = atmosphericParameters.radiusOfEarth;
    const radiusOfAuroraBottom = radiusOfEarth + 80.0;
    const radiusOfAuroraTop = radiusOfEarth + 640.0;
    const radiusOfEarthSquared = radiusOfEarth * radiusOfEarth;
    const radiusOfEarthPlusRadiusOfAtmospherSquared = (radiusOfEarth + atmosphereHeight) * (radiusOfEarth + atmosphereHeight);
    const radiusAtmosphereSquaredMinusRadiusOfEarthSquared = radiusOfEarthPlusRadiusOfAtmospherSquared - (radiusOfEarth * radiusOfEarth);
    const oneOverMieScaleHeight = 1.0 / atmosphericParameters.mieScaleHeight;
    const oneOverRayleighScaleHeight = 1.0 / atmosphericParameters.rayleighScaleHeight;

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$textureWidth/g, textureWidth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$textureHeight/g, textureHeight.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$textureDepth/g, textureDepth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$packingWidth/g, packingWidth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$packingHeight/g, packingHeight.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$ozonePercentOfRayleigh/g, atmosphericParameters.ozonePercentOfRayleigh.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$atmosphereHeightSquared/g, atmosphereHeightSquared.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$radiusOfAuroraBottom/g, radiusOfAuroraBottom.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$radiusOfAuroraTop/g, radiusOfAuroraTop.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$radiusOfEarthSquared/g, radiusOfEarthSquared.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$radiusOfEarthPlusRadiusOfAtmospherSquared/g, radiusOfEarthPlusRadiusOfAtmospherSquared.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$radiusAtmosphereSquaredMinusRadiusOfEarthSquared/g, radiusAtmosphereSquaredMinusRadiusOfEarthSquared.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$oneOverMieScaleHeight/g, oneOverMieScaleHeight.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$oneOverRayleighScaleHeight/g, oneOverRayleighScaleHeight.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$radiusOfEarth/g, radiusOfEarth.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$atmosphereHeight/g, atmosphereHeight.toFixed(16));

      updatedGLSL = updatedGLSL.replace(/\$ozoneBeta/g, ozoneBeta);
      updatedGLSL = updatedGLSL.replace(/\$mieBeta/g, mieBeta);
      updatedGLSL = updatedGLSL.replace(/\$rayleighBeta/g, rayleighBeta);

      updatedGLSL = updatedGLSL.replace(/\$mieGSquared/g, mieGSquared.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$miePhaseFunctionCoefficient/g, miePhaseCoefficient.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$mieG/g, mieG.toFixed(16));

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  }
}

StarrySky.Materials.Atmosphere.transmittanceMaterial = {
  uniforms: {},
  fragmentShader: function(numberOfPoints, atmosphereFunctions){
    let originalGLSL = [
    '//Based on the work of Oskar Elek',
    '//http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf',
    '//and the thesis from http://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf',
    '//by Gustav Bodare and Edvard Sandberg',

    '$atmosphericFunctions',

    'void main(){',
      'vec2 uv = gl_FragCoord.xy / resolution.xy;',
      '//Held a metre off the ground. The bottom row of texels is less than a millimetre',
      '//up, which float32 rounds to exactly the radius of the Earth, and from there',
      '//intersectsSphere reports that every ray hits the ground -- the whole row came',
      '//out black. Anything looked up at ground level (the observer, in the cloud march)',
      '//then blended halfway to zero: clouds lost half their light and the fog in front',
      '//of them was only half subtracted, which washed out every distant cloud.',
      'float r = max(inverseParameterizationOfYToRPlusRe(uv.y), RADIUS_OF_EARTH + 0.001);',
      'float h = r - RADIUS_OF_EARTH;',
      'vec2 pA = vec2(0.0, r);',
      'vec2 p = pA;',
      'float cosOfViewZenith = inverseParameterizationOfXToCosOfViewZenith(uv.x);',
      '//sqrt(1.0 - cos(zenith)^2) = sin(zenith), which is the view direction',
      'vec2 cameraDirection = vec2(sqrt(1.0 - cosOfViewZenith * cosOfViewZenith), cosOfViewZenith);',

      '//Check if we intersect the earth. If so, return a transmittance of zero.',
      '//Otherwise, intersect our ray with the atmosphere.',
      'vec2 pB = intersectRaySphere(vec2(0.0, r), cameraDirection);',
      'vec3 transmittance = vec3(0.0);',
      'float distFromPaToPb = 0.0;',
      'bool intersectsEarth = intersectsSphere(p, cameraDirection, RADIUS_OF_EARTH);',
      'if(!intersectsEarth){',
        'distFromPaToPb = distance(pA, pB);',
        'float chunkLength = distFromPaToPb / $numberOfChunks;',
        'vec2 direction = (pB - pA) / distFromPaToPb;',
        'vec2 deltaP = direction * chunkLength;',

        '//Prime our trapezoidal rule',
        'float previousMieDensity = exp(-h * ONE_OVER_MIE_SCALE_HEIGHT);',
        'float previousRayleighDensity = exp(-h * ONE_OVER_RAYLEIGH_SCALE_HEIGHT);',
        '//Tent-shaped ozone profile peaked at 25 km, falling to zero at 10 / 40 km',
        '//(Chappuis-band absorber). 0.56 normalization preserves the vertical-column',
        '//integral of the previous "ozone tracks Rayleigh" approximation, so the',
        '//user-facing OZONE_PERCENT_OF_RAYLEIGH knob still scales appropriately --',
        '//but horizontal twilight rays now correctly pick up the 30 km bulge.',
        'float previousOzoneDensity = max(0.0, 1.0 - abs(h - 25.0) / 15.0) * 0.56;',
        'float totalDensityMie = 0.0;',
        'float totalDensityRayleigh = 0.0;',
        'float totalDensityOzone = 0.0;',

        '//Integrate from Pa to Pb to determine the total transmittance',
        '//Using the trapezoidal rule.',
        'float mieDensity;',
        'float rayleighDensity;',
        'float ozoneDensity;',
        '#pragma unroll',
        'for(int i = 1; i < $numberOfChunksInt; i++){',
          'p += deltaP;',
          'h = length(p) - RADIUS_OF_EARTH;',
          'mieDensity = exp(-h * ONE_OVER_MIE_SCALE_HEIGHT);',
          'rayleighDensity = exp(-h * ONE_OVER_RAYLEIGH_SCALE_HEIGHT);',
          'ozoneDensity = max(0.0, 1.0 - abs(h - 25.0) / 15.0) * 0.56;',
          'totalDensityMie += (previousMieDensity + mieDensity) * chunkLength;',
          'totalDensityRayleigh += (previousRayleighDensity + rayleighDensity) * chunkLength;',
          'totalDensityOzone += (previousOzoneDensity + ozoneDensity) * chunkLength;',

          '//Store our values for the next iteration',
          'previousMieDensity = mieDensity;',
          'previousRayleighDensity = rayleighDensity;',
          'previousOzoneDensity = ozoneDensity;',
        '}',
        'totalDensityMie *= 0.5;',
        'totalDensityRayleigh *= 0.5;',
        'totalDensityOzone *= 0.5;',

        'float integralOfOzoneDensityFunction = totalDensityOzone * OZONE_PERCENT_OF_RAYLEIGH;',
        'transmittance = exp(-1.0 * (totalDensityRayleigh * RAYLEIGH_BETA + totalDensityMie * EARTH_MIE_BETA_EXTINCTION + integralOfOzoneDensityFunction * OZONE_BETA));',
      '}',

      'gl_FragColor = vec4(transmittance, 1.0);',
    '}',
    ];

    let updatedLines = [];
    let numberOfChunks = numberOfPoints - 1;
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$numberOfChunksInt/g, numberOfChunks);
      updatedGLSL = updatedGLSL.replace(/\$numberOfChunks/g, numberOfChunks.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$atmosphericFunctions/g, atmosphereFunctions);

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  }
};

StarrySky.Materials.Atmosphere.singleScatteringMaterial = {
  uniforms: {
    transmittanceTexture: {value: null}
  },
  fragmentShader: function(textureWidth, textureHeight, packingWidth, packingHeight, isRayleigh, atmosphereFunctions, atmosphericParameters){
    const originalGLSL = [
    '//Based on the work of Oskar Elek',
    '//http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf',
    '//and the thesis from http://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf',
    '//by Gustav Bodare and Edvard Sandberg',

    'uniform sampler2D transmittanceTexture;',

    '$atmosphericFunctions',

    'void main(){',
      '//This is actually a packed 3D Texture',
      'vec3 uv = get3DUVFrom2DUV(gl_FragCoord.xy/resolution.xy);',
      'float r = inverseParameterizationOfYToRPlusRe(uv.y);',
      'float h = r - RADIUS_OF_EARTH;',
      'vec2 pA = vec2(0.0, r);',
      'vec2 p = pA;',
      'float cosOfViewZenith = inverseParameterizationOfXToCosOfViewZenith(uv.x);',
      'float cosOfSunZenith = inverseParameterizationOfZToCosOfSourceZenith(uv.z);',
      '//sqrt(1.0 - cos(zenith)^2) = sin(zenith), which is the view direction',
      'vec2 cameraDirection = vec2(sqrt(1.0 - cosOfViewZenith * cosOfViewZenith), cosOfViewZenith);',
      'vec2 sunDirection = vec2(sqrt(1.0 - cosOfSunZenith * cosOfSunZenith), cosOfSunZenith);',
      'float initialSunAngle = atan(sunDirection.x, sunDirection.y);',

      '//Check if we intersect the earth. If so, return a transmittance of zero.',
      '//Otherwise, intersect our ray with the atmosphere.',
      'vec2 pB = intersectRaySphere(pA, cameraDirection);',
      'float distFromPaToPb = distance(pA, pB);',
      'float chunkLength = distFromPaToPb / $numberOfChunks;',
      'vec2 direction = (pB - pA) / distFromPaToPb;',
      'vec2 deltaP = direction * chunkLength;',

      'bool intersectsEarth = intersectsSphere(p, cameraDirection, RADIUS_OF_EARTH);',
      'vec3 totalInscattering = vec3(0.0);',
      'if(!intersectsEarth){',
        '//Prime our trapezoidal rule',
        'float previousMieDensity = exp(-h * ONE_OVER_MIE_SCALE_HEIGHT);',
        'float previousRayleighDensity = exp(-h * ONE_OVER_RAYLEIGH_SCALE_HEIGHT);',
        '//Tent-shaped ozone profile (Chappuis-band absorber). See transmittance.glsl',
        '//for the 0.56 normalization rationale (preserves vertical-column behavior).',
        'float previousOzoneDensity = max(0.0, 1.0 - abs(h - 25.0) / 15.0) * 0.56;',
        'float totalDensityMie = 0.0;',
        'float totalDensityRayleigh = 0.0;',
        'float totalDensityOzone = 0.0;',

        'vec3 transmittancePaToP = vec3(1.0);',
        '//Was better when this was just the initial angle of the sun',
        'vec2 uvt = vec2(parameterizationOfCosOfViewZenithToX(cosOfSunZenith), parameterizationOfHeightToY(r));',
        'vec3 transmittance = transmittancePaToP * texture(transmittanceTexture, uvt).rgb;',

        '#if($isRayleigh)',
          'vec3 previousInscattering = previousRayleighDensity * transmittance;',
        '#else',
          'vec3 previousInscattering = previousMieDensity * transmittance;',
        '#endif',

        '//Integrate from Pa to Pb to determine the total transmittance',
        '//Using the trapezoidal rule.',
        'float mieDensity;',
        'float rayleighDensity;',
        'float ozoneDensity;',
        'float integralOfOzoneDensityFunction;',
        'float r_p;',
        'float sunAngle;',
        'vec3 inscattering;',
        '#pragma unroll',
        'for(int i = 1; i < $numberOfChunksInt; i++){',
          'p += deltaP;',
          'r_p = length(p);',
          'h = r_p - RADIUS_OF_EARTH;',

          '//Only inscatter if this point is outside of the earth',
          '//otherwise it contributes nothing to the final result',
          'if(h > 0.0){',
            'sunAngle = initialSunAngle - atan((p.x - pA.x), p.y + RADIUS_OF_EARTH);',

            '//Iterate our progress through the transmittance along P',
            '//We do this for both mie and rayleigh as we are reffering to the transmittance here',
            'mieDensity = exp(-h * ONE_OVER_MIE_SCALE_HEIGHT);',
            'rayleighDensity = exp(-h * ONE_OVER_RAYLEIGH_SCALE_HEIGHT);',
            'ozoneDensity = max(0.0, 1.0 - abs(h - 25.0) / 15.0) * 0.56;',
            'totalDensityMie += (previousMieDensity + mieDensity) * chunkLength * 0.5;',
            'totalDensityRayleigh += (previousRayleighDensity + rayleighDensity) * chunkLength * 0.5;',
            'totalDensityOzone += (previousOzoneDensity + ozoneDensity) * chunkLength * 0.5;',
            'integralOfOzoneDensityFunction = totalDensityOzone * OZONE_PERCENT_OF_RAYLEIGH;',
            'transmittancePaToP = exp(-1.0 * (totalDensityRayleigh * RAYLEIGH_BETA + totalDensityMie * EARTH_MIE_BETA_EXTINCTION + integralOfOzoneDensityFunction * OZONE_BETA));',

            '//Now that we have the transmittance from Pa to P, get the transmittance from P to Pc',
            '//and combine them to determine the net transmittance',
            'uvt = vec2(parameterizationOfCosOfViewZenithToX(cos(sunAngle)), parameterizationOfHeightToY(r_p));',
            'transmittance = transmittancePaToP * texture(transmittanceTexture, uvt).rgb;',
            '#if($isRayleigh)',
              '//Is Rayleigh Scattering',
              'inscattering = rayleighDensity * transmittance;',
            '#else',
              '//Is Mie Scattering',
              'inscattering = mieDensity * transmittance;',
            '#endif',
            'totalInscattering += (previousInscattering + inscattering) * chunkLength;',

            '//Store our values for the next iteration',
            'previousInscattering = inscattering;',
            'previousMieDensity = mieDensity;',
            'previousRayleighDensity = rayleighDensity;',
            'previousOzoneDensity = ozoneDensity;',
          '}',
        '}',

        '//Note that we ignore intensity until the final render as a multiplicative factor',
        '#if($isRayleigh)',
          'totalInscattering *= RAYLEIGH_BETA;',
        '#else',
          '//beta_sca = beta_ext x single-scattering albedo (0.9 for atmospheric Mie). The phase',
          '//function is now fully 1/(4pi)-normalized in atmosphere-functions.glsl, so the old',
          '//ONE_OVER_EIGHT_PI factor that used to live here is gone.',
          'totalInscattering *= EARTH_MIE_BETA_EXTINCTION * 0.9;',
        '#endif',
      '}',

      'gl_FragColor = vec4(totalInscattering, 1.0);',
    '}',
    ];

    let updatedLines = [];
    const numberOfChunks = atmosphericParameters.numberOfRaySteps - 1;
    const numberOfGatheringChunks = atmosphericParameters.numberOfGatheringSteps - 1;
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$numberOfChunksInt/g, numberOfChunks);
      updatedGLSL = updatedGLSL.replace(/\$numberOfGatheringChunksInt/g, numberOfGatheringChunks);
      updatedGLSL = updatedGLSL.replace(/\$atmosphericFunctions/g, atmosphereFunctions);
      updatedGLSL = updatedGLSL.replace(/\$numberOfChunks/g, numberOfChunks.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$textureWidth/g, textureWidth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$textureHeight/g, textureHeight.toFixed(1));

      //Choose which texture to use
      updatedGLSL = updatedGLSL.replace(/\$isRayleigh/g, isRayleigh ? '1' : '0');

      //Texture depth is packingWidth * packingHeight
      updatedGLSL = updatedGLSL.replace(/\$packingWidth/g, packingWidth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$packingHeight/g, packingHeight.toFixed(1));

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  }
};

StarrySky.Materials.Atmosphere.inscatteringSumMaterial = {
  uniforms: {
    previousInscatteringSum: {'value': null},
    inscatteringTexture : {'value': null},
    isNotFirstIteration: {'value': false}
  },
  fragmentShader: [
    '//Based on the work of Oskar Elek',
    '//http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf',
    '//and the thesis from http://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf',
    '//by Gustav Bodare and Edvard Sandberg',

    'uniform sampler2D inscatteringTexture;',
    'uniform sampler2D previousInscatteringSum;',
    'uniform bool isNotFirstIteration;',

    'void main(){',
      'vec2 uv = gl_FragCoord.xy / resolution.xy;',
      'vec4 kthInscattering = vec4(0.0);',
      'if(isNotFirstIteration){',
        'kthInscattering = texture(previousInscatteringSum, uv);',
      '}',
      'kthInscattering += max(texture(inscatteringTexture, uv), vec4(0.0));',

      'gl_FragColor = vec4(kthInscattering.rgb, 1.0);',
    '}',
  ].join('\n')
};

StarrySky.Materials.Atmosphere.kthInscatteringMaterial = {
  uniforms: {
    transmittanceTexture: {value: null},
    inscatteredLightLUT: {value: null},
  },
  fragmentShader: function(textureWidth, textureHeight, packingWidth, packingHeight, isRayleigh, atmosphereFunctions, atmosphericParameters){
    const originalGLSL = [
    '//Based on the work of Oskar Elek',
    '//http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf',
    '//and the thesis from http://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf',
    '//by Gustav Bodare and Edvard Sandberg',
    'precision highp sampler3D;',

    'uniform sampler3D inscatteredLightLUT;',
    'uniform sampler2D transmittanceTexture;',

    'const float mieGCoefficient = $mieGCoefficient;',

    '$atmosphericFunctions',

    'vec3 gatherInscatteredLight(float r, float sunAngleAtP){',
      'float x;',
      'float y = parameterizationOfHeightToY(r);',
      'float z = parameterizationOfCosOfSourceZenithToZ(sunAngleAtP);',
      'vec3 uv3 = vec3(x, y, z);',
      'vec2 inscatteredUV2;',
      'vec3 gatheredInscatteredIntensity = vec3(0.0);',
      'vec3 transmittanceFromPToPb;',
      'vec3 inscatteredLight;',
      'float theta = 0.0;',
      'float angleBetweenCameraAndIncomingRay;',
      'float phaseValue;',
      'float cosAngle;',
      'float deltaTheta = PI_TIMES_TWO / $numberOfChunks;',
      'float depthInPixels = $textureDepth;',

      '#pragma unroll',
      'for(int i = 1; i < $numberOfGatheringChunksInt; i++){',
        'theta += deltaTheta;',
        'uv3.x = parameterizationOfCosOfViewZenithToX(cos(theta));',

        '//Get our transmittance value',
        'transmittanceFromPToPb = texture(transmittanceTexture, uv3.xy).rgb;',

        '//Get our value from our 3-D Texture',
        'inscatteredLight = texture(inscatteredLightLUT, uv3).rgb;',

        'angleBetweenCameraAndIncomingRay = abs(fModulo(abs(theta - sunAngleAtP), PI_TIMES_TWO)) - PI;',
        'cosAngle = cos(angleBetweenCameraAndIncomingRay);',
        '#if($isRayleigh)',
          'phaseValue = rayleighPhaseFunction(cosAngle);',
        '#else',
          'phaseValue = miePhaseFunction(cosAngle);',
        '#endif',

        'gatheredInscatteredIntensity += inscatteredLight * phaseValue * transmittanceFromPToPb;',
      '}',
      'return gatheredInscatteredIntensity * PI_TIMES_FOUR / $numberOfChunks;',
    '}',

    'void main(){',
      '//This is actually a packed 3D Texture',
      'vec3 uv = get3DUVFrom2DUV(gl_FragCoord.xy/resolution.xy);',
      'float r = inverseParameterizationOfYToRPlusRe(uv.y);',
      'float h = r - RADIUS_OF_EARTH;',
      'vec2 pA = vec2(0.0, r);',
      'vec2 p = pA;',
      'float cosOfViewZenith = inverseParameterizationOfXToCosOfViewZenith(uv.x);',
      'float cosOfSunZenith = inverseParameterizationOfZToCosOfSourceZenith(uv.z);',
      '//sqrt(1.0 - cos(zenith)^2) = sin(zenith), which is the view direction',
      'vec2 cameraDirection = vec2(sqrt(1.0 - cosOfViewZenith * cosOfViewZenith), cosOfViewZenith);',
      'vec2 sunDirection = vec2(sqrt(1.0 - cosOfSunZenith * cosOfSunZenith), cosOfSunZenith);',
      'float initialSunAngle = atan(sunDirection.x, sunDirection.y);',

      '//Check if we intersect the earth. If so, return a transmittance of zero.',
      '//Otherwise, intersect our ray with the atmosphere.',
      'vec2 pB = intersectRaySphere(pA, cameraDirection);',
      'float distFromPaToPb = distance(pA, pB);',
      'float chunkLength = distFromPaToPb / $numberOfChunks;',
      'vec2 deltaP = cameraDirection * chunkLength;',

      'bool intersectsEarth = intersectsSphere(p, cameraDirection, RADIUS_OF_EARTH);',
      'vec3 totalInscattering = vec3(0.0);',
      'if(!intersectsEarth){',
        '//Prime our trapezoidal rule',
        'float previousMieDensity = exp(-h * ONE_OVER_MIE_SCALE_HEIGHT);',
        'float previousRayleighDensity = exp(-h * ONE_OVER_RAYLEIGH_SCALE_HEIGHT);',
        '//Tent-shaped ozone profile (Chappuis-band absorber). See transmittance.glsl',
        '//for the 0.56 normalization rationale.',
        'float previousOzoneDensity = max(0.0, 1.0 - abs(h - 25.0) / 15.0) * 0.56;',
        'float totalDensityMie = 0.0;',
        'float totalDensityRayleigh = 0.0;',
        'float totalDensityOzone = 0.0;',

        'vec3 transmittancePaToP = vec3(1.0);',
        'vec2 uvt = vec2(parameterizationOfCosOfViewZenithToX(cosOfSunZenith), parameterizationOfHeightToY(r));',

        'vec3 gatheringFunction = gatherInscatteredLight(length(p), initialSunAngle);',
        '#if($isRayleigh)',
          'vec3 previousInscattering = gatheringFunction * previousRayleighDensity * transmittancePaToP;',
        '#else',
          'vec3 previousInscattering = gatheringFunction * previousMieDensity * transmittancePaToP;',
        '#endif',

        '//Integrate from Pa to Pb to determine the total transmittance',
        '//Using the trapezoidal rule.',
        'float mieDensity;',
        'float rayleighDensity;',
        'float ozoneDensity;',
        'float integralOfOzoneDensityFunction;',
        'float r_p;',
        'float sunAngle;',
        'vec3 inscattering;',
        '#pragma unroll',
        'for(int i = 1; i < $numberOfChunksInt; i++){',
          'p += deltaP;',
          'r_p = length(p);',
          'h = r_p - RADIUS_OF_EARTH;',
          '//Only inscatter if this point is outside of the earth',
          '//otherwise it contributes nothing to the final result',
          'if(h > 0.0){',
            'sunAngle = initialSunAngle - atan((p.x - pA.x), p.y + RADIUS_OF_EARTH);',

            '//Iterate our progress through the transmittance along P',
            'mieDensity = exp(-h * ONE_OVER_MIE_SCALE_HEIGHT);',
            'rayleighDensity = exp(-h * ONE_OVER_RAYLEIGH_SCALE_HEIGHT);',
            'ozoneDensity = max(0.0, 1.0 - abs(h - 25.0) / 15.0) * 0.56;',
            'totalDensityMie += (previousMieDensity + mieDensity) * chunkLength * 0.5;',
            'totalDensityRayleigh += (previousRayleighDensity + rayleighDensity) * chunkLength * 0.5;',
            'totalDensityOzone += (previousOzoneDensity + ozoneDensity) * chunkLength * 0.5;',
            'integralOfOzoneDensityFunction = totalDensityOzone * OZONE_PERCENT_OF_RAYLEIGH;',
            'transmittancePaToP = exp(-1.0 * (totalDensityRayleigh * RAYLEIGH_BETA + totalDensityMie * EARTH_MIE_BETA_EXTINCTION + integralOfOzoneDensityFunction * OZONE_BETA));',

            '//Now that we have the transmittance from Pa to P, get the transmittance from P to Pc',
            '//and combine them to determine the net transmittance',
            'uvt = vec2(parameterizationOfCosOfViewZenithToX(cos(sunAngle)), parameterizationOfHeightToY(r_p));',
            'gatheringFunction = gatherInscatteredLight(r_p, sunAngle);',
            '#if($isRayleigh)',
              'inscattering = gatheringFunction * rayleighDensity * transmittancePaToP;',
            '#else',
              'inscattering = gatheringFunction * mieDensity * transmittancePaToP;',
            '#endif',
            'totalInscattering += (previousInscattering + inscattering) * chunkLength;',

            '//Store our values for the next iteration',
            'previousInscattering = inscattering;',
            'previousMieDensity = mieDensity;',
            'previousRayleighDensity = rayleighDensity;',
            'previousOzoneDensity = ozoneDensity;',
          '}',
        '}',
        '#if($isRayleigh)',
          'totalInscattering *= RAYLEIGH_BETA;',
        '#else',
          '//beta_sca = beta_ext x single-scattering albedo (0.9 for atmospheric Mie). Matches',
          '//the cleanup in single-scattering.glsl -- phase function is fully normalized so',
          '//no 1/(8pi) factor needed here.',
          'totalInscattering *= EARTH_MIE_BETA_EXTINCTION * 0.9;',
        '#endif',
      '}',

      'gl_FragColor = vec4(totalInscattering, 1.0);',
    '}',
    ];

    let updatedLines = [];
    const numberOfChunks = atmosphericParameters.numberOfRaySteps - 1;
    const numberOfGatheringChunks = atmosphericParameters.numberOfGatheringSteps - 1;
    const textureDepth = packingWidth * packingHeight;
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$numberOfChunksInt/g, numberOfChunks);
      updatedGLSL = updatedGLSL.replace(/\$numberOfGatheringChunksInt/g, numberOfGatheringChunks);
      updatedGLSL = updatedGLSL.replace(/\$atmosphericFunctions/g, atmosphereFunctions);
      updatedGLSL = updatedGLSL.replace(/\$numberOfChunks/g, numberOfChunks.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$mieGCoefficient/g, atmosphericParameters.mieDirectionalG.toFixed(16));

      //Texture constants
      updatedGLSL = updatedGLSL.replace(/\$textureDepth/g, textureDepth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$textureWidth/g, textureWidth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$textureHeight/g, textureHeight.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$packingWidth/g, packingWidth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$packingHeight/g, packingHeight.toFixed(1));


      //Choose which texture to use
      updatedGLSL = updatedGLSL.replace(/\$isRayleigh/g, isRayleigh ? '1' : '0');

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  }
};

StarrySky.Materials.Atmosphere.atmosphereShader = {
  uniforms: function(isSunShader = false, isMoonShader = false, isMeteringShader = false,
  auroraEnabled = false, cloudsEnabled = false, milkyWayEnabled = false, halosEnabled = false){
    let uniforms = {
      uTime: {value: 0.0},
      localSiderealTime: {value: 0.0},
      latitude: {value: 0.0},
      sunPosition: {value: new THREE.Vector3()},
      moonPosition: {value: new THREE.Vector3()},
      moonLightColor: {value: new THREE.Vector3()},
      mieInscatteringSum: {value: new THREE.Data3DTexture()},
      rayleighInscatteringSum: {value: new THREE.Data3DTexture()},
      transmittance: {value: null},
      sunHorizonFade: {value: 1.0},
      moonHorizonFade: {value: 1.0},
      scatteringSunIntensity: {value: 20.0},
      scatteringMoonIntensity: {value: 1.4},
      blueNoiseTexture: {value: null},
      cameraHeight: {value: 0.0}
    }

    //Clouds are marched by CloudRenderer into a direction indexed map; every sky
    //pass just samples it.
    if(cloudsEnabled && !isMeteringShader){
      uniforms.cloudMap = {value: null};
    }

    //The aurora is marched by AuroraRenderer into a direction indexed map too.
    if(auroraEnabled){
      uniforms.auroraMap = {value: null};
    }

    //Pass our specific uniforms in here.
    if(isSunShader){
      uniforms.sunAngularDiameterCos = {value: 1.0};
      uniforms.radiusOfSunPlane = {value: 1.0};
      uniforms.moonRadius = {value: 1.0};
      uniforms.worldMatrix = {value: new THREE.Matrix4()};
      uniforms.solarEclipseMap = {value: null};
      uniforms.cameraPosition = {value: new THREE.Vector3()};
    }
    else if(isMoonShader){
      uniforms.moonExposure = {value: 1.0};
      uniforms.sunRadius = {value: 1.0};
      uniforms.radiusOfMoonPlane = {value: 1.0};
      uniforms.distanceToEarthsShadowSquared = {value: 1.0};
      uniforms.oneOverNormalizedLunarDiameter = {value: 1.0};
      uniforms.worldMatrix = {value: new THREE.Matrix4()};
      uniforms.sunLightDirection = {value: new THREE.Vector3()};
      uniforms.earthsShadowPosition = {value: new THREE.Vector3()};
      uniforms.moonMaps = {value: null};
      uniforms.cameraPosition = {value: new THREE.Vector3()};
      uniforms.earthshineIntensity = {value: 0.0};
      uniforms.eclipseShadowLUT = {value: null};
    }

    if(!isSunShader && !isMeteringShader){
      uniforms.starHashCubemap = {value: null};
      uniforms.starData = {value: null};
      uniforms.starColorMap = {value: null};

      uniforms.mercuryPosition = {value: new THREE.Vector3()};
      uniforms.venusPosition = {value: new THREE.Vector3()};
      uniforms.marsPosition = {value: new THREE.Vector3()};
      uniforms.jupiterPosition = {value: new THREE.Vector3()};
      uniforms.saturnPosition = {value: new THREE.Vector3()};

      uniforms.mercuryBrightness = {value: 0.0};
      uniforms.venusBrightness = {value: 0.0};
      uniforms.marsBrightness = {value: 0.0};
      uniforms.jupiterBrightness = {value: 0.0};
      uniforms.saturnBrightness = {value: 0.0};
    }

    if(!isSunShader){
      uniforms.starsExposure = {value: -4.0};
    }

    if(isMeteringShader){
      uniforms.sunLuminosity = {value: 20.0};
      uniforms.moonLuminosity = {value: 1.4};
    }

    if(milkyWayEnabled && !isMeteringShader){
      uniforms.milkyWayEmissionMap = {value: null};
      uniforms.milkyWayAbsorptionMap = {value: null};
      uniforms.milkyWayIntensity = {value: 0.7};
    }
    //The sky dome and the sun and moon quads all draw halos: the quads re-render the sky
    //and would paint a halo-less patch over the halo behind them. The metering pass is
    //measuring the sky, not decorating it.
    if(halosEnabled && !isMeteringShader){
      uniforms.haloMaps = {value: null};
      uniforms.sunHaloGains = {value: new THREE.Vector3()};
      uniforms.moonHaloGains = {value: new THREE.Vector3()};
    }

    return uniforms;
  },
  vertexShader: [
    'varying vec3 vWorldPosition;',
    'varying vec3 vLocalPosition;',
    'varying vec3 galacticCoordinates;',
    'varying vec2 screenPosition;',
    'uniform float latitude;',
    'uniform float localSiderealTime;',
    'const float northGalaticPoleRightAscension = 3.36601290657539744989;',
    'const float northGalaticPoleDec = 0.473507826066061614219;',
    'const float sinOfNGP = 0.456010959101623894601;',
    'const float cosOfNGP = 0.8899741598379231031239;',
    'const float piTimes2 = 6.283185307179586476925286;',
    'const float piOver2 = 1.5707963267948966192313;',
    'const float threePiOverTwo = 4.712388980384689857693;',
    'const float pi = 3.141592653589793238462;',

    'void main() {',
      'vec4 worldPosition = modelMatrix * vec4(position, 1.0);',
      'vWorldPosition = vec3(-worldPosition.z, -worldPosition.y, -worldPosition.x);',
      'vLocalPosition = normalize(vec3(-position.z, position.y, -position.x));',

      '//Convert coordinate position to RA and DEC',
      'float altitude = piOver2 - acos(vLocalPosition.y);',
      'float azimuth = pi - atan(vLocalPosition.z, vLocalPosition.x);',
      'float declination = asin(sin(latitude) * sin(altitude) - cos(latitude) * cos(altitude) * cos(azimuth));',
      'float hourAngle = atan(sin(azimuth), (cos(azimuth) * sin(latitude) + tan(altitude) * cos(latitude)));',

      '//fmodulo return (a - (b * floor(a / b)));',
      'float a = localSiderealTime - hourAngle;',
      'float rightAscension = a - (piTimes2 * floor(a / piTimes2));',

      '//Convert coordinate position to Galactic Coordinates',
      'float sinOfDec = sin(declination);',
      'float cosOfDec = cos(declination);',
      'float cosOfRaMinusGalacticNGPRa = cos(rightAscension - northGalaticPoleRightAscension);',
      'float galaticLatitude = threePiOverTwo - asin(sinOfNGP * sinOfDec + cosOfNGP * cosOfDec * cosOfRaMinusGalacticNGPRa);',
      'float galaticLongitude = cosOfDec * sin(rightAscension - northGalaticPoleRightAscension);',
      'galaticLongitude = atan(galaticLongitude, cosOfNGP * sinOfDec - sinOfNGP * cosOfDec * cosOfRaMinusGalacticNGPRa) + pi;',
      'galacticCoordinates.x = sin(galaticLatitude) * cos(galaticLongitude);',
      'galacticCoordinates.y = cos(galaticLatitude);',
      'galacticCoordinates.z = sin(galaticLatitude) * sin(galaticLongitude);',

      'vec4 projectionPosition = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
      'vec3 normalizedPosition = projectionPosition.xyz / projectionPosition.w;',
      'screenPosition = vec2(0.5) + 0.5 * normalizedPosition.xy;',
      'gl_Position = projectionPosition;',
    '}',
  ].join('\n'),
  fragmentShader: function(mieG, textureWidth, textureHeight, packingWidth,
  packingHeight, atmosphereFunctions, sunCode = false, moonCode = false,
  meteringCode = false, auroraEnabled = false, cloudsEnabled = false,
  milkyWayEnabled = false, haloAtlas = false){
    //haloAtlas is the atlas layout from SkyHalos.js when halos are on for this pass, else
    //false. Every pass but the metering one draws them.
    const halosEnabled = haloAtlas !== false && meteringCode === false;
    let originalGLSL = [
    'precision highp sampler3D;',
    '//Both of our texture arrays carry data rather than color. The star LUT holds decoded',
    "//galactic coordinates reaching +/-17000, where a half float's spacing is 16, and the moon",
    "//maps feed a normal and two aperture terms. three declares samplers at the renderer's own",
    '//precision, which is highp unless the context asked for less, so this is belt and braces',
    '//-- but a mediump array sampler would quietly wreck both and look merely a little wrong.',
    'precision highp sampler2DArray;',

    'varying vec3 vWorldPosition;',
    'varying vec3 vLocalPosition;',
    'varying vec3 galacticCoordinates;',
    'varying vec2 screenPosition;',

    'uniform float uTime;',
    'uniform vec3 sunPosition;',
    'uniform vec3 moonPosition;',
    'uniform float sunHorizonFade;',
    'uniform float moonHorizonFade;',
    'uniform float scatteringMoonIntensity;',
    'uniform float scatteringSunIntensity;',
    'uniform vec3 moonLightColor;',
    'uniform sampler3D mieInscatteringSum;',
    'uniform sampler3D rayleighInscatteringSum;',
    'uniform sampler2D transmittance;',
    'uniform float cameraHeight;',

    '//If clouds enabled',
    '#if($cloudsEnabled && !$isMeteringPass)',
      'uniform sampler2D cloudMap;',
    '#endif',

    'uniform sampler2D blueNoiseTexture;',

    '#if($auroraEnabled)',
      'uniform sampler2D auroraMap;',
    '#endif',

    '//The halos are drawn by the sky dome and by the sun and moon quads, which re-render the',
    '//sky and would otherwise paint a halo-less patch over the halo behind them.',
    '#if($halosEnabled)',
      '//One sampler2DArray for the whole halo family, so 25 layers cost a single texture unit.',
      'uniform sampler2DArray haloMaps;',
      '//Strength of the (random, plate, column) crystal populations, with the overall halo',
      '//intensity, the ice cloud amount and the brightness scale already folded in.',
      'uniform vec3 sunHaloGains;',
      'uniform vec3 moonHaloGains;',
    '#endif',

    '#if(!$isSunPass && !$isMeteringPass)',
      'uniform samplerCube starHashCubemap;',
      '//The three star tiers differ only in size, so they ride in one array. Their layers are',
      '//sized to the largest tier and the smaller two occupy a corner, which is why every read',
      '//below is a texelFetch on integer star indices rather than a normalized UV.',
      'uniform sampler2DArray starData;',
      'const int DIM_STAR_LAYER = 0;',
      'const int MED_STAR_LAYER = 1;',
      'const int BRIGHT_STAR_LAYER = 2;',
      'uniform sampler2D starColorMap;',

      '#if($milkyWayEnabled)',
        'uniform sampler2D milkyWayEmissionMap;',
        'uniform sampler2D milkyWayAbsorptionMap;',
        'uniform float milkyWayIntensity;',
      '#endif',

      'uniform vec3 mercuryPosition;',
      'uniform vec3 venusPosition;',
      'uniform vec3 marsPosition;',
      'uniform vec3 jupiterPosition;',
      'uniform vec3 saturnPosition;',

      'uniform float mercuryBrightness;',
      'uniform float venusBrightness;',
      'uniform float marsBrightness;',
      'uniform float jupiterBrightness;',
      'uniform float saturnBrightness;',

      'const vec3 mercuryColor = vec3(1.0);',
      'const vec3 venusColor = vec3(0.913, 0.847, 0.772);',
      'const vec3 marsColor = vec3(0.894, 0.509, 0.317);',
      'const vec3 jupiterColor = vec3(0.901, 0.858, 0.780);',
      'const vec3 saturnColor = vec3(0.905, 0.772, 0.494);',
    '#endif',

    'const float piOver2 = 1.5707963267948966192313;',
    'const float piTimes2 = 6.283185307179586476925286;',
    'const float pi = 3.141592653589793238462;',
    'const vec3 intensityVector = vec3(0.2126, 0.7152, 0.0722); // BT.709 luminance weights',

    '#if($isSunPass)',
      'uniform float sunAngularDiameterCos;',
      'uniform float moonRadius;',
      'uniform sampler2D solarEclipseMap;',
      'varying vec2 vUv;',
      'const float sunDiskIntensity = 30.0;',

      '//Solar limb darkening, per RGB band (B/V/R after Hestroffer & Magnan 1998).',
      '//Each channel obeys I(mu)/I_center = ac1 + ac2*mu + 2*ac3*mu^2 and integrates',
      '//to ~1 at the disc center (mu=1). At the limb (mu=0) red retains ~0.59,',
      '//green ~0.47, blue ~0.30 -- the disc reddens toward its edge, complementing',
      '//atmospheric reddening for a richer sunset.',
      'const vec3 ac1 = vec3(0.590, 0.468, 0.300);',
      'const vec3 ac2 = vec3(0.450, 0.671, 0.930);',
      'const vec3 ac3 = vec3(-0.020, -0.069, -0.115);',
    '#elif($isMoonPass)',
      'uniform float starsExposure;',
      'uniform float moonExposure;',
      'uniform float sunRadius;',
      'uniform float distanceToEarthsShadowSquared;',
      'uniform float oneOverNormalizedLunarDiameter;',
      'uniform vec3 earthsShadowPosition;',
      '//Diffuse, normal, roughness, aperture size and aperture orientation are all 512x512,',
      '//share their filtering, and are read at the same UV, so they are one array. Layer order',
      '//is set by AssetManager.buildMoonTextureArray and must match it.',
      'uniform sampler2DArray moonMaps;',
      'const int MOON_DIFFUSE_LAYER = 0;',
      'const int MOON_NORMAL_LAYER = 1;',
      'const int MOON_ROUGHNESS_LAYER = 2;',
      'const int MOON_APERTURE_SIZE_LAYER = 3;',
      'const int MOON_APERTURE_ORIENTATION_LAYER = 4;',
      'uniform float earthshineIntensity;',
      'uniform sampler2D eclipseShadowLUT;',
      'varying vec2 vUv;',

      '//Tangent space lighting',
      'varying vec3 tangentSpaceSunLightDirection;',
      'varying vec3 tangentSpaceViewDirection;',
    '#elif($isMeteringPass)',
      'varying vec2 vUv;',
      'uniform float moonLuminosity;',
      'uniform float sunLuminosity;',
      'uniform float starsExposure;',
    '#else',
      'uniform float starsExposure;',
    '#endif',

    '$atmosphericFunctions',

    '#if(!$isSunPass)',
    '//Star washout constants. They live here rather than with the rest of the star',
    '//settings below because the METERING pass reads them too (main(), the',
    '//#if(!$isSunPass) blocks), and it does not compile the stars-only block.',

    '//Extra washout applied on top of the legacy curve below, in magnitudes of',
    '//limiting stellar magnitude lost per magnitude the sky background brightens.',
    '//',
    '//This only ever ADDS to the original behaviour -- see the max() at the call',
    '//site -- so it is safe to turn. Roughly what it buys in a moonlit sky, over',
    '//and above what the old curve already did:',
    '//    0.0  legacy behaviour exactly     0.7  about +0.5 to +0.9 magnitudes',
    '//    1.0  about +1.5                   1.3  about +3, which is far too much',
    '//',
    '//1.3 was tried and wiped the sky clean: being linear in sky magnitude it',
    '//overtook the legacy curve all the way up to a sky luminance of 0.97, so it',
    '//applied everywhere across night and twilight rather than only where the old',
    '//curve was too gentle. It also stacks with starsExposure, which the state',
    '//engine has already reduced for a bright sky, so the two double up.',
    'const float starSkyWashoutRate = 0.7;',

    '//Value of sunHorizonFade below which the sky is dark enough to let stars',
    '//through untouched. 0.8 corresponds to a solar altitude of about -3.5',
    '//degrees.',
    '//',
    '//Stars have to be pushed out of the daytime sky explicitly. The',
    '//sky-brightness washout gets a midday sky down to a few tenths of a percent',
    '//contrast, which sounds like plenty, but the eye picks a point discontinuity',
    '//out of a smooth gradient at far lower contrast than that -- so a handful of',
    '//the brightest were surviving into full daylight as faint specks.',
    '//',
    '//sunHorizonFade is clamp(3.24 * sin(solar altitude) + 1, 0, 1): it pins at',
    '//1.0 for every sun-above-horizon position and falls to 0 at -18 degrees.',
    '//Keying off the very top of that range keeps this surgical. It engages only',
    '//in the last few degrees before sunrise and after sunset and is fully out of',
    '//the way below that, leaving the rest of twilight to the washout, which is',
    '//driven by real sky luminance and already behaves correctly there.',
    'const float starDaylightCutoffFade = 0.8;',

    '//From http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/',
    'float rand(float x){',
      'float a = 12.9898;',
      'float b = 78.233;',
      'float c = 43758.5453;',
      'float dt= dot(vec2(x, x) ,vec2(a,b));',
      'float sn= mod(dt,3.14);',
      'return fract(sin(sn) * c);',
    '}',

    '//From The Book of Shaders :D',
    '//https://thebookofshaders.com/11/',
    'float noise(float x){',
      'float i = floor(x);',
      'float f = fract(x);',
      'float y = mix(rand(i), rand(i + 1.0), smoothstep(0.0,1.0,f));',

      'return y;',
    '}',
    '#endif',

    '#if(!$isSunPass && !$isMeteringPass)',
      'vec3 getSpectralColor(){',
        'return vec3(1.0);',
      '}',

      'float brownianNoise(float lacunarity, float gain, float initialAmplitude, float initialFrequency, float timeInSeconds){',
        'float amplitude = initialAmplitude;',
        'float frequency = initialFrequency;',

        '// Loop of octaves',
        'float y = 0.0;',
        'float maxAmplitude = initialAmplitude;',
        'for (int i = 0; i < 5; i++) {',
        '	y += amplitude * noise(frequency * timeInSeconds);',
        '	frequency *= lacunarity;',
        '	amplitude *= gain;',
        '}',

        'return y;',
      '}',

      'const float twinkleDust = 0.0010;',

      '//Fractional swing of the scintillation for the faintest stars AT THE ZENITH,',
      '//where the air is thinnest and twinkling is weakest. 0.25 lets such a star',
      '//range roughly 0.75x to 1.25x its mean flux straight overhead, rising with',
      '//airmass to near +/-90% on the horizon. This is the dial for how hard the',
      '//stars twinkle.',
      '//',
      '//It is deliberately keyed to the zenith rather than the horizon. The obvious',
      '//alternative -- scaling by (1 - atmosphericDistance), the slant path as a',
      '//fraction of the HORIZON path -- silently kills the effect, because that',
      '//fraction is only 0.079 straight up for the default 80 km atmosphere over a',
      '//6366.7 km earth. It reaches 1.0 solely in the last degree or so above the',
      '//horizon, so a depth sized against it leaves the entire rest of the sky',
      '//twinkling at about 4%, which reads as no twinkling at all.',
      'const float starScintillationDepth = 0.25;',

      '//Overall star brightness. This knob used to be hidden inside twinkleFactor,',
      '//which quietly multiplied every star by between 1.2x and 5x depending on its',
      '//magnitude and how low it sat. Now that the scintillation is centred on 1.0',
      '//and no longer smuggles in gain, the level lives here where it can actually',
      '//be reasoned about. 1.0 is the honest value; raise it if the field reads too',
      '//dim now that the free brightness is gone.',
      'const float starBrightnessGain = 1.0;',

      "//Exponent on the star's point-spread function, kept separate from the",
      '//magnitude compression below.',
      '//',
      '//The two used to share a single sqrt, which was doing two unrelated jobs at',
      '//once. Compressing the magnitude scale it does about right. Widening the',
      '//profile it does far too much: sqrt of a gaussian is a gaussian sqrt(2)',
      "//wider, and sqrt of the Airy function's r^-3 tail is r^-1.5, which at the",
      '//r=10 cutoff leaves 27x more halo than the profile actually has. That halo,',
      '//not the core, is what reads as a fuzzy dot -- and there are 8192 dim stars',
      '//carrying one each.',
      '//',
      '//Measured radius at 5% of peak, where one screen pixel is about 1.92 r-units',
      '//at a 70 degree field of view:',
      '//    0.5 (the old sqrt) 4.2 px    0.7  2.5 px    1.0 (true Airy) 1.8 px',
      '//The 50% radius barely moves (1.2 px -> 0.9 px) because the core is',
      '//sub-pixel either way, so raising this tightens the halo without costing the',
      '//star its visible centre. 1.0 is physically honest but leaves the core small',
      '//enough to alias, so 0.7 is the compromise.',
      'const float starProfileSharpness = 0.7;',

      '//brownianNoise sums five octaves at gain 0.2, so for a unit initial amplitude',
      '//it spans [0, 1.2496]. Feeding it the reciprocal normalizes the result to',
      '//[0, 1] so it can be centred cleanly below.',
      'const float oneOverBrownianNoiseSum = 0.8002561;',

      '//Atmospheric scintillation.',
      '//',
      '//The noise is centred on zero so a star spends as much time below its mean',
      '//flux as above it. That centring is the whole correction here: brownianNoise',
      '//sums strictly non-negative octaves, so the previous form could only ever',
      '//*brighten* a star. Sampled over a minute of playback it never once dipped',
      '//below 1.0, and averaged 1.2x at the zenith, 2.0x mid-sky and 3.0x at the',
      '//horizon -- which is most of the reason the faint stars read too bright.',
      '//',
      '//The 6 Hz base octave is deliberately left alone. Atmospheric turbulence',
      '//rolls off at a characteristic Greenwood frequency near 7 Hz rather than',
      '//being white noise, and value noise with smoothstep interpolation at 6 Hz is',
      '//already precisely that "frozen flow" model: quantize time into coherence',
      '//cells and ease between them. The slower octaves beneath it supply the',
      '//low-frequency drift real seeing has.',
      '//',
      '//relativeAirmass is the slant path through the atmosphere divided by the',
      '//vertical one: 1.0 at the zenith, about 12.7 at the horizon. magnitudeDepth',
      '//carries the per-star half of the modulation.',
      'float twinkleFactor(vec3 starposition, float relativeAirmass, float magnitudeDepth){',
        'float randSeed = uTime * twinkleDust + (starposition.x + starposition.y + starposition.z) * 10000.0;',

        '//lacunarity, gain, initialAmplitude, initialFrequency',
        'float centeredNoise = 2.0 * brownianNoise(0.5, 0.2, oneOverBrownianNoiseSum, 6.0, randSeed) - 1.0;',

        '//Scintillation deepens with airmass but saturates rather than growing',
        '//linearly, so the square root: a 12.7x airmass buys 3.6x the swing, not',
        '//12.7x, which would have the horizon blinking stars fully out.',
        'float depth = clamp(starScintillationDepth * sqrt(relativeAirmass) * magnitudeDepth, 0.0, 0.95);',

        'return max(1.0 + depth * centeredNoise, 0.0);',
      '}',

      'float colorTwinkleFactor(vec3 starposition){',
        'float randSeed = uTime * 0.0007 + (starposition.x + starposition.y + starposition.z) * 10000.0;',

        '//lacunarity, gain, initialAmplitude, initialFrequency',
        'return 0.7 * (2.0 * noise(randSeed) - 1.0);',
      '}',

      'float fastAiry(float r){',
        '//Variation of Airy Disk approximation from https://www.shadertoy.com/view/tlc3zM to create our stars brightness',
        'float one_over_r_cubed = 1.0 / max(abs(r * r * r), 1e-6);',
        'float gauss_r_over_1_4 = exp(-.5 * (0.71428571428 * r) * (0.71428571428 * r));',
        'return abs(r) < 1.88 ? gauss_r_over_1_4 : abs(r) > 6.0 ? 1.35 * one_over_r_cubed : (gauss_r_over_1_4 + 2.7 * one_over_r_cubed) * 0.5;',
      '}',

      'vec2 getUV2OffsetFromStarColorTemperature(float zCoordinate, float normalizedYPosition, float noise){',
        'float row = clamp(floor(zCoordinate / 4.0), 0.0, 8.0); //range: [0-8]',
        'float col = clamp(zCoordinate - row * 4.0, 0.0, 3.0); //range: [0-3]',

        '//Note: We are still in pixel space, our texture areas are 32 pixels wide',
        '//even though our subtextures are only 30x14 pixels due to 1 pixel padding.',
        'float xOffset = col * 32.0 + 15.0;',
        'float yOffset = row * 16.0 + 1.0;',

        'float xPosition =  xOffset + 13.0 * noise;',
        'float yPosition = yOffset + 15.0 * normalizedYPosition;',

        'return vec2(xPosition / 128.0, yPosition / 128.0);',
      '}',

      'vec3 getStarColor(float temperature, float normalizedYPosition, float noise){',
        '//Convert our temperature to a z-coordinate',
        'float zCoordinate = floor(31.0 * sqrt((temperature - 2000.0) / 15000.0)); // T in [2000K,17000K] -> [0,31]',
        'vec2 uv = getUV2OffsetFromStarColorTemperature(zCoordinate, normalizedYPosition, noise);',

        'vec3 starColor = texture(starColorMap, uv).rgb;',

        '//Interpolate between the 2 colors (ZCoordinateC and zCoordinate are never more then 1 apart)',
        'return starColor;',
      '}',

      'vec3 drawStarLight(vec4 starDatum, vec3 galacticSphericalPosition, vec3 skyPosition, float starAndSkyExposureReduction){',
        '//I hid the temperature inside of the magnitude of the stars equitorial position, as the position vector must be normalized.',
        'float temperature = sqrt(dot(starDatum.xyz, starDatum.xyz));',
        'vec3 normalizedStarPosition = starDatum.xyz / temperature;',

        "//Early out if we're too far away",
        'float approximateDistanceOnSphereStar = distance(galacticSphericalPosition, normalizedStarPosition) * 1700.0;',
        'if(approximateDistanceOnSphereStar > 10.0){',
          'return vec3(0.0);',
        '}',

        '//Get the distance the light ray travels',
        'vec2 skyIntersectionPoint = intersectRaySphere(vec2(0.0, RADIUS_OF_EARTH), normalize(vec2(length(vec2(skyPosition.xz)), skyPosition.y)));',
        'vec2 normalizationIntersectionPoint = intersectRaySphere(vec2(0.0, RADIUS_OF_EARTH), vec2(1.0, 0.0));',
        'float slantPathToEdgeOfSky = distance(vec2(0.0, RADIUS_OF_EARTH), skyIntersectionPoint);',
        'float distanceToEdgeOfSky = clamp((1.0 - slantPathToEdgeOfSky / distance(vec2(0.0, RADIUS_OF_EARTH), normalizationIntersectionPoint)), 0.0, 1.0);',

        '//Relative airmass, straight from the geometry: the slant path over the',
        '//vertical one. 1.0 overhead, about 12.7 on the horizon.',
        'float relativeAirmass = slantPathToEdgeOfSky / ATMOSPHERE_HEIGHT;',

        "//Use the distance to the star to determine it's perceived twinkling",
        'float starBrightness = starBrightnessGain * pow(100.0, (-starDatum.a + min(starAndSkyExposureReduction, 2.7)) * 0.20);',

        '//Modify the intensity and color of this star using approximation of stellar scintillation',
        'vec3 starColor = getStarColor(temperature, distanceToEdgeOfSky, colorTwinkleFactor(normalizedStarPosition));',

        '//Scintillation is very nearly magnitude-independent, so this only tilts the',
        '//depth slightly rather than scaling it.',
        '//',
        '//The scintillation index is a property of the ATMOSPHERE, not of the star:',
        '//every star is an unresolved point, so the same wavefront distortion hits',
        '//them all equally. It is the planets that hold steady, because they are',
        '//resolved discs whose separate points average out. An earlier 0.4 floor',
        '//here had bright stars twinkling 2.4x less than faint ones, which is',
        '//backwards -- Sirius dancing near the horizon is the canonical example of',
        '//the effect, not a counterexample to it. All that survives is a small',
        "//perceptual nod: a star near the eye's threshold visibly blinks out where a",
        '//bright one only shimmers, so the faintest keep a little extra depth.',
        'float magnitudeDepth = mix(0.75, 1.0, pow(smoothstep(-1.5, 6.0, starDatum.a), 1.5));',
        'starBrightness *= twinkleFactor(normalizedStarPosition, relativeAirmass, magnitudeDepth);',

        '//Point spread evaluated separately so it keeps its own falloff. At the',
        "//centre fastAiry is 1.0, so the star's peak is exactly what it was before",
        '//the split -- only the halo tightens.',
        'float starProfile = pow(max(fastAiry(approximateDistanceOnSphereStar), 0.0), starProfileSharpness);',

        'return vec3(sqrt(starBrightness) * starProfile) * pow(starColor, vec3(1.2));',
      '}',

      'vec3 drawPlanetLight(vec3 planetColor, float planetMagnitude, vec3 planetPosition, vec3 skyPosition, float starAndSkyExposureReduction){',
        '//Grab our distance to this planet',
        'float approximateDistanceOnSphereStar = distance(skyPosition, planetPosition) * 1400.0;',

        "//Early out if we're too far away",
        'if(approximateDistanceOnSphereStar > 100.0){',
          'return vec3(0.0);',
        '}',

        "//Use the distance to the star to determine it's perceived twinkling",
        '//Planets can have higher magnitudes, but capping at -1.0 eliminates',
        '//silly glow effects.',
        'float planetBrightness = pow(100.0, (-max(planetMagnitude, -1.0) + starAndSkyExposureReduction) * 0.2);',

        '//Pass this brightness into the fast Airy function to make the star glow',
        'planetBrightness *= max(fastAiry(approximateDistanceOnSphereStar), 0.0);',
        'return sqrt(vec3(planetBrightness)) * planetColor;',
      '}',

      '#if($milkyWayEnabled)',
        '$milkyWayFunctions',
      '#endif',

    '#endif',

    '#if($halosEnabled)',
      '$haloFunctions',
    '#endif',

    '#if($isMoonPass)',
      '//Sample the precomputed Eclipse-Shadow LuT (Schneegans et al. 2025) to get',
      '//the RGB shadow color at this moon-disk pixel. LuT parameterization:',
      '//  u_shadow = phi_sun / (phi_sun + phi_occ)  -- ratio of apparent radii',
      '//  v_shadow = delta / (phi_sun + phi_occ)    -- normalized angle to shadow axis',
      "//phi_sun, phi_occ, and delta are measured *from the moon's surface* (the",
      '//observer position in the shadow). For the Earth-Moon-Sun system these are',
      '//essentially fixed:',
      '//  phi_sun_from_moon ~ R_sun / d_earth_sun       ~ 0.00465 rad',
      '//  phi_occ_from_moon ~ R_earth / d_earth_moon    ~ 0.01657 rad',
      '//  -> phi_sun + phi_occ                          ~ 0.02123 rad (~1.22 deg)',
      '//  -> physical moon angular radius (R_moon/d_em) ~ 0.00452 rad (~0.26 deg)',
      '//',
      '//The project draws the moon at a *cinematic* angular size',
      '//(<sky-moon-angular-diameter>, default 3.15 deg vs the physical ~0.5 deg)',
      '//for visual impact. If we just sampled the LuT at the per-pixel delta from',
      '//antisolar, the shadow would only cover the central ~1.22 deg of the',
      '//inflated cinematic disk -- a tiny bite. To make the cinematic moon show',
      '//a full eclipse the way the *physical* moon would, we map each cinematic-',
      '//disk pixel back to its physical-moon-equivalent position, then look the',
      '//LuT up at that physical delta. The result: when the moon center is in the',
      '//umbra, the entire cinematic disk is dim red; when partially eclipsed, the',
      '//gradient spans the whole cinematic disk; when not eclipsed at all',
      '//(deltaCenter > 1.22 deg), every pixel clamps to v=1 -> (1, 1, 1).',
      'const float U_SHADOW_LUNAR = 0.2193;',
      'const float ECLIPSE_SHADOW_RADIUS_RAD = 0.02123;',
      'const float PHYSICAL_MOON_RADIUS_RAD = 0.00452;',

      'vec3 getLunarEcclipseShadow(vec3 sphericalPosition){',
        '//physicalPerCinematic = physical_moon_radius / cinematic_moon_radius',
        '//                     = PHYSICAL_MOON_RADIUS_RAD / (1 / (2 * oneOverNormalizedLunarDiameter))',
        '//                     = 2 * PHYSICAL_MOON_RADIUS_RAD * oneOverNormalizedLunarDiameter',
        'float physicalPerCinematic = 2.0 * PHYSICAL_MOON_RADIUS_RAD * oneOverNormalizedLunarDiameter;',
        'vec3 scaledPos = normalize(moonPosition + (sphericalPosition - moonPosition) * physicalPerCinematic);',

        'float cosDelta = clamp(dot(scaledPos, earthsShadowPosition), -1.0, 1.0);',
        'float delta = acos(cosDelta);',
        'float vShadow = clamp(delta / ECLIPSE_SHADOW_RADIUS_RAD, 0.0, 1.0);',

        'return texture2D(eclipseShadowLUT, vec2(U_SHADOW_LUNAR, vShadow)).rgb;',
      '}',
    '#endif',

    '#if($auroraEnabled)',
      '//The aurora is marched once per frame by AuroraRenderer into the same',
      '//stereographic map of the sky as the clouds (see aurora-march.glsl), so every',
      '//pass only looks it up. Must match AURORA_MAP_K in aurora-march.glsl and',
      '//AuroraRenderer.js, and CLOUD_MAP_K.',
      'const float AURORA_MAP_K = 1.0723687100246826;',

      '//The map is in units of the luminance of a real moonless sky (22 magnitudes per',
      "//square arcsecond, 1.7e-4 cd/m2), worked out from Rayleighs. This sky's own dark",
      '//floor, the airglow baseline, is far brighter than a real one, so the aurora is',
      '//pinned to it by CONTRAST: a 100kR display stands about a hundred times over the',
      '//night floor, here as it does outside, which is what the eye goes by.',
      '//',
      '//AURORA_ARTISTIC_GAIN is the one knob past the physics, for a scene that wants it',
      '//louder or quieter.',
      'const float AURORA_ARTISTIC_GAIN = 1.0;',
      'vec3 sampleAuroraMap(vec3 direction, float darkSkyLuminance){',
        'if(direction.y <= 0.0){',
          'return vec3(0.0);',
        '}',
        'vec2 uv = 0.5 + 0.5 * direction.xz / ((1.0 + direction.y) * AURORA_MAP_K);',
        'return texture(auroraMap, uv).rgb * (darkSkyLuminance * AURORA_ARTISTIC_GAIN);',
      '}',
    '#endif',

    '//Cloud lookup',
    '#if(!$isMeteringPass && $cloudsEnabled)',
      '//Must match CLOUD_MAP_K in cloud-march.glsl, cloud-resolve.glsl and CloudRenderer.js',
      'const float CLOUD_MAP_K = 1.0723687100246826;',

      '//Stereographic projection from the nadir onto the cloud map. The map holds four',
      '//degrees of guard band below the horizon; past that there are no clouds, and',
      '//the 1 / (1 + y) would run off towards infinity at the nadir.',
      '//',
      '//The map is PREMULTIPLIED -- rgb is cloud light already scaled by opacity -- so',
      '//it composites as sky * (1 - a) + rgb (see cloud-march.glsl for why).',
      'vec4 sampleCloudMap(vec3 direction){',
        'if(direction.y < -0.06){',
          'return vec4(0.0);',
        '}',
        'vec2 uv = 0.5 + 0.5 * direction.xz / ((1.0 + direction.y) * CLOUD_MAP_K);',
        'return texture(cloudMap, uv);',
      '}',
    '#endif',

    'vec3 linearAtmosphericPass(vec3 sourcePosition, vec3 sourceIntensity, vec3 sphericalPosition, sampler3D mieLookupTable, sampler3D rayleighLookupTable, float intensityFader, vec2 uv2OfTransmittance){',
      'float cosOfAngleBetweenCameraPixelAndSource = dot(sourcePosition, sphericalPosition);',
      'float cosOFAngleBetweenZenithAndSource = sourcePosition.y;',
      'vec3 uv3 = vec3(uv2OfTransmittance.x, uv2OfTransmittance.y, parameterizationOfCosOfSourceZenithToZ(cosOFAngleBetweenZenithAndSource));',

      '//Interpolated scattering values',
      'vec3 interpolatedMieScattering = texture(mieLookupTable, uv3).rgb;',
      'vec3 interpolatedRayleighScattering = texture(rayleighLookupTable, uv3).rgb;',
      'vec3 uv3_2 = vec3(parameterizationOfCosOfViewZenithToX(0.0), uv3.y, uv3.z);',
      'vec3 mieShadow = intensityFader * texture(mieLookupTable, uv3_2).rgb;',
      'vec3 rayleighShadow = intensityFader * texture(rayleighLookupTable, uv3_2).rgb;',

      '//Percent of sun visible along the view ray. Geometry (the 8-iteration bisection)',
      '//is computed ONCE -- only the final density weighting differs between Mie and',
      '//Rayleigh, so this halves the per-pixel shadow-test cost for sun + moon.',
      'EarthShadowGeometry shadowGeom = earthsShadowGeometry(sphericalPosition, sourcePosition, 0.0, ATMOSPHERE_HEIGHT);',
      'float percentShadowMie = earthsShadowDensityRatio(shadowGeom, ONE_OVER_MIE_SCALE_HEIGHT);',
      'float percentShadowRayleigh = earthsShadowDensityRatio(shadowGeom, ONE_OVER_RAYLEIGH_SCALE_HEIGHT);',
      '//Clamp shadow result to never exceed the original inscattering - the shadow',
      '//should only ever darken, never brighten (the horizon-sampled mieShadow/rayleighShadow',
      '//can be brighter than the actual view-direction inscattering at high zenith angles)',
      'interpolatedMieScattering = min(mix(mieShadow, interpolatedMieScattering, percentShadowMie), interpolatedMieScattering);',
      'interpolatedRayleighScattering = min(mix(rayleighShadow, interpolatedRayleighScattering, percentShadowRayleigh), interpolatedRayleighScattering);',

      '// Twilight horizon falloff: squared (not cubed) so post-sunset Rayleigh +',
      '// Mie inscattering still glows visibly. Cube was a hack masking that the',
      '// Elek z-parameterization squashes everything when cos(sunZenith) goes',
      '// negative; squaring is closer to physics and the difference is barely',
      '// visible above the horizon.',
      'return intensityFader * intensityFader * sourceIntensity * (miePhaseFunction(cosOfAngleBetweenCameraPixelAndSource) * interpolatedMieScattering + rayleighPhaseFunction(cosOfAngleBetweenCameraPixelAndSource) * interpolatedRayleighScattering);',
    '}',

    '//Tonemapper. SKY_TONEMAPPER must match the const of the same name in',
    '//moon-and-sun-output.glsl (the sun and moon passes tonemap there)',
    '//and FOG_SKY_TONEMAPPER in fog-pars-fragment.glsl (the scene fog).',
    '//  0  AES filmic (Narkowicz fit) -- the old default. Its shoulder starts',
    '//     early, so sunlit cloud tops and their shadow sides get squeezed together.',
    '//  1  Khronos PBR Neutral (default) -- linear up to 0.76, then a soft shoulder that',
    '//     keeps hue, so lit cloud tops stay white and their bases stay dark.',
    '//  2  AgX (Troy Sobotka, minimal fit by bwrensch) -- desaturates the brightest',
    '//     highlights towards white the way film does, rather than skewing their hue.',
    'const int SKY_TONEMAPPER = 1;',

    '//Including this because someone removed this in a future version of THREE. Why?!',
    'vec3 MyAESFilmicToneMapping(vec3 color) {',
      'return clamp((color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14), 0.0, 1.0);',
    '}',

    '//https://github.com/KhronosGroup/ToneMapping/tree/main/PBR_Neutral',
    'vec3 skyPBRNeutralToneMapping(vec3 color) {',
      'const float startCompression = 0.8 - 0.04;',
      'const float desaturation = 0.15;',
      'float x = min(color.r, min(color.g, color.b));',
      'float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;',
      'color -= offset;',
      'float peak = max(color.r, max(color.g, color.b));',
      'if(peak < startCompression){',
        'return color;',
      '}',
      'const float d = 1.0 - startCompression;',
      'float newPeak = 1.0 - d * d / (peak + d - startCompression);',
      'color *= newPeak / peak;',
      'float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);',
      'return mix(color, vec3(newPeak), g);',
    '}',

    '//https://iolite-engine.com/blog_posts/minimal_agx_implementation -- returns linear.',
    'vec3 skyAgXToneMapping(vec3 color) {',
      'const mat3 agxInset = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,',
        '0.0784335999999992, 0.878468636469772, 0.0784336,',
        '0.0792237451477643, 0.0791661274605434, 0.879142973793104);',
      'const mat3 agxOutset = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,',
        '-0.0980208811401368, 1.15190312990417, -0.0980434501171241,',
        '-0.0990297440797205, -0.0989611768448433, 1.15107367264116);',
      'const float minEv = -12.47393;',
      'const float maxEv = 4.026069;',
      'vec3 v = agxInset * max(color, vec3(0.0));',
      'v = (clamp(log2(max(v, vec3(1e-10))), minEv, maxEv) - minEv) / (maxEv - minEv);',
      'vec3 v2 = v * v;',
      'vec3 v4 = v2 * v2;',
      'v = 15.5 * v4 * v2 - 40.14 * v4 * v + 31.96 * v4 - 6.868 * v2 * v + 0.4298 * v2 + 0.1191 * v - 0.00232;',
      'v = agxOutset * v;',
      'return pow(max(v, vec3(0.0)), vec3(2.2));',
    '}',

    '//PBR Neutral maps mid grey (0.18) to 0.14, where AES gives 0.27. This was 1.7 to',
    '//match AES at mid grey, but that was set while a black row in the transmittance',
    '//table halved every cloud; with it fixed, 1.7 pushed sunlit cloud into the',
    '//shoulder. At 1.0 the scene sits a little darker than AES and lit tops keep detail.',
    'const float SKY_NEUTRAL_EXPOSURE = 1.0;',

    '//Neutral has no toe: it only takes the smallest channel down, so a dark saturated',
    '//colour keeps its dominant channel nearly linear, up to 3x brighter than under',
    '//AES, whose toe crushed it. At night that lit the whole scene. So in the dark the',
    '//curve hands back to AES, blending over this range of the brightest channel out.',
    'const float SKY_NEUTRAL_TOE_START = 0.05;',
    'const float SKY_NEUTRAL_TOE_END = 0.25;',

    'vec3 skyToneMap(vec3 color) {',
      'if(SKY_TONEMAPPER == 1){',
        'vec3 neutral = clamp(skyPBRNeutralToneMapping(SKY_NEUTRAL_EXPOSURE * color), 0.0, 1.0);',
        'float toe = smoothstep(SKY_NEUTRAL_TOE_START, SKY_NEUTRAL_TOE_END, max(neutral.r, max(neutral.g, neutral.b)));',
        'return mix(MyAESFilmicToneMapping(color), neutral, toe);',
      '}',
      'if(SKY_TONEMAPPER == 2){',
        'return clamp(skyAgXToneMapping(color), 0.0, 1.0);',
      '}',
      'return MyAESFilmicToneMapping(color);',
    '}',

    'void main(){',

      '#if($isMeteringPass)',
        'float rho = length(vUv.xy);',
        'float height = sqrt(max(0.0, 1.0 - rho * rho));',
        'float phi = piOver2 - atan(height, rho);',
        'float theta = atan(vUv.y, vUv.x);',
        'vec3 sphericalPosition;',
        'sphericalPosition.x = sin(phi) * cos(theta);',
        'sphericalPosition.z = sin(phi) * sin(theta);',
        'sphericalPosition.y = cos(phi);',
        'sphericalPosition = normalize(sphericalPosition);',
      '#else',
        'vec3 sphericalPosition = normalize(vLocalPosition);',
      '#endif',

      '//Get our transmittance for this texel',
      '//Note that for uv2OfTransmittance, I am clamping the cosOfViewAngle',
      '//to avoid edge interpolation in the 2-D texture with a different z',
      'float cosOfViewAngle = sphericalPosition.y;',
      'vec2 uv2OfTransmittance = vec2(parameterizationOfCosOfViewZenithToX(max(cosOfViewAngle, 0.0)), parameterizationOfHeightToY(RADIUS_OF_EARTH + clamp(cameraHeight + vWorldPosition.y * METERS_TO_KM, 0.0, ATMOSPHERE_HEIGHT)));',
      'vec3 transmittanceFade = texture(transmittance, uv2OfTransmittance).rgb;',

      '//In the event that we have a moon shader, we need to block out all astronomical light blocked by the moon',
      '#if($isMoonPass)',
        '//Get our lunar occlusion texel',
        'vec2 offsetUV = clamp(vUv * 4.0 - vec2(1.5), vec2(0.0), vec2(1.0));',
        'vec4 lunarDiffuseTexel = texture(moonMaps, vec3(offsetUV, float(MOON_DIFFUSE_LAYER)));',
        'vec3 lunarDiffuseColor = lunarDiffuseTexel.rgb;',
      '#elif($isSunPass)',
        '//The sun disk is drawn in this frame, so base-sun-partial reads offsetUV for its',
        "//distance from the sun's center. It used to also sample the lunar diffuse map here for",
        '//a lunarMask that nothing ever read, off a uniform SunRenderer never bound -- the',
        '//eclipse silhouette comes from solarEclipseMap instead.',
        'vec2 offsetUV = clamp(vUv * 4.0 - vec2(1.5), vec2(0.0), vec2(1.0));',
      '#endif',

      '//Atmosphere (We multiply the scattering sun intensity by vec3 to convert it to a vector)',
      'vec3 solarAtmosphericPass = linearAtmosphericPass(sunPosition, scatteringSunIntensity * vec3(1.0), sphericalPosition, mieInscatteringSum, rayleighInscatteringSum, sunHorizonFade, uv2OfTransmittance);',
      'vec3 lunarAtmosphericPass = linearAtmosphericPass(moonPosition, scatteringMoonIntensity * moonLightColor, sphericalPosition, mieInscatteringSum, rayleighInscatteringSum, moonHorizonFade, uv2OfTransmittance);',
      '//Night-sky baseline ("airglow") -- moonless desert tail of the spectrum.',
      '//RGB ratio captures atmospheric airglow + zodiacal washout (slightly bluer',
      '//than starlight). Faded with moon presence: a bright moon overwhelms',
      '//airglow for the human eye (loss of dark adaptation), so we dim the',
      '//baseline by up to 50% as the moon climbs above the horizon.',
      'const vec3 SKY_BASELINE = vec3(2E-3, 3.5E-3, 9E-3);',
      'float airglowIntensity = 0.25 * (1.0 - 0.5 * moonHorizonFade);',
      'vec3 baseSkyLighting = airglowIntensity * SKY_BASELINE * transmittanceFade;',

      'vec3 haloLighting = vec3(0.0);',
      '#if($halosEnabled)',
        '//Halos are sunlight (or moonlight) turned by ice crystals high in the sky, so they need',
        '//the body to be lighting that ice. High cirrus stays lit a few degrees after the ground',
        "//has gone dark, so each body's halo fades out between 3 degrees below the horizon and 1",
        "//above. The light also reddens by the transmittance along the body's own direction, so a",
        '//low sun makes a red sundog and a sun on the horizon hardly any.',
        'float haloCosZenithX = parameterizationOfCosOfViewZenithToX(max(sunPosition.y, 0.0));',
        'vec3 sunHaloLight = texture(transmittance, vec2(haloCosZenithX, uv2OfTransmittance.y)).rgb * smoothstep(-0.05, 0.02, sunPosition.y);',
        'vec3 sunHalo = haloLookup(sphericalPosition, sunPosition, sunHaloGains) * sunHaloLight * scatteringSunIntensity * sunHorizonFade;',
        '//Moon halos are close to colourless: the moon is dim enough that the eye is working',
        '//with rods, which cannot see the colour of a halo.',
        'vec3 moonHalo = haloLookup(sphericalPosition, moonPosition, moonHaloGains) * smoothstep(-0.05, 0.02, moonPosition.y) * scatteringMoonIntensity * moonLightColor * moonHorizonFade;',
        'moonHalo = mix(vec3(dot(moonHalo, vec3(0.2126, 0.7152, 0.0722))), moonHalo, 0.25);',
        'haloLighting = (sunHalo + moonHalo) * transmittanceFade * smoothstep(-0.05, 0.05, sphericalPosition.y);',
      '#endif',

      '#if(!$isSunPass)',
        '//Sky background washes stars out. What governs that is the RATIO of the sky',
        '//to a dark moonless one expressed in MAGNITUDES -- the eye gives up roughly',
        '//one magnitude of limiting stellar magnitude for each magnitude the',
        '//background brightens. The previous form subtracted a linear multiple of an',
        '//sRGB-encoded radiance, which is neither of those, and ran far too flat',
        '//through the moonlit and twilight range: a gibbous moon over twilight took',
        '//only 2.7 magnitudes off the limit where it should take nearer 6. That is',
        '//why a moonlit sky still came out carrying a dense field of faint stars.',
        '//',
        '//Two properties worth keeping: on a genuinely moonless night there is no',
        '//sun or moon scatter, the ratio is 1, the log is 0, and the dark-sky star',
        '//field is left bit-for-bit unchanged; and at full daylight the curve lands',
        '//within 0.1 magnitudes of where the old one did.',
        'float skyLuminance = dot(solarAtmosphericPass + lunarAtmosphericPass, intensityVector);',
        'float darkSkyReferenceLuminance = dot(0.25 * SKY_BASELINE, intensityVector);',

        '//0.7525750 is 2.5 * log10(2), turning the log2 into magnitudes.',
        'float skyBrightnessInMagnitudes = 0.7525750 * log2(1.0 + skyLuminance / darkSkyReferenceLuminance);',

        '//Floor the washout at the original curve rather than replacing it. That',
        '//curve grows exponentially in sky magnitude -- too flat under moonlight,',
        '//but correctly brutal by daylight -- so keeping it as a lower bound means',
        '//a bright sky is guaranteed to behave exactly as it always did, and the',
        '//logarithmic term only adds washout down in the dim regime where the old',
        '//one was too gentle.',
        '//',
        '//It also bounds how far the rate above can run away. At 0.7 the log term',
        '//stops winning past a sky luminance near 0.11, so the legacy curve takes',
        '//back over well before daylight no matter how the knob is set. Replacing',
        '//the curve outright, with no such floor, is what emptied the sky.',
        'float legacyWashout = 10.0 * dot(LinearTosRGB(vec4(solarAtmosphericPass + lunarAtmosphericPass, 1.0)).rgb, intensityVector);',
        'float starAndSkyExposureReduction = starsExposure - max(legacyWashout, starSkyWashoutRate * skyBrightnessInMagnitudes);',
      '#endif',

      '//This stuff never shows up near our sun, so we can exclude it',
      '#if(!$isSunPass && !$isMeteringPass)',
        'vec3 galacticLighting = vec3(0.0);',

        '#if($milkyWayEnabled)',
          '//Built out here, not inside the horizon test below: it takes screen-space',
          '//derivatives to pick its mip level, and those are only defined in uniform',
          '//control flow.',
          'MilkyWayLookup milkyWayData = milkyWayLookup(normalize(galacticCoordinates));',
        '#endif',

        'if(vLocalPosition.y >= 0.0){',
          '//Get the stellar starting id data from the galactic cube map',
          'vec3 normalizedGalacticCoordinates = normalize(galacticCoordinates);',
          'vec4 starHashData = texture(starHashCubemap, normalizedGalacticCoordinates);',

          "//The unpacked bits are a star's integer position in its tier, and they always were.",
          '//They used to be divided by one less than the tier width and handed to texture(),',
          '//which under NearestFilter lands on texel i for every i -- so a texelFetch on the',
          '//index itself reads exactly the same texel, and it keeps reading it now that the',
          '//three tiers share layers sized to the largest of them.',

          '//Red',
          'float scaledBits = starHashData.r * 255.0;',
          'float leftBits = floor(scaledBits / 2.0);',
          'float starXIndex = leftBits; //Dim Star',
          'float rightBits = scaledBits - leftBits * 2.0;',

          '//Green',
          'scaledBits = starHashData.g * 255.0;',
          'leftBits = floor(scaledBits / 8.0);',
          'float starYIndex = rightBits + leftBits * 2.0; //Dim Star',
          'rightBits = scaledBits - leftBits * 8.0;',

          '//Add the dim stars lighting',
          'vec4 starDatum = texelFetch(starData, ivec3(int(starXIndex), int(starYIndex), DIM_STAR_LAYER), 0);',
          'galacticLighting = max(drawStarLight(starDatum, normalizedGalacticCoordinates, sphericalPosition, starAndSkyExposureReduction), 0.0);',

          '//Blue',
          'scaledBits = starHashData.b * 255.0;',
          'leftBits = floor(scaledBits / 64.0);',
          'starXIndex = rightBits + leftBits * 8.0; //Medium Star',
          'rightBits = scaledBits - leftBits * 64.0;',
          'leftBits = floor(rightBits / 2.0);',
          'starYIndex = leftBits; //Medium Star',

          '//Add the medium stars lighting',
          'starDatum = texelFetch(starData, ivec3(int(starXIndex), int(starYIndex), MED_STAR_LAYER), 0);',
          'galacticLighting += max(drawStarLight(starDatum, normalizedGalacticCoordinates, sphericalPosition, starAndSkyExposureReduction), 0.0);',

          '//Alpha',
          'scaledBits = starHashData.a * 255.0;',
          'leftBits = floor(scaledBits / 32.0);',
          'starXIndex = leftBits;',
          'rightBits = scaledBits - leftBits * 32.0;',
          'leftBits = floor(rightBits / 4.0);',
          'starYIndex = leftBits;',

          '//Add the bright stars lighting',
          'starDatum = texelFetch(starData, ivec3(int(starXIndex), int(starYIndex), BRIGHT_STAR_LAYER), 0);',
          'galacticLighting += max(drawStarLight(starDatum, normalizedGalacticCoordinates, sphericalPosition, starAndSkyExposureReduction), 0.0);',

          '//Check our distance from each of the four primary planets',
          'galacticLighting += max(drawPlanetLight(mercuryColor, mercuryBrightness, mercuryPosition, sphericalPosition, starAndSkyExposureReduction), 0.0);',
          'galacticLighting += max(drawPlanetLight(venusColor, venusBrightness, venusPosition, sphericalPosition, starAndSkyExposureReduction), 0.0);',
          'galacticLighting += max(drawPlanetLight(marsColor, marsBrightness, marsPosition, sphericalPosition, starAndSkyExposureReduction), 0.0);',
          'galacticLighting += max(drawPlanetLight(jupiterColor, jupiterBrightness, jupiterPosition, sphericalPosition, starAndSkyExposureReduction), 0.0);',
          'galacticLighting += max(drawPlanetLight(saturnColor, saturnBrightness, saturnPosition, sphericalPosition, starAndSkyExposureReduction), 0.0);',

          'galacticLighting = sRGBToLinear(vec4(galacticLighting, 1.0)).rgb;',

          '#if($milkyWayEnabled)',
            '//Converted on its own and added in LINEAR space rather than folded into',
            '//the accumulator above. sRGB->linear is convex, so a diffuse pedestal',
            "//sitting under a star lands that star's own delta on a far steeper part",
            '//of the curve: measured, faint-star wings that used to fade to black',
            '//came back 2x to 5x brighter across the band, turning every star into a',
            '//fuzzy dot. Two independent emitters belong added in radiance anyway.',
            '//',
            '//The band itself is untouched by this move -- wherever there is no star',
            '//under it, converting the sum and summing the conversions are the same',
            '//number. Only the star cross-term goes away, which is the bug.',
            'galacticLighting += sRGBToLinear(vec4(max(drawMilkyWay(milkyWayData, starAndSkyExposureReduction), 0.0), 1.0)).rgb;',
          '#endif',
        '}',
      '#elif($isMeteringPass)',
        'vec3 galacticLighting = vec3(0.0);',
      '#endif',

      'vec3 auroraLighting = vec3(0.0);',
      '#if($auroraEnabled)',
        '//Add aurora lighting if it exists',
        'auroraLighting = sampleAuroraMap(sphericalPosition, darkSkyReferenceLuminance);',
        '//Aurora emits at 100-600 km altitude -- well above the bulk of the',
        '//atmosphere -- so applying the full ground-to-TOA transmittance here is',
        '//technically over-counting Mie attenuation (Mie is low-altitude). In',
        '//practice Mie at the relevant viewing angles is small enough that the',
        '//correct-but-cheaper approximation matches reality to within ~5%.',
        'auroraLighting = auroraLighting * transmittanceFade;',
      '#endif',

      '#if(!$isSunPass)',
        '//Apply the transmittance function to all of our light sources, and take the',
        '//stars, planets and Milky Way out of the sky entirely once the sun is up.',
        'float starDaylightFade = 1.0 - smoothstep(starDaylightCutoffFade, 1.0, sunHorizonFade);',
        'galacticLighting = galacticLighting * transmittanceFade * starDaylightFade;',
      '#endif',

      '//Clouds are marched once per frame into a direction indexed map by',
      '//CloudRenderer (see cloud-march.glsl), so every pass that shows the sky -- this',
      '//dome, the sun and the moon targets, both eyes in VR -- just looks them up.',
      '#if(!$isMeteringPass && $cloudsEnabled)',
        'vec4 cloudLighting = sampleCloudMap(sphericalPosition);',
      '#endif',

      '//Sun and Moon layers',
      '#if($isSunPass)',
        "//The sun quad carries ONLY the sun's own light (disc + bloom). The sky, its",
        '//inscattering, halos and the moon are already drawn by the main sky pass, and the',
        '//quad is added on top of that, so re-rendering them here would double-count the',
        '//sky and plate it over the real one.',
        'vec3 combinedPass = vec3(0.0);',

        '$draw_sun_pass',

        '//Combine the cloud lights',
        '#if($cloudsEnabled)',
          '//Clouds occlude the sun but add no light of their own here (the main pass draws them)',
          'combinedPass = (combinedPass + sunTexel) * (1.0 - cloudLighting.a);',
        '#else',
          'combinedPass = combinedPass + sunTexel;',
        '#endif',

        '//The corona rides in alpha past the bloom stage; clouds still occlude it',
        'float coronaOut = coronaTexel;',
        '#if($cloudsEnabled)',
          'coronaOut *= (1.0 - cloudLighting.a);',
        '#endif',
        '//Leave in linear HDR for bloom - tonemapping happens in the output shader',
      '#elif($isMoonPass)',
        'vec3 combinedPass = lunarAtmosphericPass + solarAtmosphericPass + baseSkyLighting + haloLighting;',
        'vec3 earthsShadow = getLunarEcclipseShadow(sphericalPosition);',

        '$draw_moon_pass',

        '//Now mix in the moon light',
        'combinedPass = mix(combinedPass + galacticLighting, combinedPass + moonTexel, lunarDiffuseTexel.a);',

        '#if($auroraEnabled)',
          'combinedPass = combinedPass + auroraLighting;',
        '#endif',

        '//Combine the cloud lights',
        '#if($cloudsEnabled)',
          'combinedPass = combinedPass * (1.0 - cloudLighting.a) + cloudLighting.rgb;',
        '#endif',

        '//Leave in linear HDR for bloom - tonemapping happens in the output shader',
      '#elif($isMeteringPass)',
        '//Cut this down to the circle of the sky ignoring the galatic lighting',
        'float circularMask = 1.0 - step(1.0, rho);',
        'vec3 combinedPass = (lunarAtmosphericPass + solarAtmosphericPass + galacticLighting + baseSkyLighting) * circularMask;',

        '#if($auroraEnabled)',
          'combinedPass = combinedPass + auroraLighting;',
        '#endif',

        '//Combine the colors together and apply a transformation from the scattering intensity to the moon luminosity',
        'vec3 intensityPassColors = lunarAtmosphericPass * (moonLuminosity / scatteringMoonIntensity) + solarAtmosphericPass * (sunLuminosity / scatteringSunIntensity);',

        '//Get the greyscale color of the sky for the intensity pass verses the r, g and b channels',
        'float intensityPass = (0.3 * intensityPassColors.r + 0.59 * intensityPassColors.g + 0.11 * intensityPassColors.b) * circularMask;',

        '//And bring it back to the normal sRGB afterwards afterwards',
        'combinedPass = LinearTosRGB(vec4(skyToneMap(combinedPass), 1.0)).rgb;',
      '#else',
        '//Regular atmospheric pass',
        '//Halos go in before the clouds, so thick cloud in front of them hides them, as it does',
        '//in the real sky.',
        'vec3 combinedPass = lunarAtmosphericPass + solarAtmosphericPass + galacticLighting + baseSkyLighting + haloLighting;',

        '#if($auroraEnabled)',
          'combinedPass = combinedPass + auroraLighting;',
        '#endif',

        '//Combine the cloud lights',
        '#if($cloudsEnabled)',
          'combinedPass = combinedPass * (1.0 - cloudLighting.a) + cloudLighting.rgb;',
        '#endif',

        '//And bring it back to the normal sRGB afterwards afterwards',
        'combinedPass = LinearTosRGB(vec4(skyToneMap(combinedPass), 1.0)).rgb;',

        '//Now apply the blue noise',
        '//Use golden ratio for quasi-random temporal offset (R2 sequence)',
        'float goldenRatio = 1.61803398875;',
        'float framePhase = fract(uTime * 0.001);',
        'ivec2 temporalOffset = ivec2(',
          '128.0 * fract(framePhase * goldenRatio),',
          '128.0 * fract(framePhase * goldenRatio * goldenRatio)',
        ');',
        'combinedPass += (texelFetch(blueNoiseTexture, (ivec2(gl_FragCoord.xy) + temporalOffset) % 128, 0).rgb - vec3(0.5)) / vec3(128.0);',
      '#endif',

      '#if($isMeteringPass)',
        'gl_FragColor = vec4(combinedPass, intensityPass);',
      '#else',
        '//Triangular Blue Noise Dithering Pass',
        '#if($isSunPass)',
          'gl_FragColor = vec4(combinedPass, coronaOut);',
        '#else',
        'gl_FragColor = vec4(combinedPass, 1.0);',
        '#endif',
      '#endif',
    '}',
    ];

    let mieGSquared = mieG * mieG;
    let miePhaseFunctionCoefficient = (1.5 * (1.0 - mieGSquared) / (2.0 + mieGSquared));
    let textureDepth = packingWidth * packingHeight;

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$atmosphericFunctions/g, atmosphereFunctions);
      updatedGLSL = updatedGLSL.replace(/\$mieG/g, mieG.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$mieGSquared/g, mieGSquared.toFixed(16));
      updatedGLSL = updatedGLSL.replace(/\$miePhaseFunctionCoefficient/g, miePhaseFunctionCoefficient.toFixed(16));

      //Texture constants
      updatedGLSL = updatedGLSL.replace(/\$textureWidth/g, textureWidth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$textureHeight/g, textureHeight.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$packingWidth/g, packingWidth.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$packingHeight/g, packingHeight.toFixed(1));
      updatedGLSL = updatedGLSL.replace(/\$textureDepth/g, textureDepth.toFixed(1));

      //Additional injected code for sun and moon
      if(moonCode !== false){
        updatedGLSL = updatedGLSL.replace(/\$isMoonPass/g, '1');
        updatedGLSL = updatedGLSL.replace(/\$isSunPass/g, '0');
        updatedGLSL = updatedGLSL.replace(/\$draw_sun_pass/g, '');
        updatedGLSL = updatedGLSL.replace(/\$draw_moon_pass/g, moonCode);
        updatedGLSL = updatedGLSL.replace(/\$isMeteringPass/g, '0');
      }
      else if(sunCode !== false){
        updatedGLSL = updatedGLSL.replace(/\$isMoonPass/g, '0');
        updatedGLSL = updatedGLSL.replace(/\$draw_moon_pass/g, '');
        updatedGLSL = updatedGLSL.replace(/\$isSunPass/g, '1');
        updatedGLSL = updatedGLSL.replace(/\$draw_sun_pass/g, sunCode);
        updatedGLSL = updatedGLSL.replace(/\$isMeteringPass/g, '0');
      }
      else if(meteringCode !== false){
        updatedGLSL = updatedGLSL.replace(/\$isMoonPass/g, '0');
        updatedGLSL = updatedGLSL.replace(/\$draw_moon_pass/g, '');
        updatedGLSL = updatedGLSL.replace(/\$isSunPass/g, '0');
        updatedGLSL = updatedGLSL.replace(/\$draw_sun_pass/g, '');
        updatedGLSL = updatedGLSL.replace(/\$isMeteringPass/g, '1');
      }
      else{
        updatedGLSL = updatedGLSL.replace(/\$isMoonPass/g, '0');
        updatedGLSL = updatedGLSL.replace(/\$draw_moon_pass/g, '');
        updatedGLSL = updatedGLSL.replace(/\$isSunPass/g, '0');
        updatedGLSL = updatedGLSL.replace(/\$draw_sun_pass/g, '');
        updatedGLSL = updatedGLSL.replace(/\$isMeteringPass/g, '0');
      }

      if(auroraEnabled){
        updatedGLSL = updatedGLSL.replace(/\$auroraEnabled/g, '1');
      }
      else{
        updatedGLSL = updatedGLSL.replace(/\$auroraEnabled/g, '0');
      }

      if(cloudsEnabled){
        updatedGLSL = updatedGLSL.replace(/\$cloudsEnabled/g, '1');
      }
      else{
        updatedGLSL = updatedGLSL.replace(/\$cloudsEnabled/g, '0');
      }

      //The Milky Way chunk is only injected when it is switched on, so a
      //disabled band costs no samplers and no shader instructions at all.
      if(milkyWayEnabled && !meteringCode){
        updatedGLSL = updatedGLSL.replace(/\$milkyWayEnabled/g, '1');
        updatedGLSL = updatedGLSL.replace(/\$milkyWayFunctions/g, StarrySky.Materials.Stars.milkyWay.partialFragmentShader);
      }
      else{
        updatedGLSL = updatedGLSL.replace(/\$milkyWayEnabled/g, '0');
        updatedGLSL = updatedGLSL.replace(/\$milkyWayFunctions/g, '');
      }

      //Same story for the halos: the chunk and its samplers only exist when they are on.
      if(halosEnabled){
        const haloChunk = StarrySky.Materials.Halos.haloFunctions.partialFragmentShader
          .replace(/\$haloThetaMax/g, (haloAtlas.thetaMaxDegrees * Math.PI / 180.0).toFixed(16))
          .replace(/\$haloElevationStep/g, (haloAtlas.elevationStepDegrees * Math.PI / 180.0).toFixed(16))
          .replace(/\$haloElevationLayers/g, haloAtlas.elevationLayers.toFixed(0));
        updatedGLSL = updatedGLSL.replace(/\$halosEnabled/g, '1');
        updatedGLSL = updatedGLSL.replace(/\$haloFunctions/g, haloChunk);
      }
      else{
        updatedGLSL = updatedGLSL.replace(/\$halosEnabled/g, '0');
        updatedGLSL = updatedGLSL.replace(/\$haloFunctions/g, '');
      }

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  }
}

StarrySky.Materials.Postprocessing.moonAndSunOutput = {
  uniforms: {
    blueNoiseTexture: {type: 't', 'value': null},
    outputImage: {type: 't', 'value': null},
    uTime: {'value': 0.0},
  },
  fragmentShader: [
    'uniform sampler2D blueNoiseTexture;',
    'uniform sampler2D outputImage;',
    'uniform float uTime;',

    'varying vec3 vWorldPosition;',
    'varying vec2 vUv;',
    'const float sqrtOfOneHalf = 0.7071067811865475244008443;',

    '//From http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/',
    'float rand(float x){',
      'float a = 12.9898;',
      'float b = 78.233;',
      'float c = 43758.5453;',
      'float dt= dot(vec2(x, x) ,vec2(a,b));',
      'float sn= mod(dt,3.14);',
      'return fract(sin(sn) * c);',
    '}',

    '//From The Book of Shaders :D',
    '//https://thebookofshaders.com/11/',
    'float noise(float x){',
      'float i = floor(x);',
      'float f = fract(x);',
      'float y = mix(rand(i), rand(i + 1.0), smoothstep(0.0,1.0,f));',

      'return y;',
    '}',

    '//Tonemapper. SKY_TONEMAPPER must match the const of the same name in',
    '//atmosphere-pass.glsl, and FOG_SKY_TONEMAPPER in fog-pars-fragment.glsl.',
    '//  0  AES filmic (Narkowicz fit) -- the old default. Its shoulder starts',
    '//     early, so sunlit cloud tops and their shadow sides get squeezed together.',
    '//  1  Khronos PBR Neutral (default) -- linear up to 0.76, then a soft shoulder that',
    '//     keeps hue, so lit cloud tops stay white and their bases stay dark.',
    '//  2  AgX (Troy Sobotka, minimal fit by bwrensch) -- desaturates the brightest',
    '//     highlights towards white the way film does, rather than skewing their hue.',
    'const int SKY_TONEMAPPER = 1;',

    '//Including this because someone removed this in a future version of THREE. Why?!',
    'vec3 MyAESFilmicToneMapping(vec3 color) {',
      'return clamp((color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14), 0.0, 1.0);',
    '}',

    '//https://github.com/KhronosGroup/ToneMapping/tree/main/PBR_Neutral',
    'vec3 skyPBRNeutralToneMapping(vec3 color) {',
      'const float startCompression = 0.8 - 0.04;',
      'const float desaturation = 0.15;',
      'float x = min(color.r, min(color.g, color.b));',
      'float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;',
      'color -= offset;',
      'float peak = max(color.r, max(color.g, color.b));',
      'if(peak < startCompression){',
        'return color;',
      '}',
      'const float d = 1.0 - startCompression;',
      'float newPeak = 1.0 - d * d / (peak + d - startCompression);',
      'color *= newPeak / peak;',
      'float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);',
      'return mix(color, vec3(newPeak), g);',
    '}',

    '//https://iolite-engine.com/blog_posts/minimal_agx_implementation -- returns linear.',
    'vec3 skyAgXToneMapping(vec3 color) {',
      'const mat3 agxInset = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,',
        '0.0784335999999992, 0.878468636469772, 0.0784336,',
        '0.0792237451477643, 0.0791661274605434, 0.879142973793104);',
      'const mat3 agxOutset = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,',
        '-0.0980208811401368, 1.15190312990417, -0.0980434501171241,',
        '-0.0990297440797205, -0.0989611768448433, 1.15107367264116);',
      'const float minEv = -12.47393;',
      'const float maxEv = 4.026069;',
      'vec3 v = agxInset * max(color, vec3(0.0));',
      'v = (clamp(log2(max(v, vec3(1e-10))), minEv, maxEv) - minEv) / (maxEv - minEv);',
      'vec3 v2 = v * v;',
      'vec3 v4 = v2 * v2;',
      'v = 15.5 * v4 * v2 - 40.14 * v4 * v + 31.96 * v4 - 6.868 * v2 * v + 0.4298 * v2 + 0.1191 * v - 0.00232;',
      'v = agxOutset * v;',
      'return pow(max(v, vec3(0.0)), vec3(2.2));',
    '}',

    '//PBR Neutral maps mid grey (0.18) to 0.14, where AES gives 0.27. This was 1.7 to',
    '//match AES at mid grey, but that was set while a black row in the transmittance',
    '//table halved every cloud; with it fixed, 1.7 pushed sunlit cloud into the',
    '//shoulder. At 1.0 the scene sits a little darker than AES and lit tops keep detail.',
    'const float SKY_NEUTRAL_EXPOSURE = 1.0;',

    '//Neutral has no toe: it only takes the smallest channel down, so a dark saturated',
    '//colour keeps its dominant channel nearly linear, up to 3x brighter than under',
    '//AES, whose toe crushed it. At night that lit the whole scene. So in the dark the',
    '//curve hands back to AES, blending over this range of the brightest channel out.',
    'const float SKY_NEUTRAL_TOE_START = 0.05;',
    'const float SKY_NEUTRAL_TOE_END = 0.25;',

    'vec3 skyToneMap(vec3 color) {',
      'if(SKY_TONEMAPPER == 1){',
        'vec3 neutral = clamp(skyPBRNeutralToneMapping(SKY_NEUTRAL_EXPOSURE * color), 0.0, 1.0);',
        'float toe = smoothstep(SKY_NEUTRAL_TOE_START, SKY_NEUTRAL_TOE_END, max(neutral.r, max(neutral.g, neutral.b)));',
        'return mix(MyAESFilmicToneMapping(color), neutral, toe);',
      '}',
      'if(SKY_TONEMAPPER == 2){',
        'return clamp(skyAgXToneMapping(color), 0.0, 1.0);',
      '}',
      'return MyAESFilmicToneMapping(color);',
    '}',

    'vec3 LinearTosRGB(vec3 value) {',
      'return mix(pow(value, vec3(0.41666)) * 1.055 - vec3(0.055), value * 12.92, vec3(lessThanEqual(value, vec3(0.0031308))));',
    '}',

    'void main(){',
      'float distanceFromCenter = distance(vUv, vec2(0.5));',
      'float falloffDisk = clamp(smoothstep(0.0, 1.0, (sqrtOfOneHalf - min(distanceFromCenter * 2.7 - 0.8, 1.0))), 0.0, 1.0);',
      'vec4 outputTexel = texture(outputImage, vUv);',
      'vec3 combinedPass = outputTexel.rgb;',
      '#ifdef SUN_ADDITIVE',
        '//The corona was carried in alpha so it skips the bloom blur, which would drown it',
        '//in the glare of the disc. Add it back here, still in linear HDR, before tonemapping.',
        'combinedPass += vec3(outputTexel.a);',
      '#endif',
      '#ifdef HDR_INPUT',
        'combinedPass = LinearTosRGB(skyToneMap(combinedPass));',
      '#endif',
    '#ifdef SUN_ADDITIVE',
      "//The sun quad holds only the sun's own light, so it is ADDED to the sky (blend",
      '//One, One) rather than alpha blended over it: the sun can only brighten the sky,',
      '//and the faint bloom tail never plates over it. Colour is premultiplied by the',
      '//edge falloff.',
      'gl_FragColor = vec4(combinedPass * falloffDisk, falloffDisk);',
    '#else',
      'gl_FragColor = vec4(combinedPass, falloffDisk);',
    '#endif',
    '}',
  ].join('\n'),
  vertexShader: [
    'varying vec3 vWorldPosition;',
    'varying vec3 vLocalPosition;',
    'varying vec2 vUv;',

    'void main() {',
      'vec4 worldPosition = modelMatrix * vec4(position, 1.0);',
      'vLocalPosition = normalize(vec3(-position.z, position.y, -position.x));',
      'vWorldPosition = vec3(-worldPosition.z, -worldPosition.y, -worldPosition.x);',
      'vUv = uv;',

      'vec4 projectionPosition = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
      'vec3 normalizedPosition = projectionPosition.xyz / projectionPosition.w;',
      'gl_Position = projectionPosition;',

      '//We offset our sun z-position by 0.01 to avoid Z-Fighting with the back sky plane',
      'gl_Position.z -= 0.01;',
    '}',
  ].join('\n')
};

//This helps
//--------------------------v
//https://threejs.org/docs/#api/en/core/Uniform
StarrySky.Materials.Sun.baseSunPartial = {
  fragmentShader: function(sunAngularDiameter){
    let originalGLSL = [
    '//We enter and leave with additionalPassColor, which we add our sun direct',
    '//lighting to, after it has been attenuated by our transmittance.',

    '//Our sun is located in the middle square of our quad, so that we give our',
    '//solar bloom enough room to expand into without clipping the edge.',
    '//We also fade out our quad towards the edge to reduce the visibility of sharp',
    '//edges.',
    'vec3 sunTexel = vec3(0.0);',
    '//The corona is kept OUT of sunTexel: it is carried in the alpha channel, skips the bloom',
    '//stage and is added back after it in the output shader.',
    'float coronaTexel = 0.0;',
    'if(vLocalPosition.y >= 0.0){',
      'float pixelDistanceFromSun = distance(offsetUV, vec2(0.5));',

      '//From https://github.com/supermedium/superframe/blob/master/components/sun-sky/shaders/fragment.glsl',
      'float sundisk = smoothstep(0.0, 0.1, (0.5 - (pixelDistanceFromSun)));',

      '//Solar limb darkening, per RGB band -- limb reddens because blue darkens',
      '//more than red. ac1/ac2/ac3 are vec3 (B/V/R) declared in the sun-pass',
      '//header. At mu=1 (disc center) all channels equal 1; at mu=0 (limb) we',
      '//keep ~0.59 R / 0.47 G / 0.30 B.',
      'float rOverR = pixelDistanceFromSun / 0.5;',
      'float mu = sqrt(clamp(1.0 - rOverR * rOverR, 0.0, 1.0));',
      'vec3 limbDarkening = ac1 + ac2 * mu + 2.0 * ac3 * mu * mu;',

      '//The chromatic part of limb darkening is only visible when the sun is',
      '//reddened by the atmosphere. At midday the HDR disc clips to white in the',
      '//center while the limb stays orange, which shows up as a ring. Fade the',
      '//colour difference in with atmospheric reddening (blue/red transmittance),',
      '//keeping only the achromatic (green) darkening at midday.',
      'float sunsetAmount = 1.0 - smoothstep(0.35, 0.85, transmittanceFade.b / max(transmittanceFade.r, 0.0001));',
      'sunsetAmount *= sunsetAmount; //keep the chromatic limb off until the sun is properly reddened',
      'limbDarkening = mix(vec3(limbDarkening.g), limbDarkening, sunsetAmount);',

      '//Apply transmittance to our sun disk direct lighting',
      'vec3 normalizedWorldPosition = normalize(vLocalPosition);',
      'vec3 vectorBetweenMoonAndPixel = normalizedWorldPosition - moonPosition;',
      'float distanceBetweenPixelAndMoon = length(vectorBetweenMoonAndPixel);',
      '//The corona/flare texture should only show when the moon is (nearly) covering',
      '//the sun, not behind the sun disc at midday. Gate it by sun-moon separation.',
      'float sunMoonSeparation = distance(sunPosition, moonPosition);',
      'float coronaVisibility = 1.0 - smoothstep(0.1 * moonRadius, 0.8 * moonRadius, sunMoonSeparation);',
      'coronaVisibility *= coronaVisibility;',

      'sunTexel = 3.0 * sundisk * sunDiskIntensity * limbDarkening * transmittanceFade;',
      'coronaTexel = 0.2 * coronaVisibility * texture2D(solarEclipseMap, vUv * 1.9 - vec2(0.45)).r * dot(transmittanceFade, intensityVector);',
      'float moonOcclusion = smoothstep(0.97 * moonRadius, moonRadius, distanceBetweenPixelAndMoon);',
      'sunTexel *= moonOcclusion;',
      'coronaTexel *= moonOcclusion;',
    '}',
    ];

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$sunAngularDiameter/g, sunAngularDiameter.toFixed(5));

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  },
  vertexShader: [
    'uniform float radiusOfSunPlane;',
    'uniform mat4 worldMatrix;',
    'varying vec3 vWorldPosition;',
    'varying vec3 vLocalPosition;',
    'varying vec2 vUv;',

    'void main() {',
      'mat4 worldMatrixIn = worldMatrix;',
      'vec4 worldMatrixTranslation = worldMatrixIn[3];',
      'worldMatrixIn[3] = worldMatrixTranslation - vec4(cameraPosition, 0.0);',
      'vec4 worldPosition = worldMatrixIn * vec4(position * radiusOfSunPlane * 2.0, 1.0);',
      'vWorldPosition = vec3(-worldPosition.z, worldPosition.y, -worldPosition.x);',
      'vLocalPosition = normalize(vWorldPosition.xyz);',
      'worldPosition = worldMatrix * vec4(position * radiusOfSunPlane * 2.0, 1.0);',
      'vWorldPosition = vec3(-worldPosition.z, -worldPosition.y, -worldPosition.x);',

      'vUv = uv;',

      'gl_Position = vec4(position, 1.0);',
    '}',
  ].join('\n'),
}

//This helps
//--------------------------v
//https://threejs.org/docs/#api/en/core/Uniform
StarrySky.Materials.Moon.baseMoonPartial = {
  fragmentShader: function(moonAngularDiameter){
    let originalGLSL = [
    '//We enter and leave with additionalPassColor, which we add our moon direct',
    '//lighting to, after it has been attenuated by our transmittance.',

    '//Calculate the light from the moon. Note that our normal is on a quad, which makes',
    '//transforming our normals really easy, as we just have to transform them by the world matrix.',
    '//and everything should work out. Furthermore, the light direction for the moon should just',
    '//be our sun position in the sky.',
    'vec3 moonTexel = vec3(0.0);',
    'if(vLocalPosition.y >= 0.0){',
      'vec3 texelNormal = normalize(2.0 * texture(moonMaps, vec3(offsetUV, float(MOON_NORMAL_LAYER))).rgb - 1.0);',

      '//Lunar surface roughness from https://sos.noaa.gov/datasets/moon-surface-roughness/',
      'float moonRoughnessTexel = piOver2 - (1.0 - texture(moonMaps, vec3(offsetUV, float(MOON_ROUGHNESS_LAYER))).r);',

      '//Implmentatation of the Ambient Appeture Lighting Equation',
      'float sunArea = pi * sunRadius * sunRadius;',
      'float apertureRadius = acos(1.0 - texture(moonMaps, vec3(offsetUV, float(MOON_APERTURE_SIZE_LAYER))).r);',
      'vec3 apertureOrientation = normalize(2.0 * texture(moonMaps, vec3(offsetUV, float(MOON_APERTURE_ORIENTATION_LAYER))).rgb - 1.0);',
      'float apertureToSunHaversineDistance = acos(dot(apertureOrientation, tangentSpaceSunLightDirection));',

      'float observableSunFraction;',
      'vec3 test = vec3(0.0);',
      'if(apertureToSunHaversineDistance >= (apertureRadius + sunRadius)){',
        'observableSunFraction = 0.0;',
      '}',
      'else if(apertureToSunHaversineDistance <= (apertureRadius - sunRadius)){',
        'observableSunFraction = 1.0;',
      '}',
      'else{',
        'float absOfRpMinusRl = abs(apertureRadius - sunRadius);',
        'observableSunFraction = smoothstep(0.0, 1.0, 1.0 - ((apertureToSunHaversineDistance - absOfRpMinusRl) / (apertureRadius + sunRadius - absOfRpMinusRl)));',
      '}',
      'float omega = (sunRadius - apertureRadius + apertureToSunHaversineDistance) / (2.0 * apertureToSunHaversineDistance);',
      'vec3 bentTangentSpaceSunlightDirection = normalize(mix(tangentSpaceSunLightDirection, apertureOrientation, omega));',

      '//I opt to use the Oren-Nayar model over Hapke-Lommel-Seeliger',
      '//As Oren-Nayar lacks a lunar phase component and is more extensible for',
      '//Additional parameters, I used the following code as a guide',
      '//https://patapom.com/blog/BRDF/MSBRDFEnergyCompensation/#fn:4',
      'float NDotL = max(dot(bentTangentSpaceSunlightDirection, texelNormal), 0.0);',
      'float NDotV = max(dot(tangentSpaceViewDirection, texelNormal), 0.0);',
      'float gamma = dot(tangentSpaceViewDirection - texelNormal * NDotV, bentTangentSpaceSunlightDirection - texelNormal * NDotL);',
      'gamma = gamma / max(1e-6, sqrt(clamp(1.0 - NDotV * NDotV, 0.0, 1.0)) * sqrt(clamp(1.0 - NDotL * NDotL, 0.0, 1.0)));',
      'float roughnessSquared = moonRoughnessTexel * moonRoughnessTexel;',
      'float A = 1.0 - 0.5 * (roughnessSquared / (roughnessSquared + 0.33));',
      'float B = 0.45 * (roughnessSquared / (roughnessSquared + 0.09));',
      'vec2 cos_alpha_beta = NDotV < NDotL ? vec2(NDotV, NDotL) : vec2(NDotL, NDotV);',
      'vec2 sin_alpha_beta = sqrt(clamp(1.0 - cos_alpha_beta * cos_alpha_beta, 0.0, 1.0));',
      'float C = sin_alpha_beta.x * sin_alpha_beta.y / (1e-6 + cos_alpha_beta.y);',

      'moonTexel = 2.0 * observableSunFraction * NDotL * (A + B * max(0.0, gamma) * C) * lunarDiffuseColor * transmittanceFade * earthsShadow;',

      '//Earthshine: bluish Earth-reflected light on the lunar dark side',
      '//(the old-moon-in-the-new-moons-arms effect). Color biased blue from',
      '//the planet albedo plus Rayleigh-tinted atmospheric reflection. Active',
      '//only where direct sunlight is absent (NDotL near 0); attenuated by',
      '//the umbra so a fully eclipsed moon also loses earthshine.',
      'vec3 earthshineTerm = earthshineIntensity * vec3(0.18, 0.30, 0.55) * lunarDiffuseColor * transmittanceFade * earthsShadow;',
      'moonTexel += earthshineTerm * (1.0 - smoothstep(0.0, 0.1, NDotL));',
    '}',
    ];

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$moonAngularDiameter/g, moonAngularDiameter.toFixed(5));

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  },
  vertexShader: [
    'attribute vec4 tangent;',

    'uniform float radiusOfMoonPlane;',
    'uniform mat4 worldMatrix;',
    'uniform vec3 sunLightDirection;',

    'varying vec3 vWorldPosition;',
    'varying vec3 vLocalPosition;',
    'varying vec2 vUv;',
    'varying vec3 tangentSpaceSunLightDirection;',
    'varying vec3 tangentSpaceViewDirection;',

    'varying vec3 galacticCoordinates;',
    'uniform float latitude;',
    'uniform float localSiderealTime;',
    'const float northGalaticPoleRightAscension = 3.36601290657539744989;',
    'const float northGalaticPoleDec = 0.473507826066061614219;',
    'const float sinOfNGP = 0.456010959101623894601;',
    'const float cosOfNGP = 0.8899741598379231031239;',
    'const float piTimes2 = 6.283185307179586476925286;',
    'const float piOver2 = 1.5707963267948966192313;',
    'const float threePiOverTwo = 4.712388980384689857693;',
    'const float pi = 3.141592653589793238462;',

    'void main() {',
      'mat4 worldMatrixIn = worldMatrix;',
      'vec4 worldMatrixTranslation = worldMatrixIn[3];',
      'worldMatrixIn[3] = worldMatrixTranslation - vec4(cameraPosition, 0.0);',
      'vec4 worldPosition = worldMatrixIn * vec4(position * radiusOfMoonPlane * 2.0, 1.0);',
      'vWorldPosition = vec3(-worldPosition.z, worldPosition.y, -worldPosition.x);',
      'vLocalPosition = normalize(vWorldPosition.xyz);',
      'vec3 normalizedWorldPosition = normalize(vWorldPosition);',
      'worldPosition = worldMatrix * vec4(position * radiusOfMoonPlane * 2.0, 1.0);',
      'vWorldPosition = vec3(-worldPosition.z, -worldPosition.y, -worldPosition.x);',

      'vUv = uv;',

      '//Other then our bitangent, all of our other values are already normalized',
      'vec3 bitangent = normalize((tangent.w * cross(normal, tangent.xyz)));',
      'vec3 cameraSpaceTangent = (worldMatrix * vec4(tangent.xyz, 0.0)).xyz;',
      'vec3 b = (worldMatrix * vec4(bitangent.xyz, 0.0)).xyz;',
      'vec3 n = (worldMatrix * vec4(normal.xyz, 0.0)).xyz;',

      '//There is no matrix transpose, so we will do this ourselves',
      'mat3 TBNMatrix = mat3(vec3(cameraSpaceTangent.x, b.x, n.x), vec3(cameraSpaceTangent.y, b.y, n.y), vec3(cameraSpaceTangent.z, b.z, n.z));',
      'tangentSpaceSunLightDirection = normalize(TBNMatrix * sunLightDirection);',
      'tangentSpaceViewDirection = normalize(TBNMatrix * -normalizedWorldPosition);',

      '//Convert coordinate position to RA and DEC',
      'float altitude = piOver2 - acos(vLocalPosition.y);',
      'float azimuth = pi - atan(vLocalPosition.z, vLocalPosition.x);',
      'float declination = asin(sin(latitude) * sin(altitude) - cos(latitude) * cos(altitude) * cos(azimuth));',
      'float hourAngle = atan(sin(azimuth), (cos(azimuth) * sin(latitude) + tan(altitude) * cos(latitude)));',

      '//fmodulo return (a - (b * floor(a / b)));',
      'float a = localSiderealTime - hourAngle;',
      'float rightAscension = a - (piTimes2 * floor(a / piTimes2));',

      '//Convert coordinate position to Galactic Coordinates',
      'float sinOfDec = sin(declination);',
      'float cosOfDec = cos(declination);',
      'float cosOfRaMinusGalacticNGPRa = cos(rightAscension - northGalaticPoleRightAscension);',
      'float galaticLatitude = threePiOverTwo - asin(sinOfNGP * sinOfDec + cosOfNGP * cosOfDec * cosOfRaMinusGalacticNGPRa);',
      'float galaticLongitude = cosOfDec * sin(rightAscension - northGalaticPoleRightAscension);',
      'galaticLongitude = atan(galaticLongitude, cosOfNGP * sinOfDec - sinOfNGP * cosOfDec * cosOfRaMinusGalacticNGPRa) + pi;',
      'galacticCoordinates.x = sin(galaticLatitude) * cos(galaticLongitude);',
      'galacticCoordinates.y = cos(galaticLatitude);',
      'galacticCoordinates.z = sin(galaticLatitude) * sin(galaticLongitude);',

      'gl_Position = vec4(position, 1.0);',
    '}',
  ].join('\n'),
}

//This helps
//--------------------------v
//https://threejs.org/docs/#api/en/core/Uniform
StarrySky.Materials.Stars.starDataMap = {
  uniforms: {
    textureRChannel: {type: 't', 'value': null},
    textureGChannel: {type: 't', 'value': null},
    textureBChannel: {type: 't', 'value': null},
    textureAChannel: {type: 't', 'value': null},
  },
  fragmentShader: [
    'precision highp float;',

    'uniform sampler2D textureRChannel;',
    'uniform sampler2D textureGChannel;',
    'uniform sampler2D textureBChannel;',
    'uniform sampler2D textureAChannel;',

    'float rgba2Float(vec4 rgbaValue, float minValue, float maxValue){',
      'vec4 v = rgbaValue * 255.0;',

      '//First convert this to the unscaled integer values',
      'float scaledIntValue = v.a + 256.0 * (v.b + 256.0 * (v.g + 256.0 * v.r));',

      '//Now scale the float down to the appropriate range',
      'return (scaledIntValue / 4294967295.0) * (maxValue - minValue) + minValue;',
    '}',

    'void main(){',
      'vec2 vUv = gl_FragCoord.xy / resolution.xy;',

      'float r = rgba2Float(texture2D(textureRChannel, vUv), -17000.0, 17000.0);',
      'float g = rgba2Float(texture2D(textureGChannel, vUv), -17000.0, 17000.0);',
      'float b = rgba2Float(texture2D(textureBChannel, vUv), -17000.0, 17000.0);',
      'float a = rgba2Float(texture2D(textureAChannel, vUv), -2.0, 7.0);',

      'gl_FragColor = vec4(r, g, b, a);',
    '}',
  ].join('\n')
}

//This is not your usual file, instead it is a kind of fragment file that contains
//a partial glsl fragment file with the functions that draw the Milky Way. It gets
//injected into atmosphere-pass.glsl at the $milkyWayFunctions token, so it is
//never compiled on its own and has no uniforms of its own -- they are declared
//in atmosphere-pass.glsl and created by the atmosphereShader uniforms factory.
StarrySky.Materials.Stars.milkyWay = {
  partialFragmentShader: [
    '//Draws the diffuse galactic band -- the unresolved starlight of the Milky Way,',
    '//carved by interstellar dust. Two equirectangular textures in galactic',
    '//coordinates: milkyWayEmissionMap (galpy MWPotential2014 line-of-sight density',
    '//integration) and milkyWayAbsorptionMap (SFD-98 dust reddening). Both are',
    '//regeneratable from src/python/milky-way-mapper/.',
    '//',
    '//This chunk is injected into atmosphere-pass.glsl, so every name here is',
    '//prefixed to avoid colliding with the 1200 lines it lands in.',

    '//The maps run galactic longitude DECREASING left to right (l=+180 at the left',
    '//edge, l=0 dead center, l=-180 at the right edge) with the north galactic pole',
    '//on row 0. See src/python/milky-way-mapper/README.md.',
    'const float MILKY_WAY_ONE_OVER_PI = 0.3183098861837907;',
    'const float MILKY_WAY_ONE_OVER_TWO_PI = 0.15915494309189535;',

    '//Longitude of the north celestial pole in galactic coordinates, 122.93192',
    '//degrees. See the derivation in milkyWayGalacticUV below.',
    'const float MILKY_WAY_L_NCP = 2.145566749;',

    '//Reference apparent magnitude the band is exposed at. Feeding this through the',
    '//same Pogson ratio the stars use is what locks the Milky Way to the dim stars:',
    '//it brightens and washes out with them, through every exposure change, with no',
    '//separate fade logic to keep in sync. Lower is brighter.',
    'const float MILKY_WAY_REFERENCE_MAGNITUDE = 5.0;',

    '//Grey-blue of the scotopic (dark-adapted) response -- the band is well below',
    '//the cone threshold, so it reads as a desaturated blue-grey rather than the',
    '//warm 5000K its stars actually emit at. Ratios only; the magnitude comes from',
    '//the exposure above.',
    'const vec3 MILKY_WAY_SCOTOPIC_COLOR = vec3(0.5555555, 0.7777778, 1.0);',

    '//Per-channel dust extinction, split into a physical part and a tuning part.',
    '//',
    '//The ratios come from the standard interstellar extinction curve: relative to',
    '//E(B-V), A_B is about 4.1, A_V about 3.1 and A_R about 2.3, which normalized',
    '//to V gives the vector below. Blue is extinguished hardest, so dust lanes do',
    '//not just darken, they warm -- which is what makes the Great Rift read as dust',
    '//rather than as a hole cut in the band.',
    'const vec3 MILKY_WAY_EXTINCTION_RATIO = vec3(0.742, 1.0, 1.323);',

    '//Overall optical depth. This one is a tuning constant, not a physical one: the',
    '//absorption map stores a log-normalized value rather than true E(B-V), so',
    '//there is no principled conversion. Measured over the band (emission > 0.35,',
    '//3.8% of the sky, median stored absorption 0.53) a strength of 0.75 keeps the',
    '//band blue-grey at a red-to-blue ratio near 0.69 while still swinging the',
    '//saturated lanes warm by about 1.5x. At 2.0 -- the value implied by the',
    '//upstream shader -- the median dust washes the color out to a near-neutral',
    '//0.90 and the scotopic tint stops reading at all.',
    'const float MILKY_WAY_EXTINCTION_STRENGTH = 0.75;',

    '//Recovers true galactic (l, b) from the galacticCoordinates varying and turns',
    '//it into a texture lookup.',
    '//',
    '//The varying is not built with the standard formula. vertex.glsl computes an',
    '//atan2 term without the leading l_NCP term, so what it carries is',
    '//',
    '//  gc = (cos(b) * cos(A), -sin(b), cos(b) * sin(A))   where A = l_NCP - l',
    '//',
    '//That mirrored frame is self-consistent for the star cubemap, which was baked',
    '//with the same formula, but these textures are in true galactic coordinates',
    '//and have to be un-mirrored. Inverting is exact:',
    '//',
    '//  b = asin(-gc.y)',
    '//  A = atan2(gc.z, gc.x)',
    '//  l = l_NCP - A',
    '//',
    '//Verified against the galactic center, the anticenter, l=90 and the north',
    '//galactic pole -- all recover to better than a hundredth of a degree.',
    'vec2 milkyWayGalacticUV(vec3 galacticSphericalPosition){',
      'float galacticLatitude = asin(clamp(-galacticSphericalPosition.y, -1.0, 1.0));',
      'float nodeAngle = atan(galacticSphericalPosition.z, galacticSphericalPosition.x);',
      'float galacticLongitude = MILKY_WAY_L_NCP - nodeAngle;',

      '//Longitude decreases left to right, so u runs against l. fract() carries the',
      '//wrap, and the sampler repeats in S to make the seam at l=180 invisible.',
      'float u = fract(0.5 - galacticLongitude * MILKY_WAY_ONE_OVER_TWO_PI);',

      '//Three.js flips textures on upload by default, so v=1 samples image row 0,',
      '//which is b=+90.',
      'float v = 0.5 + galacticLatitude * MILKY_WAY_ONE_OVER_PI;',

      'return vec2(u, v);',
    '}',

    '//The texture coordinate plus the screen-space gradient to sample it with.',
    'struct MilkyWayLookup {',
      'vec2 uv;',
      'vec2 uvDx;',
      'vec2 uvDy;',
    '};',

    '//Builds the lookup, correcting the gradient across the l=180 seam.',
    '//',
    '//u wraps there, and fract() turns that wrap into a hard jump from 1 to 0',
    '//inside a single pixel quad. The hardware picks its mip level from the',
    '//screen-space derivative of the texture coordinate, so at that jump it sees a',
    '//derivative of nearly a whole texture width and drops to the 1x1 mip -- which',
    "//paints a hairline of the map's average color straight down the l=180",
    '//meridian. The map averages about 0.117 in emission against roughly 0.075 for',
    '//off-band sky, so the seam reads about 25% too bright: faint, but a dead',
    '//straight line across the sky is exactly the sort of thing the eye locks onto.',
    '//',
    '//Subtracting the nearest integer removes that +/-1 wrap from the gradient and',
    '//leaves it untouched everywhere else, so textureGrad lands on the right mip on',
    '//both sides of the seam and keeps anisotropic filtering working.',
    '//',
    '//dFdx/dFdy are only defined in uniform control flow, so this is called from',
    '//atmosphere-pass.glsl *before* the horizon test rather than from inside it.',
    'MilkyWayLookup milkyWayLookup(vec3 galacticSphericalPosition){',
      'vec2 uv = milkyWayGalacticUV(galacticSphericalPosition);',

      'vec2 uvDx = dFdx(uv);',
      'vec2 uvDy = dFdy(uv);',
      'uvDx.x -= round(uvDx.x);',
      'uvDy.x -= round(uvDy.x);',

      'return MilkyWayLookup(uv, uvDx, uvDy);',
    '}',

    '//Returns the band in the same pseudo-sRGB space drawStarLight returns, because',
    '//the caller converts the whole accumulated galacticLighting to linear in one',
    '//go. Doing our own linearization here would double-convert.',
    'vec3 drawMilkyWay(MilkyWayLookup lookup, float starAndSkyExposureReduction){',
      'float emission = textureGrad(milkyWayEmissionMap, lookup.uv, lookup.uvDx, lookup.uvDy).r;',
      'float absorption = textureGrad(milkyWayAbsorptionMap, lookup.uv, lookup.uvDx, lookup.uvDy).r;',

      '//Same Pogson 100^(1/5) ratio and same exposure clamp the stars use, so the',
      '//band tracks them exactly.',
      'float milkyWayBrightness = pow(100.0, (-MILKY_WAY_REFERENCE_MAGNITUDE + min(starAndSkyExposureReduction, 2.7)) * 0.20);',

      '//Beer-Lambert against the log-normalized dust column. Note this is',
      '//exp(-tau), not exp(1 - tau): at zero dust the factor must be 1.0, leaving',
      '//the band untouched.',
      'vec3 dustExtinction = exp(-absorption * MILKY_WAY_EXTINCTION_STRENGTH * MILKY_WAY_EXTINCTION_RATIO);',

      '//The sqrt matches the compression drawStarLight applies to its own',
      '//brightness, keeping the band and the stars on one perceptual curve.',
      '//',
      '//The emission map integrates all galactic stellar density, including the',
      '//~9k catalog stars drawn separately above -- but those are a rounding error',
      '//against the unresolved billions, so the double-count is not worth',
      '//subtracting.',
      'return sqrt(milkyWayBrightness * emission) * milkyWayIntensity * MILKY_WAY_SCOTOPIC_COLOR * dustExtinction;',
    '}',
  ].join('\n')
}

//This is not your usual file, instead it is a kind of fragment file that contains
//a partial glsl fragment file with the functions that draw the ice crystal halos. It gets
//injected into atmosphere-pass.glsl at the $haloFunctions token, so it is
//never compiled on its own and has no uniforms of its own -- they are declared
//in atmosphere-pass.glsl and created by the atmosphereShader uniforms factory.
//
//$haloThetaMax, $haloElevationStep and $haloElevationLayers are filled in by the
//atmosphereShader fragmentShader factory from the atlas layout in SkyHalos.js.
StarrySky.Materials.Halos.haloFunctions = {
  partialFragmentShader: [
    '//Draws the ice crystal halos round the sun or the moon: the 22 and 46 degree rings, sundogs,',
    '//the parhelic circle, tangent arcs and the circumzenithal arc. Ray traced through hexagonal',
    '//ice prisms offline by src/python/halo-baker/, and stored in haloMaps, one layer per',
    '//crystal population and sun elevation.',
    '//',
    '//This chunk is injected into atmosphere-pass.glsl at the $haloFunctions token, so it is never',
    '//compiled on its own and has no uniforms of its own -- haloMaps is declared in',
    '//atmosphere-pass.glsl. Every name is prefixed to keep clear of the lines it lands in.',
    '//',
    '//Each layer is the sky round the body unrolled into polar coordinates: x is the angle from',
    '//the body (0 to HALO_THETA_MAX) and y is the angle round it measured from straight up (0 to',
    '//pi, since the sky is mirror symmetric left to right). So a pixel needs only an acos and an',
    '//atan to find its texel, and the halos reach as far as the zenith with no quad round the sun.',
    '//',
    '//The layout constants below are filled in from DefaultData.skyHalos.atlas in SkyHalos.js,',
    '//and checked against the baker by `bake.py --check-js`.',
    'const float HALO_THETA_MAX = $haloThetaMax;',
    'const float HALO_ELEVATION_STEP = $haloElevationStep;',
    'const int HALO_ELEVATION_LAYERS = $haloElevationLayers;',
    'const int HALO_RANDOM_LAYER = 0;',
    'const int HALO_PLATE_FIRST_LAYER = 1;',
    'const int HALO_COLUMN_FIRST_LAYER = 1 + HALO_ELEVATION_LAYERS;',

    '//Layers are gamma 2 encoded so the faint outer rings keep their precision in 8 bits.',
    'vec3 haloDecode(vec3 encoded){',
      'return encoded * encoded;',
    '}',

    'vec3 haloSampleLayer(vec2 uv, int layer){',
      'return haloDecode(textureLod(haloMaps, vec3(uv, float(layer)), 0.0).rgb);',
    '}',

    '//Radiance of the halos round bodyPosition as seen looking along viewPosition, in units of the',
    '//baked peak. populationGains holds the strength of the random, plate and column populations.',
    'vec3 haloLookup(vec3 viewPosition, vec3 bodyPosition, vec3 populationGains){',
      'float theta = acos(clamp(dot(viewPosition, bodyPosition), -1.0, 1.0));',
      'float u = theta / HALO_THETA_MAX;',
      'if(u >= 1.0){',
        'return vec3(0.0);',
      '}',
      '//The layers stop at HALO_THETA_MAX with a little diffuse light still in them, which would',
      '//draw a hard edge across the sky, so let them fade out over the last quarter.',
      'float edgeFade = 1.0 - smoothstep(0.75, 1.0, u);',

      '//Angle round the body from straight up. A body at the zenith has no up to speak of, but',
      '//the plates and columns that care are gone by then and the random layer is symmetric.',
      'vec3 upOnSky = vec3(0.0, 1.0, 0.0) - bodyPosition * bodyPosition.y;',
      'upOnSky /= max(length(upOnSky), 1e-4);',
      'vec3 rightOnSky = cross(upOnSky, bodyPosition);',
      'float psi = atan(max(abs(dot(viewPosition, rightOnSky)), 1e-7), dot(viewPosition, upOnSky));',
      'vec2 uv = vec2(u, psi / pi);',

      '//Plates and columns change with the height of the body, so blend the two layers either',
      '//side of it. Higher than the top of the ladder just reuses the top layer.',
      'float ladder = clamp(asin(clamp(bodyPosition.y, -1.0, 1.0)) / HALO_ELEVATION_STEP, 0.0, float(HALO_ELEVATION_LAYERS - 1));',
      'int lower = int(floor(ladder));',
      'int upper = min(lower + 1, HALO_ELEVATION_LAYERS - 1);',
      'float blend = ladder - float(lower);',

      'vec3 randomHalo = haloSampleLayer(uv, HALO_RANDOM_LAYER);',
      'vec3 plateHalo = mix(haloSampleLayer(uv, HALO_PLATE_FIRST_LAYER + lower), haloSampleLayer(uv, HALO_PLATE_FIRST_LAYER + upper), blend);',
      'vec3 columnHalo = mix(haloSampleLayer(uv, HALO_COLUMN_FIRST_LAYER + lower), haloSampleLayer(uv, HALO_COLUMN_FIRST_LAYER + upper), blend);',

      'return (randomHalo * populationGains.x + plateHalo * populationGains.y + columnHalo * populationGains.z) * edgeFade;',
    '}',
  ].join('\n')
}

//This helps
//--------------------------v
//https://threejs.org/docs/#api/en/core/Uniform
StarrySky.Materials.Autoexposure.meteringSurvey = {
  vertexShader: [
    'varying vec3 vWorldPosition;',
    'varying vec3 vLocalPosition;',
    'varying vec2 vUv;',

    'void main() {',
      '//Just pass over the texture coordinates',
      'vUv = uv * 2.0 - 1.0;',

      'gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
    '}',
  ].join('\n'),
}

StarrySky.Materials.Clouds.cloudNoiseMaterial = {
  uniforms: function(){
    return {
      slice: {value: 0.0},
      depth: {value: 1.0},
      noiseMode: {value: 0}
    };
  },
  fragmentShader: [
    '//Bakes the three tileable noise textures the clouds are built from, one layer at a',
    '//time (see CloudLUTLibrary.js). Everything here repeats seamlessly: every lattice is',
    '//wrapped by its period before it is hashed, so the right edge of the texture meets',
    '//the left edge, and the top of the volume meets the bottom.',
    '//',
    '//  noiseMode 0 -- base shape, 128^3',
    '//    r  the cloud SHAPE: Perlin-Worley remapped by a Worley fBm, the Nubis / GPU Pro 7',
    "//       recipe as baked by takram's three-clouds (MIT). This is what erodes the",
    '//       coverage into billowing masses (see cloud-density.glsl).',
    '//    g  Worley fBm, 8 cells     b  Worley fBm, 16 cells    a  Worley fBm, 32 cells',
    '//  noiseMode 1 -- detail, 32^3',
    '//    r  Worley fBm of fBms at 2 to 16 cells (takram), eroding the edges: wispy at',
    '//       the bottom of a cloud, billowy at the top',
    '//    g  Worley fBm, 4 cells     b  Worley fBm, 8 cells',
    '//  noiseMode 2 -- weather, 512^2 (2D)',
    '//    r  cloud footprints: a Worley fBm, 16 cells, 0..1',
    '//    g  free',
    '//    b  coverage variation, kilometres wide    a  species variation',
    '//',
    '//References: Schneider, "The Real-time Volumetric Cloudscapes of Horizon Zero Dawn",',
    "//SIGGRAPH 2015; Hillaire's TileableVolumeNoise; and takram-design-engineering's",
    '//three-geospatial clouds (MIT), whose shape, detail and weather recipes these follow.',

    'uniform float slice;',
    'uniform float depth;',
    'uniform int noiseMode;',

    '//PCG3D (Jarzynski and Olano, 2020): a well mixed integer hash, free of the sin()',
    "//precision artifacts the old baker's hash had.",
    'uvec3 pcg3d(uvec3 v){',
      'v = v * 1664525u + 1013904223u;',
      'v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;',
      'v ^= v >> 16u;',
      'v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;',
      'return v;',
    '}',

    '//Cells must already be wrapped into [0, period), so they are never negative.',
    'vec3 hash33(vec3 cell, float seed){',
      'return vec3(pcg3d(uvec3(cell) + uvec3(uint(seed) * 7919u))) * (1.0 / 4294967295.0);',
    '}',

    '//Tileable Worley noise, inverted so feature points are 1 and the gaps fall to 0.',
    'float worley(vec3 p, vec3 period, float seed){',
      'vec3 x = p * period;',
      'vec3 cell = floor(x);',
      'vec3 f = x - cell;',
      'float minDistanceSquared = 1e9;',
      'for(int k = -1; k <= 1; ++k){',
        'for(int j = -1; j <= 1; ++j){',
          'for(int i = -1; i <= 1; ++i){',
            'vec3 offset = vec3(float(i), float(j), float(k));',
            'vec3 wrappedCell = mod(cell + offset, period);',
            'vec3 featurePoint = offset + hash33(wrappedCell, seed);',
            'vec3 difference = featurePoint - f;',
            'minDistanceSquared = min(minDistanceSquared, dot(difference, difference));',
          '}',
        '}',
      '}',
      'return 1.0 - clamp(sqrt(minDistanceSquared), 0.0, 1.0);',
    '}',

    '//Worley noise as takram (after Hillaire) bakes it: one minus the SQUARED distance,',
    '//which gives rounder, fuller cells than the plain distance.',
    'float worleySquared(vec3 p, vec3 period, float seed){',
      'float w = 1.0 - worley(p, period, seed);',
      'return 1.0 - w * w;',
    '}',

    'float worleySquaredFbm3(vec3 p, float c0, float c1, float c2, float seed){',
      'return 0.625 * worleySquared(p, vec3(c0), seed)',
        '+ 0.25 * worleySquared(p, vec3(c1), seed + 1.0)',
        '+ 0.125 * worleySquared(p, vec3(c2), seed + 2.0);',
    '}',

    '//An fBm of fBms over four octaves of Worley noise, c to 8c cells (takram).',
    'float worleyNestedFbm(vec3 p, float c, float seed){',
      'vec4 n = vec4(',
        'worleySquared(p, vec3(c), seed),',
        'worleySquared(p, vec3(2.0 * c), seed + 1.0),',
        'worleySquared(p, vec3(4.0 * c), seed + 2.0),',
        'worleySquared(p, vec3(8.0 * c), seed + 3.0)',
      ');',
      'vec3 fbm = vec3(',
        'dot(n.xyz, vec3(0.625, 0.25, 0.125)),',
        'dot(n.yzw, vec3(0.625, 0.25, 0.125)),',
        'dot(n.zw, vec2(0.75, 0.25))',
      ');',
      'return dot(fbm, vec3(0.625, 0.25, 0.125));',
    '}',

    '//Three octaves, weights from Schneider.',
    'float worleyFbm(vec3 p, float cells, float seed){',
      'vec3 period = vec3(cells);',
      'return worley(p, period, seed) * 0.625',
        '+ worley(p, period * 2.0, seed + 1.0) * 0.25',
        '+ worley(p, period * 4.0, seed + 2.0) * 0.125;',
    '}',

    '//Tileable gradient (Perlin) noise with a quintic fade, roughly in [-1, 1].',
    'float perlin(vec3 p, vec3 period, float seed){',
      'vec3 x = p * period;',
      'vec3 i0 = floor(x);',
      'vec3 f = x - i0;',
      'vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);',

      'float corners[8];',
      'for(int c = 0; c < 8; ++c){',
        'vec3 corner = vec3(float(c & 1), float((c >> 1) & 1), float((c >> 2) & 1));',
        'vec3 gradient = normalize(hash33(mod(i0 + corner, period), seed) * 2.0 - 1.0 + 1e-5);',
        'corners[c] = dot(gradient, f - corner);',
      '}',
      'float x00 = mix(corners[0], corners[1], u.x);',
      'float x10 = mix(corners[2], corners[3], u.x);',
      'float x01 = mix(corners[4], corners[5], u.x);',
      'float x11 = mix(corners[6], corners[7], u.x);',
      'return mix(mix(x00, x10, u.y), mix(x01, x11, u.y), u.z) * 1.5;',
    '}',

    'float perlinFbm(vec3 p, vec3 period, int octaves, float seed){',
      'float sum = 0.0;',
      'float amplitude = 0.5;',
      'float normalization = 0.0;',
      'for(int o = 0; o < 8; ++o){',
        'if(o >= octaves){',
          'break;',
        '}',
        'sum += amplitude * perlin(p, period, seed + float(o));',
        'normalization += amplitude;',
        'period *= 2.0;',
        'amplitude *= 0.5;',
      '}',
      'return sum / normalization;',
    '}',

    'float remap(float x, float a, float b, float c, float d){',
      'return c + (x - a) * (d - c) / (b - a);',
    '}',

    'void main(){',
      'vec2 uv = gl_FragCoord.xy / resolution.xy;',

      'if(noiseMode == 0){',
        'vec3 p = vec3(uv, (slice + 0.5) / depth);',
        '//The shape, exactly as takram bakes it: Perlin (3 octaves from 8 periods, only',
        '//its upper half kept) lifted into [Worley fBm, 1], then remapped by a second,',
        '//finer Worley fBm. The remap is what turns soft noise into clumped billows.',
        'float perlinNoise = clamp(perlinFbm(p, vec3(8.0), 3, 10.0), 0.0, 1.0);',
        'float perlinWorley = remap(perlinNoise, 0.0, 1.0, worleySquaredFbm3(p, 8.0, 32.0, 56.0, 15.0), 1.0);',
        'float shape = clamp(remap(perlinWorley, worleyNestedFbm(p, 8.0, 25.0) - 1.0, 1.0, 0.0, 1.0), 0.0, 1.0);',
        'float worley8 = worleyFbm(p, 8.0, 20.0);',
        'gl_FragColor = vec4(shape, worley8, worleyFbm(p, 16.0, 30.0), worleyFbm(p, 32.0, 40.0));',
      '}',
      'else if(noiseMode == 1){',
        'vec3 p = vec3(uv, (slice + 0.5) / depth);',
        'gl_FragColor = vec4(worleyNestedFbm(p, 2.0, 50.0), worleyFbm(p, 4.0, 60.0), worleyFbm(p, 8.0, 70.0), 1.0);',
      '}',
      'else{',
        '//2D, so z is pinned at 0 and never wraps.',
        'vec3 p = vec3(uv, 0.0);',

        '//Footprints: a four octave Worley fBm, 16 cells, normalized to 0..1. The density',
        '//thresholds it by coverage, so each cloud is a rounded blob of the low octave',
        "//with a lumpy outline from the higher ones. takram's gain of 0.95 (almost equal",
        '//octaves) made every outline ragged at every scale, and the sky came out as',
        '//confetti rather than separate heaps; 0.5 is a plain fBm.',
        'float footprint = 0.0;',
        'float amplitude = 1.0;',
        'float amplitudeSum = 0.0;',
        'float cells = 16.0;',
        'for(int o = 0; o < 4; ++o){',
          'footprint += amplitude * worleySquared(p, vec3(cells, cells, 1.0), 140.0 + float(o));',
          'amplitudeSum += amplitude;',
          'cells *= 2.0;',
          'amplitude *= 0.5;',
        '}',
        'footprint /= amplitudeSum;',

        'float coverage = clamp(0.5 + 0.75 * perlinFbm(p, vec3(4.0, 4.0, 1.0), 5, 80.0), 0.0, 1.0);',
        'float species = clamp(0.5 + 0.9 * perlinFbm(p, vec3(2.0, 2.0, 1.0), 3, 90.0), 0.0, 1.0);',
        'gl_FragColor = vec4(footprint, 0.0, coverage, species);',
      '}',
    '}',
  ].join('\n')
};

//Shared cloud density GLSL (see cloud-density.glsl). Injected as $cloudDensityFunctions
//into every shader that needs to know where the clouds are.
StarrySky.Materials.Clouds.cloudDensity = {
  partialFragmentShader: [
    '//Cloud density, shared by every pass that needs to know where the clouds are: the',
    '//sky map march (cloud-march.glsl) today, and the cloud shadow map for the ground.',
    '//Keeping one copy is what guarantees that the shadows on the ground belong to the',
    '//clouds in the sky.',
    '//',
    '//The recipe is the one every shipped real-time cloud renderer converged on --',
    "//Schneider's Nubis (Horizon Zero Dawn, SIGGRAPH 2015/2017), Hillaire's Frostbite",
    "//clouds (2016), and takram-design-engineering's three-clouds (MIT), whose constants",
    '//these follow most closely, since it runs on WebGL2 like we do:',
    '//',
    '//  1. A 2D weather map says where clouds stand (Worley footprints) and what species',
    '//     they are.',
    '//  2. Coverage is applied through a height profile that is widest low down and',
    '//     rounds over at the top, with a SOFT threshold 0.6 wide: density rises',
    '//     gradually from the edge of a cloud into its core instead of stepping to full',
    '//     at a surface.',
    '//  3. A 3D shape noise ERODES that with a remap, remap(d, 1 - shape, 1): it can only',
    '//     take density away, and it takes least where the cloud is densest, so cores',
    '//     stay solid while the edges billow. (Multiplying or adding noise instead gives',
    "//     sponge -- Schneider's own warning.)",
    '//  4. A finer detail noise erodes the edges again: wispy at the base of a cloud,',
    '//     billowy at the top.',
    '//  5. Density grows towards the top (0.75 h + 0.25), so tops are brighter and',
    '//     sharper than bases.',
    '//',
    '//This replaced a hand built height field with octaves in meters. Its hard 40m',
    '//surface was thinner than one march step, so every ray met it at a random depth',
    '//and the clouds came out speckled and flat however the lighting was tuned.',
    '//',
    '//Coordinates: a local frame in meters with the observer at the origin, y up, and',
    '//the planet centre at (0, -cloudObserverRadius, 0). Heights are measured from the',
    '//observer. The layers are spherical shells, so clouds follow the curve of the Earth',
    '//down to the horizon.',

    'uniform sampler3D cloudBaseNoise;',
    'uniform sampler3D cloudDetailNoise;',
    'uniform sampler2D cloudWeatherMap;',
    'uniform float cloudCoverage;            //0..1',
    'uniform float cloudType;                //0 stratus .. 0.5 cumulus .. 1 cumulonimbus',
    'uniform float cloudStartHeight;         //Meters above the observer: the condensation level, where cumulus bases sit',
    'uniform float cloudEndHeight;           //Meters above the observer: nothing builds above this',
    "uniform float cloudFadeInEndPercent;    //0..1 of each species' depth",
    "uniform float cloudFadeOutStartPercent; //0..1 of each species' depth",
    'uniform float cloudCutoffDistance;      //Meters. Clouds fade out approaching this.',
    'uniform float cloudObserverRadius;      //Meters from the planet centre to the observer',
    'uniform vec2 cloudNoiseOffset;          //Camera position minus wind drift, sky frame x/z, wrapped',
    'uniform vec2 cloudWindDirection;        //Unit vector the clouds drift along, sky frame x/z',
    'uniform float midCloudCoverage;         //0..1, the mid deck (see MID DECK below)',
    'uniform float midCloudType;             //0 altocumulus .. 1 altostratus',
    "uniform float midCloudHeight;           //Meters above the observer: the mid deck's base",

    '//Tile sizes, meters. CLOUD_NOISE_WRAP in CloudRenderer.js (360km) must be a whole',
    '//multiple of every one of them -- the shape and weather tiles times any value',
    '//cloudShapeScale can take -- or the wind offset wrapping back to zero would jump',
    '//the clouds. takram uses 3.3km and 167m for the shape and detail tiles; the detail',
    '//tile is the nearest size that divides the wrap.',
    '//',
    "//The shape tile is larger than takram's. The shape noise's coarsest cells are an",
    '//eighth of its tile, so at 3km the billows were 375m knobs on clouds 2 to 5km across:',
    '//eight or ten of them over every cloud, all one size, and a cumulus read as a head of',
    '//cauliflower. A real one carries a few turrets a third or a quarter of its width,',
    '//with the knobs riding on those. At 5km the coarsest billows are 625m, and the finer',
    "//octaves (156m, 90m) meet the detail noise's 100m where they used to sit under it.",
    'const float CLOUD_SHAPE_TILE = 5000.0;',
    'const float CLOUD_DETAIL_TILE = 200.0;',
    'const float CLOUD_WEATHER_TILE = 60000.0;',

    '//How far the weather map may move local coverage and species away from the tag',
    '//values. Coverage variation fades out towards 0% and 100% so that a clear sky stays',
    '//clear and an overcast one stays overcast.',
    'const float CLOUD_COVERAGE_VARIATION = 0.6;',
    'const float CLOUD_TYPE_VARIATION = 0.3;',

    "//takram's layer defaults.",
    '//  COVERAGE_FILTER_WIDTH  how soft the coverage threshold is: the density climbs from',
    "//                         0 to 1 over this much of the footprint's range. Softness",
    '//                         here is what gives a cloud a core and an edge.',
    '//  SHAPE_ALTERING_BIAS    the height profile is 1 - (2 h^bias - 1)^2 above',
    '//                         h = 0.5^(1/bias), a quarter of the way up, rounding over',
    "//                         to the top, and full width below it. takram's 0.35 puts that at 14%, which for a",
    '//                         layer as deep as ours made every cumulus a candle flame.',
    '//  SHAPE_AMOUNT           how hard the shape noise erodes',
    '//  DETAIL_AMOUNT          how hard the detail noise erodes',
    'const float CLOUD_COVERAGE_FILTER_WIDTH = 0.6;',
    'const float CLOUD_SHAPE_ALTERING_BIAS = 0.5;',
    'const float CLOUD_SHAPE_AMOUNT = 1.0;',
    'const float CLOUD_DETAIL_AMOUNT = 1.0;',

    '//How far into a heap its density takes to reach full, as a fraction of the way from',
    '//its edge to its heart. At 1 the whole cloud was a ramp: nowhere but the very middle',
    "//of the biggest was out of the shape erosion's reach, and the erosion keeps whatever",
    '//stands above one minus the noise, so all round every cloud, where the ramp is low,',
    "//it kept only the noise's peaks -- crumbs. Looking down on 40km of 40% cumulus there",
    '//were 718 separate clouds, 567 of them under 150m across and holding a four',
    '//hundredth of the cloud (measured with the density probe, 2026-11-09). At 0.6 the',
    '//outer part of a cloud is still soft and billowed and its middle is solid: 259',
    '//clouds, 136 under 150m, at the same coverage and with the 33 big ones untouched.',
    "//Much lower and the edge is so crisp that the footprints' own Worley bubbles show in",
    "//the outline (0.4: 74 crumbs, and clouds like soap suds). Heaps only: a sheet's edge",
    '//is its own business (see the stratiform table, and the mid deck).',
    'const float CLOUD_EDGE_WIDTH = 0.6;',

    '//The tag coverage is the fraction of the sky the clouds cover. The coverage the',
    '//recipe thresholds with is not: the footprints, the soft edges and the height',
    '//profile bunch it, so 0.2 already covered 70% of the sky. These are the',
    '//recipe coverages that cover 0%, 10% ... 100% of the sky, looking straight down on',
    '//cumulus, measured with the density probe. Towering species fill more sky at the',
    '//same value, since their tops overhang, so they sit a little lower',
    '//(CLOUD_TOWERING_COVERAGE_OFFSET). Re-measure whenever the recipe changes.',
    '//',
    '//Last measured 2026-11-09, for CLOUD_EDGE_WIDTH 0.6 and the 5km shape tile: a cloud',
    '//that is solid sooner covers more sky at the same value (51% where the table meant',
    '//40%), so every entry came down by about 6%, to the value that covers what the old',
    '//one did. The towering offset came down with them, from 0.008. The stratiform table',
    '//did not move (to within 0.2% of the sky): the edge width is for heaps alone.',
    'const float CLOUD_COVERAGE_TABLE[11] = float[11](0.0, 0.077, 0.091, 0.105, 0.119, 0.131, 0.145, 0.161, 0.180, 0.210, 0.42);',
    '//The same for stratiform decks. Their footprint never falls below half (so that',
    '//the coverage can close them into an overcast), which bunched the heap table',
    '//further still: 10% on the tag covered 28% of the sky and 90% only 87%. Measured',
    '//on stratus the same way; blended in with the stratiform weight.',
    'const float CLOUD_STRATIFORM_COVERAGE_TABLE[11] = float[11](0.0, 0.036, 0.066, 0.090, 0.111, 0.131, 0.151, 0.172, 0.194, 0.221, 0.35);',
    'const float CLOUD_TOWERING_COVERAGE_OFFSET = 0.006;',

    "//Extinction at full density, per meter. takram's 0.2 -- the dense end of real",
    '//cumulus (0.05 to 0.2/m) -- but since the soft threshold and the erosion leave most',
    '//of a cloud well under full density, a typical core sits near 0.05 to 0.1.',
    'const float CLOUD_DENSITY_SCALE = 0.2;',

    '//Past a few tens of kilometres the detail noise is sub pixel and would only shimmer.',
    'const float CLOUD_DETAIL_FADE_START = 15000.0;',
    'const float CLOUD_DETAIL_FADE_END = 50000.0;',

    '//Means of the two detail modifiers over the whole detail texture, pow(d, 6) and',
    '//1 - d, measured. Where the detail is not sampled -- in the distance, and in the',
    '//cheap density used for shadows -- the erosion runs with these instead, so the',
    '//density keeps the same average. Skipping the erosion outright skipped its doubling',
    '//too: distant clouds and every far shadow sample came out at half density.',
    'const float CLOUD_DETAIL_MEAN_WISPY = 0.15;',
    'const float CLOUD_DETAIL_MEAN_BILLOWY = 0.3;',

    '//Clouds thin out over the last 40% of the cutoff distance rather than stopping at a',
    '//wall, and the atmospheric perspective in the march melts what is left into the sky.',
    'const float CLOUD_FAR_FADE_START_FRACTION = 0.6;',

    'float cloudRemap(float x, float a, float b, float c, float d){',
      'return c + (x - a) * (d - c) / (b - a);',
    '}',

    'float cloudLinearGradient(float zeroHeight, float oneHeight, float x){',
      'return clamp((x - zeroHeight) / (oneHeight - zeroHeight), 0.0, 1.0);',
    '}',

    '//Height above the observer of a point in the local frame. Written so the planet',
    '//radius cancels exactly: |q - centre| - R = (2 R q.y + q.q) / (|q - centre| + R).',
    "//The obvious length() - R throws away most of a float's precision at 6.4e6 meters.",
    'float cloudHeight(vec3 q){',
      'float s = 2.0 * cloudObserverRadius * q.y + dot(q, q);',
      'return s / (sqrt(cloudObserverRadius * cloudObserverRadius + s) + cloudObserverRadius);',
    '}',

    '//Local vertical at a point -- for a cloud a hundred kilometres away the sun sits more',
    '//than a degree higher or lower than it does for the observer.',
    'vec3 cloudLocalUp(vec3 q){',
      'return normalize(vec3(q.x, q.y + cloudObserverRadius, q.z));',
    '}',

    '//Distance along a ray, from the observer, to the shell at height H above them.',
    '//The observer is always below the shell, so there is exactly one forward hit. This',
    '//is the root of t^2 + 2 R mu t - H (2R + H) = 0, rearranged so it never subtracts',
    '//two nearly equal large numbers.',
    'float cloudDistanceToHeight(float mu, float H){',
      'float b = cloudObserverRadius * mu;',
      'float c = H * (2.0 * cloudObserverRadius + H);',
      'return c / (b + sqrt(b * b + c));',
    '}',

    '//Where each kind of cloud lives and how big it grows, from the meteorology. The base',
    '//and depth columns must match SPECIES_BASE_FRACTIONS and SPECIES_DEPTHS in',
    '//CloudRenderer.js.',
    '//  base   its base, as a fraction of <sky-cloud-start-height>, the condensation',
    '//         level. Cumuliform bases sit right on it; stratus forms lower down.',
    '//  depth  the tallest it builds above its base, meters, capped by',
    '//         <sky-cloud-end-height>',
    "//  scale  how much larger its footprints and shape noise are than a cumulus's. A",
    '//         cloud is roughly as wide as it is tall, so a 10km tower on a cumulus',
    '//         footprint is a needle, and built from cumulus sized billows it reads as a',
    '//         stack of popcorn.',
    '//                                                 base   depth   scale',
    'const float CLOUD_STRATUS[3]       = float[3](0.40,   400.0, 1.0);',
    'const float CLOUD_STRATOCUMULUS[3] = float[3](0.80,   700.0, 1.0);',
    'const float CLOUD_CUMULUS[3]       = float[3](1.00,  1500.0, 1.0);',
    'const float CLOUD_CONGESTUS[3]     = float[3](1.00,  5000.0, 2.0);',
    'const float CLOUD_CUMULONIMBUS[3]  = float[3](1.00, 10000.0, 3.0);',

    'float cloudSpeciesKey(float type, int k){',
      'float s = clamp(type, 0.0, 1.0) * 4.0;',
      'if(s < 1.0) return mix(CLOUD_STRATUS[k], CLOUD_STRATOCUMULUS[k], s);',
      'if(s < 2.0) return mix(CLOUD_STRATOCUMULUS[k], CLOUD_CUMULUS[k], s - 1.0);',
      'if(s < 3.0) return mix(CLOUD_CUMULUS[k], CLOUD_CONGESTUS[k], s - 2.0);',
      'return mix(CLOUD_CONGESTUS[k], CLOUD_CUMULONIMBUS[k], s - 3.0);',
    '}',

    'float cloudSpeciesBase(float type){',
      'return cloudStartHeight * cloudSpeciesKey(type, 0);',
    '}',

    'float cloudSpeciesTop(float type){',
      'return min(cloudSpeciesBase(type) + cloudSpeciesKey(type, 1), cloudEndHeight);',
    '}',

    "//The species within reach of the weather map's variation. Bases and tops both rise",
    '//with the type, so the lowest base and the highest top come from the two ends.',
    'float cloudShellBaseHeight(){',
      'return cloudSpeciesBase(clamp(cloudType - 0.5 * CLOUD_TYPE_VARIATION, 0.0, 1.0));',
    '}',

    'float cloudShellTopHeight(){',
      'return cloudSpeciesTop(clamp(cloudType + 0.5 * CLOUD_TYPE_VARIATION, 0.0, 1.0));',
    '}',

    '//The scale of the footprints and the shape noise, from the TAG species rather than',
    '//the local one: a scale that varies from place to place warps the field more and',
    '//more the further it is from the origin. Quantized to 6 / n, so that',
    '//CLOUD_NOISE_WRAP (360km, 6 weather tiles) is still a whole number of scaled tiles.',
    'float cloudShapeScale(){',
      'float raw = cloudSpeciesKey(cloudType, 2);',
      'return 6.0 / max(round(6.0 / raw), 1.0);',
    '}',

    '//How much coarser the march may step for bigger species: 1 for cumulus, 1.7 for a',
    '//cumulonimbus, whose billows are three times the size.',
    'float cloudStepScale(){',
      'return sqrt(cloudShapeScale());',
    '}',

    '//How much a species is a spreading sheet rather than a heap: 1 for stratus, 0 from',
    '//cumulus up.',
    'float cloudStratiformWeight(float type){',
      'return 1.0 - smoothstep(0.1, 0.4, type);',
    '}',

    'float cloudRecipeCoverage(float coverage, float type){',
      'float x = clamp(coverage, 0.0, 1.0) * 10.0;',
      'int i = min(int(x), 9);',
      'float heaps = mix(CLOUD_COVERAGE_TABLE[i], CLOUD_COVERAGE_TABLE[i + 1], x - float(i));',
      'float sheets = mix(CLOUD_STRATIFORM_COVERAGE_TABLE[i], CLOUD_STRATIFORM_COVERAGE_TABLE[i + 1], x - float(i));',
      'float k = mix(heaps, sheets, cloudStratiformWeight(type));',
      'return max(k - CLOUD_TOWERING_COVERAGE_OFFSET * smoothstep(0.5, 1.0, type), 0.0);',
    '}',

    '//Everything the 2D weather map and the height decide, before any 3D noise.',
    'struct CloudWeather {',
      'float density;        //Coverage through the height profile, 0..1; 0 means no cloud here',
      "float heightFraction; //0 at the base, 1 at the top of this column's species",
      'float fade;           //Distance and layer fades, and the height density profile',
      'float detailWeight;   //How much of the detail noise applies at this distance',
      'vec3 noisePosition;   //Meters, wind and camera offset applied',
    '};',

    'CloudWeather cloudSampleWeather(vec3 q, float distance){',
      'CloudWeather weather;',
      'weather.density = 0.0;',
      'weather.heightFraction = 0.0;',
      'weather.fade = 0.0;',
      'weather.detailWeight = 0.0;',
      'float h = cloudHeight(q);',
      'weather.noisePosition = vec3(q.x + cloudNoiseOffset.x, h, q.z + cloudNoiseOffset.y);',

      '//Cheapest rejection first: below any base, above anything that can tower, or past',
      '//the cutoff.',
      'if(h <= cloudShellBaseHeight() || h >= cloudShellTopHeight() || distance >= cloudCutoffDistance || cloudCoverage <= 0.0){',
        'return weather;',
      '}',

      'vec4 map = texture(cloudWeatherMap, weather.noisePosition.xz / CLOUD_WEATHER_TILE);',
      'float c = cloudCoverage;',
      'float coverage = clamp(c + (map.b - 0.5) * CLOUD_COVERAGE_VARIATION * 4.0 * c * (1.0 - c), 0.0, 1.0);',
      'float type = clamp(cloudType + (map.a - 0.5) * CLOUD_TYPE_VARIATION, 0.0, 1.0);',

      'float speciesBase = cloudSpeciesBase(type);',
      'float layerDepth = cloudSpeciesTop(type) - speciesBase;',
      'float hf = (h - speciesBase) / max(layerDepth, 1.0);',
      'if(hf <= 0.0 || hf >= 1.0 || coverage <= 0.0){',
        'return weather;',
      '}',
      'weather.heightFraction = hf;',

      '//Footprints: stratiform decks spread from the kilometres wide coverage field;',
      '//heaps stand on the Worley footprints, scaled up with the species.',
      'float stratiform = cloudStratiformWeight(type);',
      'float shapeScale = cloudShapeScale();',
      'float heaps = shapeScale == 1.0 ? map.r : texture(cloudWeatherMap, weather.noisePosition.xz / (CLOUD_WEATHER_TILE * shapeScale)).r;',
      "//A deck's footprint never falls to zero, so the coverage can close it into an",
      '//overcast: with the full 0..1 range, 90% on the tag covered only 40% of the sky.',
      'float sheet = 0.5 + 0.5 * smoothstep(0.2, 0.8, map.b);',
      'float footprint = mix(heaps, sheet, stratiform);',

      '//takram / Skybolt: coverage through a height profile, with a soft threshold. A',
      '//sheet keeps a flatter profile than a heap.',
      'float bias = mix(CLOUD_SHAPE_ALTERING_BIAS, 1.0, stratiform);',
      '//Held at full width below its widest point: cumulus bases are flat, sitting on the',
      "//condensation level. Tapered below it too, as takram's is for its thin layers,",
      '//the underside of a deep cloud was a shallow cone, and looking up at it we saw',
      '//the shape noise cut on the slant, as a sheet of leopard spots.',
      'float x = max(pow(hf, bias) * 2.0 - 1.0, 0.0);',
      'float heightScale = 1.0 - x * x;',
      '//',
      '//Then normalized by the most it could be at this height, so that it runs from 0',
      "//at the edge of a cloud to 1 at its heart whatever the coverage -- Nubis' dimensional",
      '//profile. Where the edges fall is unchanged. Without this, the cores of a sparse',
      '//sky only reached about 0.4, and the shape erosion below hollowed every cloud out',
      '//into popcorn.',
      'float reach = max(cloudRecipeCoverage(coverage, type) * heightScale, 1e-4);',
      'float threshold = 1.0 - reach;',
      'float profile = cloudRemap(mix(footprint, 1.0, CLOUD_COVERAGE_FILTER_WIDTH), threshold, threshold + CLOUD_COVERAGE_FILTER_WIDTH, 0.0, 1.0);',
      'weather.density = clamp(profile * CLOUD_COVERAGE_FILTER_WIDTH / (reach * mix(CLOUD_EDGE_WIDTH, 1.0, stratiform)), 0.0, 1.0);',

      '//The fade tags: the top goes out over the fade-out fraction, and the fade-in',
      '//softens the base over a quarter of its fraction (about 40m for cumulus at the',
      '//default 10%) -- cumulus bases are flat and fairly crisp.',
      'float farFade = 1.0 - smoothstep(CLOUD_FAR_FADE_START_FRACTION * cloudCutoffDistance, cloudCutoffDistance, distance);',
      'float layerFade = cloudLinearGradient(1.0, cloudFadeOutStartPercent, hf) * cloudLinearGradient(0.0, max(0.25 * cloudFadeInEndPercent, 1e-3), hf);',
      'weather.fade = farFade * layerFade * (0.75 * hf + 0.25);',
      'weather.detailWeight = 1.0 - smoothstep(CLOUD_DETAIL_FADE_START, CLOUD_DETAIL_FADE_END, distance);',
      'return weather;',
    '}',

    '//The shape noise erosion. Remapping (rather than multiplying) takes the least from',
    "//the densest parts, so a cloud's core survives and only its edges billow.",
    '//',
    '//It comes in over the bottom fifth of the cloud. The height profile thins the',
    '//cloud towards its base, and the erosion punched holes through it there: looking up',
    '//at a cumulus we saw its flat base as a sheet of leopard spots. Real bases are flat',
    '//and solid -- they are the condensation level.',
    'const float CLOUD_BASE_EROSION = 0.3;',
    'float cloudErodeShape(CloudWeather weather, float tile, float strength){',
      'float shape = texture(cloudBaseNoise, weather.noisePosition / tile).r;',
      'float amount = strength * mix(CLOUD_BASE_EROSION, 1.0, cloudLinearGradient(0.0, 0.2, weather.heightFraction));',
      'return clamp(cloudRemap(weather.density, (1.0 - shape) * amount, 1.0, 0.0, 1.0), 0.0, 1.0);',
    '}',

    'float cloudErodeShape(CloudWeather weather){',
      'return cloudErodeShape(weather, CLOUD_SHAPE_TILE * cloudShapeScale(), CLOUD_SHAPE_AMOUNT);',
    '}',

    '//True when there might be cloud here, for the empty space skip: never false where the',
    '//full density is above zero, since the erosion only ever takes density away.',
    'bool cloudLowMayHaveDensity(vec3 q, float distance){',
      'CloudWeather weather = cloudSampleWeather(q, distance);',
      'return weather.density * weather.fade > 0.0;',
    '}',

    '//The detail erosion, from takram. The modifier mixes from wispy at the bottom, where',
    '//the eroded bits are thin strands (detail^6), to billowy at the top, where they are',
    '//rounded knobs (1 - detail).',
    'float cloudErodeDetail(float density, float modifier){',
      'return clamp(cloudRemap(density * 2.0, modifier * 0.5, 1.0, 0.0, 1.0), 0.0, 1.0);',
    '}',

    '//Extinction per meter without the detail noise, for shadow and occlusion samples far',
    '//enough away that the detail cannot matter: the detail erosion runs on its mean.',
    'float cloudLowDensityCheap(vec3 q, float distance){',
      'CloudWeather weather = cloudSampleWeather(q, distance);',
      'if(weather.density * weather.fade <= 0.0){',
        'return 0.0;',
      '}',
      'float billowy = cloudLinearGradient(0.2, 0.4, weather.heightFraction);',
      'float modifier = mix(CLOUD_DETAIL_MEAN_WISPY, CLOUD_DETAIL_MEAN_BILLOWY, billowy) * CLOUD_DETAIL_AMOUNT;',
      'return cloudErodeDetail(cloudErodeShape(weather), modifier) * weather.fade * CLOUD_DENSITY_SCALE;',
    '}',

    '//Full extinction per meter, with the detail erosion. heightFraction is 0 at the base,',
    "//1 at the top of this column's species.",
    'float cloudLowDensityFull(vec3 q, float distance, out float heightFraction){',
      'CloudWeather weather = cloudSampleWeather(q, distance);',
      'heightFraction = weather.heightFraction;',
      'if(weather.density * weather.fade <= 0.0){',
        'return 0.0;',
      '}',
      'float density = cloudErodeShape(weather);',
      'if(density <= 0.0){',
        'return 0.0;',
      '}',

      '//Out where the detail fades, its modifier fades to the mean rather than to nothing.',
      'float billowy = cloudLinearGradient(0.2, 0.4, weather.heightFraction);',
      'float modifier = mix(CLOUD_DETAIL_MEAN_WISPY, CLOUD_DETAIL_MEAN_BILLOWY, billowy);',
      'if(weather.detailWeight > 0.0){',
        'float detail = texture(cloudDetailNoise, weather.noisePosition / CLOUD_DETAIL_TILE).r;',
        'modifier = mix(modifier, mix(pow(detail, 6.0), 1.0 - detail, billowy), weather.detailWeight);',
      '}',
      'density = cloudErodeDetail(density, modifier * CLOUD_DETAIL_AMOUNT);',
      'return density * weather.fade * CLOUD_DENSITY_SCALE;',
    '}',

    '//MID DECK -- altocumulus and altostratus, 2 to 7km up, over whatever the low deck is',
    '//doing. Real skies layer like this: fair weather cumulus under a mackerel sky, or',
    '//cumulus drifting under the grey sheet of an advancing warm front.',
    '//',
    '//Both are water droplet clouds, so they are built with the same recipe as the low',
    '//deck, only smaller and thinner (WMO International Cloud Atlas; Houze, Cloud',
    '//Dynamics, ch. 6):',
    '//  altocumulus  cells mostly 1 to 5 degrees wide seen above 30 degrees elevation --',
    '//               a few hundred meters at 4km -- in a layer 200 to 700m deep, in',
    '//               patches with sky between them, and SHADED on their undersides (which',
    '//               is what tells them from cirrocumulus, which is too thin to shade).',
    '//  altostratus  a grey sheet 1 to 2km deep and nearly featureless, thin enough in',
    '//               its translucidus form that the sun shows through as if through',
    '//               ground glass, with no halo.',
    '//midCloudType blends between the two: the footprints go from cells to a sheet, the',
    '//layer deepens, the erosion softens and the extinction drops.',
    '//',
    "//Tiles, meters. Like the low deck's, each must divide CLOUD_NOISE_WRAP (360km).",
    '//  FOOTPRINT  the weather footprints (16 cells a tile) at this tile are 375m cells',
    '//  CLUMP      the same footprints 1.5km across, which gather the cells into rafts',
    '//  PATCH      the coverage variation, kilometres wide, so cells come in patches',
    '//  SHAPE      the shape noise, in proportion to the cells as it is for cumulus',
    "//  DETAIL     the detail noise, half the low deck's for the smaller billows",
    'const float MID_CLOUD_FOOTPRINT_TILE = 6000.0;',
    'const float MID_CLOUD_CLUMP_TILE = 24000.0;',
    'const float MID_CLOUD_PATCH_TILE = 30000.0;',
    'const float MID_CLOUD_SHAPE_TILE = 300.0;',
    'const float MID_CLOUD_DETAIL_TILE = 100.0;',
    "//Offsets into the weather map, so the mid deck's patches are not the low deck's.",
    'const vec2 MID_CLOUD_PATCH_OFFSET = vec2(17000.0, 41000.0);',

    '//Patches: altocumulus comes in fields with clear sky between, so the coverage varies',
    '//more across the sky than it does for the low deck.',
    'const float MID_CLOUD_COVERAGE_VARIATION = 1.0;',
    'const float MID_CLOUD_CLUMP_WEIGHT = 0.5;',

    '//Rows (undulatus): billow waves in the wind shear line the cells up in crests',
    '//across the wind, about a kilometre apart, in some parts of the sky and not',
    '//others. A zero mean wave, so the coverage holds, bent by the clump field so the',
    '//crests wander. At twice this strength the rows ran long, straight and evenly',
    '//spaced, and read as combed rather than as cloud. The wave is not periodic in the',
    '//360km noise wrap unless the wind is axis aligned, so the rows jump once per wrap.',
    'const float MID_CLOUD_ROW_WAVELENGTH = 1000.0;',
    'const float MID_CLOUD_ROW_STRENGTH = 0.1;',
    'const float MID_CLOUD_ROW_BEND = 12.0;',

    '//                                        Ac       As',
    '//Altocumulus cells are lenses, several times wider than they are deep: at 500m',
    '//deep, as deep as the cells were wide, they stood up as pillars towards the',
    '//horizon, where real ones flatten into stripes.',
    'const vec2 MID_CLOUD_DEPTH           = vec2(250.0, 1500.0); //Meters',
    '//Extinction at full density, per meter. Altocumulus holds 0.1 to 0.3 g/m^3 of water',
    '//in droplets of 5 to 10 microns, 1.5 LWC / (rho r) = 0.04 to 0.09/m, and the soft',
    '//threshold leaves a typical core at about half of full density. At 0.05 the cells',
    '//were cotton wool, lit right through; at 0.12 their thick middles went grey under',
    '//bright thin rims, as real ones do seen from below, but low sunlight crossing a cell',
    '//sideways only lit a thin, harsh orange rim before sunset. 0.08 sits between.',
    '//Altostratus is thinner still per meter but deeper: 10 or so through the layer, the',
    '//ground glass sun.',
    'const vec2 MID_CLOUD_DENSITY_SCALE   = vec2(0.08, 0.008);',
    '//Full erosion broke each altocumulus cell into cauliflower lumps; real cells are',
    '//smoother lenses. Altostratus is close to featureless: any real erosion carves it',
    '//into billows, and it reads as a sky of big stratocumulus instead of a sheet.',
    'const vec2 MID_CLOUD_SHAPE_AMOUNT    = vec2(0.7, 0.08);',
    'const vec2 MID_CLOUD_DETAIL_AMOUNT   = vec2(0.7, 0.1);',

    'float midCloudKey(vec2 key){',
      'return mix(key.x, key.y, midCloudType);',
    '}',

    '//The recipe coverages that cover 0%, 10% ... 100% of the sky with each, as the',
    "//low deck's tables do: the fraction of columns more than half opaque looking",
    '//straight up, measured with the density probe over 3 x 60km squares. Borrowing',
    "//the low deck's tables, 50% on the tag covered 40% of the sky with altocumulus",
    '//and 57% with altostratus. Re-measure whenever the mid recipe changes.',
    'const float MID_CLOUD_AC_COVERAGE_TABLE[11] = float[11](0.0, 0.097, 0.116, 0.131, 0.144, 0.157, 0.170, 0.184, 0.201, 0.226, 0.34);',
    'const float MID_CLOUD_AS_COVERAGE_TABLE[11] = float[11](0.0, 0.073, 0.094, 0.109, 0.123, 0.136, 0.149, 0.162, 0.177, 0.196, 0.246);',

    'float midCloudRecipeCoverage(float coverage){',
      'float x = clamp(coverage, 0.0, 1.0) * 10.0;',
      'int i = min(int(x), 9);',
      'float cells = mix(MID_CLOUD_AC_COVERAGE_TABLE[i], MID_CLOUD_AC_COVERAGE_TABLE[i + 1], x - float(i));',
      'float sheet = mix(MID_CLOUD_AS_COVERAGE_TABLE[i], MID_CLOUD_AS_COVERAGE_TABLE[i + 1], x - float(i));',
      'return mix(cells, sheet, midCloudType);',
    '}',

    'float midCloudBase(){',
      'return midCloudHeight;',
    '}',

    'float midCloudTop(){',
      'return midCloudHeight + midCloudKey(MID_CLOUD_DEPTH);',
    '}',

    'CloudWeather midCloudSampleWeather(vec3 q, float distance){',
      'CloudWeather weather;',
      'weather.density = 0.0;',
      'weather.heightFraction = 0.0;',
      'weather.fade = 0.0;',
      'weather.detailWeight = 0.0;',
      'float h = cloudHeight(q);',
      'weather.noisePosition = vec3(q.x + cloudNoiseOffset.x, h, q.z + cloudNoiseOffset.y);',
      'float base = midCloudBase();',
      'if(h <= base || h >= midCloudTop() || distance >= cloudCutoffDistance || midCloudCoverage <= 0.0){',
        'return weather;',
      '}',
      'float hf = (h - base) / midCloudKey(MID_CLOUD_DEPTH);',
      'weather.heightFraction = hf;',

      'vec4 patches = texture(cloudWeatherMap, (weather.noisePosition.xz + MID_CLOUD_PATCH_OFFSET) / MID_CLOUD_PATCH_TILE);',
      'float c = midCloudCoverage;',
      'float coverage = clamp(c + (patches.b - 0.5) * MID_CLOUD_COVERAGE_VARIATION * 4.0 * c * (1.0 - c), 0.0, 1.0);',
      'if(coverage <= 0.0){',
        'return weather;',
      '}',

      '//From cells to a sheet, exactly as the low deck goes from heaps to stratus.',
      'float stratiform = midCloudType;',
      '//Cells alone came out as a sky of identical, separate puffs. Real altocumulus',
      '//gathers into rafts with a network of cracks between them, the cells merging in',
      '//the middle of a raft and breaking up round its edges, so the cells ride on a',
      '//clump field four times their size.',
      'float cells = texture(cloudWeatherMap, weather.noisePosition.xz / MID_CLOUD_FOOTPRINT_TILE).r;',
      'float clumps = texture(cloudWeatherMap, (weather.noisePosition.xz + MID_CLOUD_PATCH_OFFSET.yx) / MID_CLOUD_CLUMP_TILE).r;',
      'cells = mix(cells, clumps, MID_CLOUD_CLUMP_WEIGHT);',
      'float rowPhase = dot(weather.noisePosition.xz, cloudWindDirection) / MID_CLOUD_ROW_WAVELENGTH;',
      '//2 pi spelled out: this chunk is also built into shaders without the atmosphere constants.',
      'float rows = cos(6.28318530718 * rowPhase + MID_CLOUD_ROW_BEND * (clumps - 0.5));',
      'cells += MID_CLOUD_ROW_STRENGTH * smoothstep(0.35, 0.65, patches.a) * rows;',
      "//The sheet's edge follows the kilometres wide patch field over its whole range.",
      'float sheet = 0.5 + 0.5 * smoothstep(0.0, 1.0, patches.b);',
      'float footprint = mix(cells, sheet, stratiform);',

      "//Cells: coverage through a height profile, as for the low deck's heaps, so each",
      '//cell is a rounded lens.',
      'float recipeCoverage = midCloudRecipeCoverage(coverage);',
      'float x = max(pow(hf, CLOUD_SHAPE_ALTERING_BIAS) * 2.0 - 1.0, 0.0);',
      'float reach = max(recipeCoverage * (1.0 - x * x), 1e-4);',
      'float threshold = 1.0 - reach;',
      'float profile = cloudRemap(mix(footprint, 1.0, CLOUD_COVERAGE_FILTER_WIDTH), threshold, threshold + CLOUD_COVERAGE_FILTER_WIDTH, 0.0, 1.0);',
      'float cellDensity = clamp(profile * CLOUD_COVERAGE_FILTER_WIDTH / reach, 0.0, 1.0);',

      '//A sheet does not end in a wall. Through a height profile its edges were rounded',
      '//domes, where the footprint only just cleared the threshold at mid height, and a',
      '//sky of altostratus at 70% read as big puffy stratocumulus. Real altostratus thins',
      '//out to translucent at its edges, so the sheet keeps its whole depth and the',
      '//coverage margin fades its density instead, with soft fades at its base and top.',
      '//The fade is squared: a linear one reached opaque within a narrow band, and a deck',
      '//1.5km deep then ended in vertical cut-out walls.',
      'float sheetReach = max(recipeCoverage, 1e-4);',
      'float sheetThreshold = 1.0 - sheetReach;',
      'float sheetProfile = cloudRemap(mix(footprint, 1.0, CLOUD_COVERAGE_FILTER_WIDTH), sheetThreshold, sheetThreshold + CLOUD_COVERAGE_FILTER_WIDTH, 0.0, 1.0);',
      'float sheetVertical = smoothstep(0.0, 0.2, hf) * (1.0 - smoothstep(0.6, 1.0, hf));',
      'float sheetEdge = clamp(sheetProfile * CLOUD_COVERAGE_FILTER_WIDTH / sheetReach, 0.0, 1.0);',
      'float sheetDensity = sheetEdge * sheetEdge * sheetVertical;',
      'weather.density = mix(cellDensity, sheetDensity, stratiform);',

      "//Cells: a crisp base and a softened top, as the low deck's default fade tags give",
      '//them, and denser towards the top. The sheet has its own fades, and is even through.',
      'float farFade = 1.0 - smoothstep(CLOUD_FAR_FADE_START_FRACTION * cloudCutoffDistance, cloudCutoffDistance, distance);',
      'float layerFade = mix(cloudLinearGradient(1.0, 0.9, hf) * cloudLinearGradient(0.0, 0.025, hf) * (0.75 * hf + 0.25), 1.0, stratiform);',
      'weather.fade = farFade * layerFade;',
      'weather.detailWeight = 1.0 - smoothstep(CLOUD_DETAIL_FADE_START, CLOUD_DETAIL_FADE_END, distance);',
      'return weather;',
    '}',

    'bool midCloudMayHaveDensity(vec3 q, float distance){',
      'CloudWeather weather = midCloudSampleWeather(q, distance);',
      'return weather.density * weather.fade > 0.0;',
    '}',

    'float midCloudDensityCheap(vec3 q, float distance){',
      'CloudWeather weather = midCloudSampleWeather(q, distance);',
      'if(weather.density * weather.fade <= 0.0){',
        'return 0.0;',
      '}',
      'float billowy = cloudLinearGradient(0.2, 0.4, weather.heightFraction);',
      'float modifier = mix(CLOUD_DETAIL_MEAN_WISPY, CLOUD_DETAIL_MEAN_BILLOWY, billowy) * midCloudKey(MID_CLOUD_DETAIL_AMOUNT);',
      'float density = cloudErodeShape(weather, MID_CLOUD_SHAPE_TILE, midCloudKey(MID_CLOUD_SHAPE_AMOUNT));',
      'return cloudErodeDetail(density, modifier) * weather.fade * midCloudKey(MID_CLOUD_DENSITY_SCALE);',
    '}',

    'float midCloudDensityFull(vec3 q, float distance){',
      'CloudWeather weather = midCloudSampleWeather(q, distance);',
      'if(weather.density * weather.fade <= 0.0){',
        'return 0.0;',
      '}',
      'float density = cloudErodeShape(weather, MID_CLOUD_SHAPE_TILE, midCloudKey(MID_CLOUD_SHAPE_AMOUNT));',
      'if(density <= 0.0){',
        'return 0.0;',
      '}',
      'float billowy = cloudLinearGradient(0.2, 0.4, weather.heightFraction);',
      'float modifier = mix(CLOUD_DETAIL_MEAN_WISPY, CLOUD_DETAIL_MEAN_BILLOWY, billowy);',
      'if(weather.detailWeight > 0.0){',
        'float detail = texture(cloudDetailNoise, weather.noisePosition / MID_CLOUD_DETAIL_TILE).r;',
        'modifier = mix(modifier, mix(pow(detail, 6.0), 1.0 - detail, billowy), weather.detailWeight);',
      '}',
      'density = cloudErodeDetail(density, modifier * midCloudKey(MID_CLOUD_DETAIL_AMOUNT));',
      'return density * weather.fade * midCloudKey(MID_CLOUD_DENSITY_SCALE);',
    '}',

    '//Both decks together, for the march and its light samples. A point can only be in',
    '//one deck unless a tower from the low deck punches up into the mid one.',
    'bool cloudMayHaveDensity(vec3 q, float distance){',
      'return cloudLowMayHaveDensity(q, distance) || midCloudMayHaveDensity(q, distance);',
    '}',

    'float cloudDensityCheap(vec3 q, float distance){',
      'return cloudLowDensityCheap(q, distance) + midCloudDensityCheap(q, distance);',
    '}',

    'float cloudDensityFull(vec3 q, float distance){',
      'float heightFraction;',
      'return cloudLowDensityFull(q, distance, heightFraction) + midCloudDensityFull(q, distance);',
    '}',
  ].join('\n')
};

StarrySky.Materials.Clouds.cloudShadowMap = {
  uniforms: function(){
    return {
      sunPosition: {value: new THREE.Vector3()},
      moonPosition: {value: new THREE.Vector3()},
      cloudShadowMapExtent: {value: 64000.0}

      //The cloud-density.glsl uniforms are shared with the march material by
      //CloudRenderer, so the shadows always belong to the clouds being drawn.
    };
  },
  vertexShader: [
    'varying vec2 vUv;',

    '//A full target quad. The cloud passes draw with a bare THREE.Camera whose matrices',
    "//are identity, so the plane's vertices are already in clip space.",
    'void main(){',
      'vUv = uv;',
      'gl_Position = vec4(position, 1.0);',
    '}',
  ].join('\n'),
  fragmentShader: function(){
    let originalGLSL = [
    'precision highp sampler3D;',

    '//Bakes how much sun and moon light gets through the mid deck, for everything',
    '//beneath it, into a map of the ground plane around the observer. Each texel is a',
    '//point in the middle of the deck, at the horizontal position the map covers there;',
    '//the shadow of the deck along each light is integrated through that point. The',
    "//march then looks it up where a sample's own ray towards the light crosses the",
    '//middle of the deck (see cloudShadowMapTransmittance in cloud-march.glsl), and',
    '//blurs it by reading a coarser mip the further below the deck the sample is.',
    '//',
    '//Transmittance goes in the map, never optical depth: blurring a shadow means',
    '//averaging the LIGHT that arrives from across a patch of cloud, and the mips',
    '//average whatever is stored. The mean of exp(-tau) is not exp(-mean tau).',
    '//',
    "//  r  sun, direct:  exp(-tau), the unscattered beam, sharp but for the sun's own",
    '//                   half degree',
    '//  g  sun, diffuse: the rest of what gets through, scattered forward. Diffusion',
    '//                   theory has the total through a slab at 1 / (1 + 0.75 (1 - g) tau),',
    '//                   g about 0.85 for droplets. It leaves the base of the deck in a',
    '//                   wide cone, so it is blurred over about the drop below the deck.',
    '//  b, a             the same for the moon',
    '//',
    '//The map is centred on the observer and moves with them. The wind is already in',
    '//the density (cloudNoiseOffset), so it is baked fresh every frame.',

    'varying vec2 vUv;',

    'uniform vec3 sunPosition;',
    'uniform vec3 moonPosition;',
    'uniform float cloudShadowMapExtent;     //Meters of ground the map spans, edge to edge',

    '//Matches CLOUD_DIFFUSION_K in cloud-march.glsl.',
    'const float CLOUD_SHADOW_DIFFUSION_K = 0.11;',
    'const int CLOUD_SHADOW_MAP_SAMPLES = 8;',

    '$cloudDensityFunctions',

    '//Direct and diffuse transmittance through the mid deck, along a light, through the',
    '//point c in the middle of the deck.',
    'vec2 cloudShadowMapBake(vec3 c, vec3 light){',
      'float cosLight = max(dot(light, cloudLocalUp(c)), 0.05);',
      'float midDepth = midCloudTop() - midCloudBase();',
      'float pathLength = min(midDepth / cosLight, 8.0 * midDepth);',
      'float stepLength = pathLength / float(CLOUD_SHADOW_MAP_SAMPLES);',
      'float opticalDepth = 0.0;',
      'for(int i = 0; i < CLOUD_SHADOW_MAP_SAMPLES; ++i){',
        'vec3 q = c + light * ((float(i) + 0.5) * stepLength - 0.5 * pathLength);',
        'opticalDepth += stepLength * midCloudDensityCheap(q, length(q));',
      '}',
      'float direct = exp(-opticalDepth);',
      'return vec2(direct, max(1.0 / (1.0 + CLOUD_SHADOW_DIFFUSION_K * opticalDepth) - direct, 0.0));',
    '}',

    'void main(){',
      '//A point in the middle of the deck, over this texel. The deck is a spherical',
      '//shell, so it sits a little lower in the local frame away from the observer.',
      'vec2 xz = (vUv - 0.5) * cloudShadowMapExtent;',
      'float middle = 0.5 * (midCloudBase() + midCloudTop());',
      'vec3 c = vec3(xz.x, middle - dot(xz, xz) / (2.0 * cloudObserverRadius), xz.y);',

      'gl_FragColor = vec4(cloudShadowMapBake(c, sunPosition), cloudShadowMapBake(c, moonPosition));',
    '}',
    ];

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      updatedLines.push(originalGLSL[i].replace(/\$cloudDensityFunctions/g, StarrySky.Materials.Clouds.cloudDensity.partialFragmentShader));
    }

    return updatedLines.join('\n');
  }
};

StarrySky.Materials.Clouds.cloudGroundShadowMap = {
  uniforms: function(){
    return {
      sunPosition: {value: new THREE.Vector3()},
      moonPosition: {value: new THREE.Vector3()},
      groundShadowCascade: {value: new THREE.Vector4(0.0, 0.0, 8000.0, 0.0)},
      groundShadowCentre: {value: new THREE.Vector2()},
      groundShadowPlaneHeight: {value: 0.0},
      groundShadowSunOn: {value: 1.0},
      groundShadowMoonOn: {value: 0.0}

      //The cloud-density.glsl uniforms are shared with the march material by
      //CloudRenderer, so the shadows always belong to the clouds being drawn.
    };
  },
  vertexShader: [
    'varying vec2 vUv;',

    '//A full target quad. The cloud passes draw with a bare THREE.Camera whose matrices',
    "//are identity, so the plane's vertices are already in clip space.",
    'void main(){',
      'vUv = uv;',
      'gl_Position = vec4(position, 1.0);',
    '}',
  ].join('\n'),
  fragmentShader: function(){
    let originalGLSL = [
    'precision highp sampler3D;',

    '//Bakes how much sun and moon light gets through BOTH cloud decks, for everything',
    '//beneath them -- the ground, the sea, every object, and later every sample of air',
    '//the god rays march through. This is the map the world reads (see',
    "//starry-world-lighting-pars.glsl); the mid deck's own map (cloud-shadow-map.glsl)",
    '//stays behind for the clouds.',
    '//',
    '//Each texel is a point on a reference plane at the lowest base any low cloud can',
    "//have (or the mid deck's base when there is no low deck). The light is integrated",
    '//up from there, through every deck, to the top. A point anywhere below the plane',
    '//finds its light by projecting itself along the light onto the plane and reading',
    '//the texel there, which is exact: nothing between it and the plane can shade it.',
    '//',
    '//Transmittance goes in the map, never optical depth, for the same reason as the',
    "//mid deck's map: the mips average the LIGHT that arrives from across a patch of",
    '//cloud, and the mean of exp(-tau) is not exp(-mean tau).',
    '//',
    '//  r  sun, direct:  exp(-tau)',
    '//  g  sun, diffuse: 1 / (1 + K tau) - direct, the forward scattered rest',
    '//  b, a             the same for the moon',
    '//',
    '//Two cascades in one array texture, one layer each, both centred on the observer:',
    '//a fine one for the shadows the eye actually resolves, and a wide one for the far',
    '//ground and the long shadows of a low sun.',
    '//',
    '//Each cascade is TOROIDAL in the cloud field. The clouds never change shape -- the',
    '//wind only slides the whole field (cloudNoiseOffset) -- so a texel is pinned to a',
    '//place in the field, at uv = fract(field / extent), and stays right however the',
    '//observer and the wind move. The window it covers is the extent around the',
    "//place the observer's own ray to the light crosses the plane, so the ground around",
    '//them reads the fine cascade even under a low sun, whose light reaches the plane',
    '//kilometres away from it. A texel that the window has wrapped onto a new place is refreshed when',
    '//CloudRenderer next bakes its strip of rows, a few frames later, out at the edge',
    '//where the wide cascade has taken over anyway. So each frame bakes a strip, not',
    '//the whole map.',

    'varying vec2 vUv;',

    'uniform vec3 sunPosition;',
    'uniform vec3 moonPosition;',
    'uniform vec4 groundShadowCascade;       //xy the observer in the cloud field (cloudNoiseOffset), meters; z extent, meters',
    'uniform vec2 groundShadowCentre;        //Centre of the window, sky frame meters from the observer',
    'uniform float groundShadowPlaneHeight;  //Meters above the observer',
    'uniform float groundShadowSunOn;        //1 while the sun can light the ground, else 0',
    'uniform float groundShadowMoonOn;       //1 while the moon can light the ground, else 0',

    '//Matches CLOUD_DIFFUSION_K in cloud-march.glsl and CLOUD_SHADOW_DIFFUSION_K in',
    '//cloud-shadow-map.glsl.',
    'const float CLOUD_GROUND_SHADOW_DIFFUSION_K = 0.11;',
    'const int CLOUD_GROUND_SHADOW_SAMPLES = 24;',
    '//A grazing light crosses the decks over tens of kilometres; past this the far fade',
    '//has taken the clouds anyway.',
    'const float CLOUD_GROUND_SHADOW_MAX_PATH = 60000.0;',
    '//The lowest a light is taken to stand, as the cosine of its zenith angle: a little',
    '//over a degree. Must match the floor on cosLight in starryCloudShadowAlong',
    '//(starry-world-lighting-pars.glsl), which finds its texel along the same ray.',
    'const float CLOUD_GROUND_SHADOW_MIN_COS_LIGHT = 0.02;',

    '$cloudDensityFunctions',

    '//Height span that holds any cloud at all, so no sample is spent in empty air.',
    'vec2 cloudGroundShadowSpan(){',
      'float bottom = 1e9;',
      'float top = -1e9;',
      'if(cloudCoverage > 0.0){',
        'bottom = cloudShellBaseHeight();',
        'top = cloudShellTopHeight();',
      '}',
      'if(midCloudCoverage > 0.0){',
        'bottom = min(bottom, midCloudBase());',
        'top = max(top, midCloudTop());',
      '}',
      'return vec2(bottom, top);',
    '}',

    '//Direct and diffuse transmittance through every deck, along a light, up from the',
    '//point c on the reference plane.',
    'vec2 cloudGroundShadowBake(vec3 c, vec3 light){',
      'vec2 span = cloudGroundShadowSpan();',
      'if(span.y <= span.x){',
        'return vec2(1.0, 0.0);',
      '}',
      'vec3 up = cloudLocalUp(c);',
      'float cosLight = dot(light, up);',
      '//A light lower than the floor is marched as if it stood AT the floor, direction and',
      '//all. Flooring the cosine alone left the samples running along the real light, over',
      "//a path measured for the floored one: a setting sun's samples never climbed as far",
      '//as the cloud base, found clear air, and the ground went from deep shadow to fully',
      '//lit over the last degree of every sunset -- at <sky-speed> 800 a flash of red',
      '//sunlight eight frames long (measured 2026-11-09: the mean beam over 3km of ground',
      '//0.03 with the sun 2 degrees up, 0.21 at 0.14 degrees, 1.0 at 0.06). And "up" is',
      '//the vertical at this texel, tens of kilometres from the observer, where the sun is',
      '//up to half a degree higher or lower than it is for them: the far texels of the wide',
      "//cascade let go first, which showed as the deck's mean climbing a second earlier.",
      'if(cosLight < CLOUD_GROUND_SHADOW_MIN_COS_LIGHT){',
        'vec3 level = light - cosLight * up;',
        'float levelLength = length(level);',
        'if(levelLength < 1e-4){',
          '//Straight below: nothing of this light arrives, and nothing reads it.',
          'return vec2(1.0, 0.0);',
        '}',
        'cosLight = CLOUD_GROUND_SHADOW_MIN_COS_LIGHT;',
        'light = (level / levelLength) * sqrt(1.0 - cosLight * cosLight) + cosLight * up;',
      '}',
      'float h = cloudHeight(c);',
      'float start = max(span.x - h, 0.0) / cosLight;',
      'float end = min(max(span.y - h, 0.0) / cosLight, CLOUD_GROUND_SHADOW_MAX_PATH);',
      'if(end <= start){',
        'return vec2(1.0, 0.0);',
      '}',
      'float stepLength = (end - start) / float(CLOUD_GROUND_SHADOW_SAMPLES);',
      'float opticalDepth = 0.0;',
      'for(int i = 0; i < CLOUD_GROUND_SHADOW_SAMPLES; ++i){',
        'vec3 q = c + light * (start + (float(i) + 0.5) * stepLength);',
        'opticalDepth += stepLength * cloudDensityCheap(q, length(q));',
      '}',
      'float direct = exp(-opticalDepth);',
      'return vec2(direct, max(1.0 / (1.0 + CLOUD_GROUND_SHADOW_DIFFUSION_K * opticalDepth) - direct, 0.0));',
    '}',

    'void main(){',
      "//The place in the field this texel is pinned to, nearest the window's centre, and",
      '//so where it is in the frame around the observer. Then a point on the reference plane there;',
      '//the plane is a spherical shell, so it sits a little lower away from the observer.',
      'float extent = groundShadowCascade.z;',
      'vec2 xz = vUv * extent - groundShadowCascade.xy;',
      'xz -= extent * floor((xz - groundShadowCentre) / extent + 0.5);',
      'vec3 c = vec3(xz.x, groundShadowPlaneHeight - dot(xz, xz) / (2.0 * cloudObserverRadius), xz.y);',

      'vec2 sun = groundShadowSunOn > 0.5 ? cloudGroundShadowBake(c, sunPosition) : vec2(1.0, 0.0);',
      'vec2 moon = groundShadowMoonOn > 0.5 ? cloudGroundShadowBake(c, moonPosition) : vec2(1.0, 0.0);',
      'gl_FragColor = vec4(sun, moon);',
    '}',
    ];

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      updatedLines.push(originalGLSL[i].replace(/\$cloudDensityFunctions/g, StarrySky.Materials.Clouds.cloudDensity.partialFragmentShader));
    }

    return updatedLines.join('\n');
  }
};

StarrySky.Materials.Clouds.cloudMarch = {
  uniforms: function(){
    return {
      sunPosition: {value: new THREE.Vector3()},
      moonPosition: {value: new THREE.Vector3()},
      sunHorizonFade: {value: 1.0},
      moonHorizonFade: {value: 1.0},
      scatteringSunIntensity: {value: 20.0},
      scatteringMoonIntensity: {value: 1.4},
      moonLightColor: {value: new THREE.Vector3()},
      mieInscatteringSum: {value: null},
      rayleighInscatteringSum: {value: null},
      transmittance: {value: null},
      blueNoiseTexture: {value: null},
      numberOfCloudMarchSteps: {value: 32.0},
      cloudShadowMap: {value: null},
      cloudShadowMapExtent: {value: 64000.0},

      //cloud-density.glsl
      cloudBaseNoise: {value: null},
      cloudDetailNoise: {value: null},
      cloudWeatherMap: {value: null},
      cloudCoverage: {value: 0.5},
      cloudType: {value: 0.5},
      cloudStartHeight: {value: 1000.0},
      cloudEndHeight: {value: 2500.0},
      cloudFadeInEndPercent: {value: 0.1},
      cloudFadeOutStartPercent: {value: 0.9},
      cloudCutoffDistance: {value: 160000.0},
      cloudObserverRadius: {value: 6366700.0},
      cloudNoiseOffset: {value: new THREE.Vector2()},
      cloudWindDirection: {value: new THREE.Vector2(1.0, 0.0)},
      midCloudCoverage: {value: 0.0},
      midCloudType: {value: 0.0},
      midCloudHeight: {value: 4000.0},

      cloudJitter: {value: new THREE.Vector2()},
      cloudMarchTexelSize: {value: new THREE.Vector2()},
      cloudFrame: {value: 0.0},
      cloudCheckerboardParity: {value: -1},
      cloudAmortizeSide: {value: 0},
      cloudAmortizeOffscreenSide: {value: 0},
      cloudAmortizeFrame: {value: 0},
      cloudAmortizeOffset: {value: [0, 0]},
      cloudAmortizePacked: {value: null},
      cloudAmortizePackedDepth: {value: null},
      cloudAmortizeHistory: {value: null},
      cloudAmortizeHistoryDepth: {value: null},
      cloudAmortizeShift: {value: new THREE.Vector3()},
      cloudAmortizeHeight: {value: 1500.0},
      cloudAmortizeMidHeight: {value: 4000.0},
      cloudAmortizeMidSplit: {value: 1e9},
      cloudViewForward: {value: new THREE.Vector3(0.0, 0.0, 1.0)},
      cloudViewCosHalfAngle: {value: -1.0},
      cloudAmbientPass: {value: false},
      cloudMidSkyPass: {value: false},
      cloudPreviousMap: {value: null},
      cloudMidSkyMap: {value: null},
      cloudAmbientMap: {value: null},
      cloudGroundAlbedo: {value: new THREE.Vector3(0.05, 0.02, 0.0)}
    };
  },
  vertexShader: [
    'varying vec2 vUv;',

    '//A full target quad. The cloud passes draw with a bare THREE.Camera whose matrices',
    "//are identity, so the plane's vertices are already in clip space.",
    'void main(){',
      'vUv = uv;',
      'gl_Position = vec4(position, 1.0);',
    '}',
  ].join('\n'),
  fragmentShader: function(atmosphereFunctions){
    let originalGLSL = [
    'precision highp sampler3D;',

    '//Clouds are marched into a view independent map of the upper hemisphere rather',
    '//than per screen pixel. One map then serves the sky dome, the sun pass, the moon',
    '//pass and both eyes in VR, and turning your head needs no reprojection at all.',
    '//This pass marches the map at half resolution; cloud-resolve.glsl then upsamples',
    '//it with a temporal filter. What the clouds ARE -- coverage, species, noise -- lives',
    '//in cloud-density.glsl, shared with the cloud shadow map; this file is only about',
    '//marching through them and lighting them.',
    '//',
    '//The map is a stereographic projection from the nadir, which needs no trig in',
    '//either direction and is conformal, so texels stay square. It puts twice as many',
    '//texels per degree on the horizon as at the zenith -- the horizon is where clouds',
    '//are foreshortened and where people actually look. THETA_MAX is 94 degrees from',
    '//the zenith, so four degrees below the horizon are kept as a guard band for the',
    '//bilinear filter. CLOUD_MAP_K = tan(THETA_MAX / 2), and it must match the',
    '//constant of the same name in cloud-resolve.glsl, atmosphere-pass.glsl and',
    '//CloudRenderer.js.',

    'varying vec2 vUv;',

    'uniform vec3 sunPosition;',
    'uniform vec3 moonPosition;',
    'uniform float sunHorizonFade;',
    'uniform float moonHorizonFade;',
    'uniform float scatteringMoonIntensity;',
    'uniform float scatteringSunIntensity;',
    'uniform vec3 moonLightColor;',
    'uniform sampler3D mieInscatteringSum;',
    'uniform sampler3D rayleighInscatteringSum;',
    'uniform sampler2D transmittance;',
    'uniform sampler2D blueNoiseTexture;',
    'uniform float numberOfCloudMarchSteps;',

    '//Map and temporal parameters',
    'uniform vec2 cloudJitter;           //Sub texel offset this frame, in march texels, [-0.5, 0.5]',
    'uniform vec2 cloudMarchTexelSize;   //1 / march map size',
    'uniform float cloudFrame;           //Frame counter, drives the temporal blue noise walk',
    '//Checkerboard: the march target is half as wide as the march map, and each texel of it',
    '//marches one of a horizontal pair -- the left one where the row plus this parity is even,',
    '//the right one where it is odd. The resolve knows the pattern and fills the gaps from',
    '//the neighbours and the history. -1 marches every texel, as the mid deck pass does.',
    'uniform int cloudCheckerboardParity;',

    '//Sky light (cloudMeanSkyRadiance). Each frame this same material is drawn twice more',
    '//before the march: into a 32^2 map of the mid deck alone (cloudMidSkyPass: the low deck',
    '//switched off, no jitter), and into three texels holding the mean radiance of three',
    '//skies (cloudAmbientPass). The march reads those texels back.',
    '//Amortized march (cloudAmortizeSide > 0, in place of the checkerboard). The march map is',
    '//kept from frame to frame: each frame marches one texel in every side x side block, in',
    '//Bayer order so the fresh texels of consecutive frames sit far apart, and carries every',
    "//other texel over from last frame's map, moved along with the wind and the camera exactly",
    '//as the resolve moves its history.',
    '//',
    '//IN TWO PASSES, AND THAT IS NOT OPTIONAL. Marching one texel in sixteen in place leaves',
    '//nearly every warp holding one marching fragment, so nearly every warp pays for the whole',
    '//march: measured at 4K, 1/16 of the rays cost 84% of the time. So the march draws into a',
    '//PACKED target, one fragment per block, every fragment working; then the merge pass (this',
    '//file built with CLOUD_AMORTIZE_MERGE) writes the full map, taking the packed sample where this',
    '//frame marched and the carried history everywhere else. Off screen blocks skip whole',
    '//cycles in coarse tiles, so the skipping is coherent across a warp too. Every texel is marched again within side^2 frames,',
    '//which bounds how stale it can get. Directions off screen -- needed only by reflections,',
    '//the environment capture and the ground, which all see the map blurred -- use the wider',
    '//offscreen side and are refreshed that much less often. Lighting is three quarters of the',
    '//march, and none of it changes faster than the clouds drift.',
    'uniform int cloudAmortizeSide;            //0: off',
    'uniform int cloudAmortizeOffscreenSide;',
    'uniform int cloudAmortizeFrame;',
    "uniform ivec2 cloudAmortizeOffset;        //This frame's texel within each block (the Bayer position of frame % side^2)",
    '//The merge is its own program rather than a uniform branch so that its four maps do not',
    '//count against the march, which has eleven of its own. WebGL2 only guarantees sixteen',
    '//texture units, and sixteen is all that Chrome on Windows (Direct3D 11) ever offers.',
    '#ifdef CLOUD_AMORTIZE_MERGE',
    "uniform sampler2D cloudAmortizePacked;    //This frame's packed march, one texel per block",
    'uniform sampler2D cloudAmortizePackedDepth;',
    "uniform sampler2D cloudAmortizeHistory;      //Last frame's march map",
    'uniform sampler2D cloudAmortizeHistoryDepth; //...and its depths, km',
    'uniform vec3 cloudAmortizeShift;          //Camera motion minus wind motion since last frame, sky frame, meters',
    'uniform float cloudAmortizeHeight;        //Middle of the low deck, meters above the observer',
    'uniform float cloudAmortizeMidHeight;     //Middle of the mid deck',
    'uniform float cloudAmortizeMidSplit;      //Cloud above this moves with the mid deck',
    '#endif',
    'uniform vec3 cloudViewForward;            //Camera forward, sky frame',
    'uniform float cloudViewCosHalfAngle;      //cos of the half angle of the cone counted as on screen',

    'uniform bool cloudAmbientPass;',
    'uniform bool cloudMidSkyPass;',
    "uniform sampler2D cloudPreviousMap;  //Last frame's resolved map, both decks",
    "uniform sampler2D cloudMidSkyMap;    //Last frame's mid deck alone",
    'uniform sampler2D cloudAmbientMap;   //3 x 1, see cloudMeanSkyRadiance',
    'uniform vec3 cloudGroundAlbedo;      //<sky-ground-color>, linear',

    '//A second output: how far away the cloud in each texel is, for the temporal resolve',
    '//to reproject it by (cloud-resolve.glsl). Kilometres, so a half float holds it to a',
    '//tenth of a percent. Written as 0 where there is no cloud.',
    'layout(location = 1) out highp vec4 cloudDepthOutput;',
    'float cloudMarchDepth = 0.0;',
    '//The march map texel this fragment stands for, which is not gl_FragCoord under the checkerboard.',
    'ivec2 cloudMarchTexel;',

    'const float CLOUD_MAP_K = 1.0723687100246826;',
    'const float GOLDEN_RATIO_CONJUGATE = 0.61803398875;',

    '//Step length is ADAPTIVE. Inside cloud a step is the tag layer thickness divided by',
    '//<sky-cloud-raymarch-steps> (47m by default), growing with distance by this many',
    '//meters per meter so far clouds, which are small on screen, cost less. The old',
    '//march spread a fixed step count over the whole path through the layer, which at',
    '//low elevations is 15 to 60km -- steps of 250m and more, three or four samples',
    '//across a kilometre wide cumulus, and the banding and shimmer that came with it.',
    'const float CLOUD_STEP_GROWTH = 0.004;',

    '//Through clear air the march strides this many steps at a time on the cheap',
    '//density, after this many empty samples in a row, and backs up when it lands in',
    '//cloud so the leading edge is still met at the fine step.',
    'const float CLOUD_EMPTY_STRIDE = 3.0;',
    'const int CLOUD_EMPTY_RUN_BEFORE_STRIDE = 2;',

    '//Hard ceiling on loop iterations. Opaque cloud ends the march early, and clear air',
    '//is crossed in strides, so this is rarely reached; when it is, it is on grazing',
    '//rays out at the horizon where the clouds have already faded into the haze.',
    'const int MAX_CLOUD_MARCH_STEPS = 192;',

    '//The lit skin of a cloud is only 5 to 20m deep, but out past 12km a step is 160m',
    '//and more, so the first sample inside a cloud landed anywhere from its sunlit face',
    "//to well inside it, wherever this frame's jitter put it -- the far clouds shimmered",
    '//even with the sky stopped. So on entering a cloud the march bisects back to its',
    '//surface on the cheap density and comes through the skin at this fraction of the',
    '//base step, at every distance, until the view transmittance falls below',
    '//CLOUD_SKIN_TRANSMITTANCE. Measured against letting the skin step grow with',
    '//distance (a quarter of the grown step) and stopping at 0.5: that was about 5% of',
    '//the frame, this about 20%, for a third less horizon shimmer again.',
    'const float CLOUD_SKIN_STEP_FRACTION = 0.5;',
    'const float CLOUD_SKIN_TRANSMITTANCE = 0.2;',
    'const int CLOUD_SKIN_BISECTIONS = 4;',

    '$atmosphericFunctions',

    '$cloudDensityFunctions',

    'float henyeyGreenstein(float g, float cosTheta){',
      'float t = 1.0 + g * g - 2.0 * g * cosTheta;',
      'return ONE_OVER_FOUR_PI * (1.0 - g * g) / (t * sqrt(t));',
    '}',

    '//Two lobe phase function (takram three-clouds): a forward lobe for the bright',
    '//silver edges towards the sun and a gentle backward lobe for the lit faces away',
    '//from it. attenuation scales both g towards isotropic for the higher multiple',
    '//scattering octaves, which have been scattered round too many times to remember',
    '//where the light came from.',
    'const float CLOUD_PHASE_FORWARD_G = 0.7;',
    'const float CLOUD_PHASE_BACKWARD_G = -0.2;',
    'const float CLOUD_PHASE_MIX = 0.5;',
    'float cloudPhase(float cosTheta, float attenuation){',
      'return mix(henyeyGreenstein(CLOUD_PHASE_FORWARD_G * attenuation, cosTheta), henyeyGreenstein(CLOUD_PHASE_BACKWARD_G * attenuation, cosTheta), CLOUD_PHASE_MIX);',
    '}',

    "//Multiple scattering, Wrenninge's octaves (Oz: The Great and Volumetric, 2013) as in",
    '//Frostbite, Nubis and takram: each octave carries half the energy of the one before,',
    '//sees half the optical depth to the light, and half the anisotropy. Eight octaves is',
    "//takram's high preset. It is the far octaves that let light soak deep into a thick",
    '//cloud, so its shadow side glows grey instead of going black; with only two, the',
    '//missing energy had to be put back by hand with gain knobs.',
    '//',
    '//Deep inside a big cloud even eight octaves fall short: they decay exponentially,',
    '//and 1.5km of cumulus between a base and the sun is an optical depth of about 45,',
    '//where the last octave is down to 1/128 * e^-0.35. Diffusion theory has the true',
    '//asymptote, a transmission of 1 / (1 + 0.75 (1 - g) tau) through a slab, with g',
    '//about 0.85 for cloud droplets -- 17% at tau 45, which is why the base of a sunlit',
    '//cumulus is grey rather than black. Without it the bases were lit by the blue sky',
    '//alone and read as translucent blue.',
    '//',
    '//At full strength, though, it took over from a tau of about 3 and lit every shadow',
    '//side and base at a quarter of a sunlit face, well ahead of the octaves (at the',
    '//tau of 16 the density probe finds under a cumulus, 0.029 against 0.007). The slab',
    '//transmission is the light that makes it out through the far side; the radiance',
    '//scattered at a point inside is less. CLOUD_DIFFUSION_WEIGHT scales it down, so the',
    '//floor only catches the deep interior and the lit skin keeps the octaves.',
    '//',
    '//Returned split in two, the first octave and everything else, since the two see the',
    "//mid deck's shadow at different sharpness (midCloudShadow).",
    'const int CLOUD_MS_OCTAVES = 8;',
    'const float CLOUD_DIFFUSION_K = 0.11;',
    'const float CLOUD_DIFFUSION_WEIGHT = 0.5;',
    '//',
    '//The phase of each octave depends only on the angle between the ray and the light,',
    '//which is the same at every step of a ray, so cloudPhaseOctaves works them out once per',
    '//ray and light: sixteen Henyey-Greensteins, each with a square root and a divide, had',
    '//been evaluated again at every lit step.',
    'void cloudPhaseOctaves(float cosTheta, out float phases[CLOUD_MS_OCTAVES]){',
      'float c = 1.0;',
      'for(int i = 0; i < CLOUD_MS_OCTAVES; ++i){',
        'phases[i] = cloudPhase(cosTheta, c);',
        'c *= 0.5;',
      '}',
    '}',

    'vec2 cloudMultipleScattering(float opticalDepth, float phases[CLOUD_MS_OCTAVES]){',
      'float scattering = 0.0;',
      'float a = 1.0;',
      'float b = 1.0;',
      'for(int i = 0; i < CLOUD_MS_OCTAVES; ++i){',
        'scattering += a * exp(-opticalDepth * b) * phases[i];',
        'a *= 0.5;',
        'b *= 0.5;',
      '}',
      'float single = exp(-opticalDepth) * phases[0];',
      'scattering = max(scattering, CLOUD_DIFFUSION_WEIGHT * ONE_OVER_FOUR_PI / (1.0 + CLOUD_DIFFUSION_K * opticalDepth));',
      'return vec2(single, scattering - single);',
    '}',

    '//Optical depth from a point towards a light. Five segments, each twice the length of',
    '//the one before (40m to 640m, 1.24km in all), the first two on the full density so',
    '//neighbouring billows shade each other, the rest on the cheap one. Towering species',
    '//add a long segment that reaches up through the tower (longReach grows with the',
    "//species' depth; 1 for cumulus, which does not need it). Each sample sits at the",
    '//middle of its segment. They used to slide along it from frame to frame, for the',
    '//temporal filter to integrate, but under a base, at a tau near 16, exp(-tau) swings',
    '//so far with where the samples land that the filter left a mottle of light and dark',
    '//cells across it; midpoints showed no banding in its place.',
    'float cloudLightOpticalDepth(vec3 p, vec3 light, float t, float longReach){',
      'float opticalDepth = 40.0 * cloudDensityFull(p + light * 20.0, t)',
        '+ 80.0 * cloudDensityFull(p + light * 80.0, t)',
        '+ 160.0 * cloudDensityCheap(p + light * 200.0, t)',
        '+ 320.0 * cloudDensityCheap(p + light * 440.0, t)',
        '+ 640.0 * cloudDensityCheap(p + light * 920.0, t);',
      'if(longReach > 1.0){',
        'float longLength = 1800.0 * (longReach - 1.0);',
        'opticalDepth += longLength * cloudDensityCheap(p + light * (1240.0 + 0.5 * longLength), t);',
      '}',
      'return opticalDepth;',
    '}',

    '//How much of a light gets through the mid deck to a point below it, from the shadow',
    '//map (cloud-shadow-map.glsl). Two answers: sharp for the light scattered once, near',
    '//the surface of the cloud it lands on, and soft for the multiple scattering, which',
    '//has wandered a few hundred meters through that cloud first and so no longer knows',
    '//exactly where the shadow edge was. Read sharp everywhere, shadow lanes ran straight',
    '//through the bodies of the cumulus below.',
    '//',
    '//Each part is blurred by its own physics, by reading a coarser mip:',
    '//  direct   the unscattered beam, blurred by the size of the light, 0.27 degrees',
    '//           in radius for the sun and moon alike -- 10 to 20m at 2km -- but by no',
    '//           less than CLOUD_DIRECT_SHADOW_MIN_BLUR. At its true sharpness the dappled',
    '//           sunlight through an altocumulus deck lay on the cumulus below as flat',
    '//           warm and grey patches with hard edges, which read as a posterized palette.',
    '//  diffuse  scattered forward through the deck and out of its base in a wide,',
    '//           nearly Lambertian cone, so a point below sees it averaged over a disk',
    "//           about as wide as its drop below the deck: half of a Lambertian disk's",
    '//           light arrives from within a radius equal to the drop',
    '//  interior the multiple scattering octaves also see the direct beam smeared over',
    '//           CLOUD_INTERIOR_SHADOW_BLUR, the scale light diffuses over inside cumulus.',
    '//           The transport mean free path there is 1 / (sigma (1 - g)), 70 to 130m,',
    '//           and diffused light spreads sideways about as far as it has gone in: a',
    '//           kilometre or so into the bodies we see. 250m, the scale of the skin,',
    '//           still printed the altocumulus pattern on them.',
    '//The first, exact form sampled the deck at five points: its diffuse floor could not',
    '//blur (five points kilometres apart only average five unrelated spots), and the',
    '//sharp direct beam cut every edge anyway.',
    'uniform sampler2D cloudShadowMap;',
    'uniform float cloudShadowMapExtent;     //Meters of ground the map spans, edge to edge',
    'const float CLOUD_LIGHT_ANGULAR_RADIUS = 0.00465;',
    'const float CLOUD_INTERIOR_SHADOW_BLUR = 1000.0;',
    'const float CLOUD_DIRECT_SHADOW_MIN_BLUR = 150.0;',
    'vec2 midCloudShadow(vec3 p, vec3 light, bool isMoon){',
      'if(midCloudCoverage <= 0.0){',
        'return vec2(1.0);',
      '}',
      'float h = cloudHeight(p);',
      '//Inside the deck, its own cells shade each other through the light march.',
      'if(h >= midCloudBase()){',
        'return vec2(1.0);',
      '}',
      'float middle = 0.5 * (midCloudBase() + midCloudTop());',
      'float cosLight = max(dot(light, cloudLocalUp(p)), 0.05);',
      'float drop = middle - h;',
      'float reach = drop / cosLight;',
      'vec2 uv = (p.xz + light.xz * reach) / cloudShadowMapExtent + 0.5;',
      'float texel = cloudShadowMapExtent / float(textureSize(cloudShadowMap, 0).x);',

      '//Mip level for a blur of this radius: a mip texel is its diameter.',
      'float directRadius = max(reach * CLOUD_LIGHT_ANGULAR_RADIUS, CLOUD_DIRECT_SHADOW_MIN_BLUR);',
      'float lodDirect = log2(max(2.0 * directRadius / texel, 1.0));',
      'float lodInterior = log2(max(2.0 * max(directRadius, CLOUD_INTERIOR_SHADOW_BLUR) / texel, 1.0));',
      'float lodDiffuse = log2(max(2.0 * drop / texel, 1.0));',
      'vec4 sharp = textureLod(cloudShadowMap, uv, lodDirect);',
      'vec4 interior = textureLod(cloudShadowMap, uv, lodInterior);',
      'vec4 diffuse = textureLod(cloudShadowMap, uv, lodDiffuse);',

      "//Past the edge of the map, the deck's mean over the whole map. The map grows as the",
      '//light gets lower (CloudRenderer), so this is only ever for far clouds; over a narrow',
      '//band at the edge it cut sunset cumulus into hard orange and grey patches.',
      'vec4 mean = textureLod(cloudShadowMap, vec2(0.5), 16.0);',
      'float outside = smoothstep(0.3, 0.5, max(abs(uv.x - 0.5), abs(uv.y - 0.5)));',
      'sharp = mix(sharp, mean, outside);',
      'interior = mix(interior, mean, outside);',
      'diffuse = mix(diffuse, mean, outside);',

      'vec2 d = isMoon ? vec2(sharp.b, interior.b) : vec2(sharp.r, interior.r);',
      'return d + (isMoon ? diffuse.a : diffuse.g);',
    '}',

    '//Sky radiance towards a direction, from the same inscattering tables and in the same',
    '//units as the sky itself (and the fog below), for one light.',
    'vec3 cloudSkyRadiance(vec3 direction, vec3 lightPosition, float yObserver, sampler3D mieTable, sampler3D rayleighTable){',
      'vec3 uv3 = vec3(parameterizationOfCosOfViewZenithToX(max(direction.y, 0.0)), yObserver, parameterizationOfCosOfSourceZenithToZ(lightPosition.y));',
      'float cosTheta = dot(direction, lightPosition);',
      'float miePhase = miePhaseFunction(cosTheta);',
      '//Soft cap on the Mie peak, as for the fog: one of these samples landing near the',
      '//sun would otherwise have it dominate the whole average.',
      'miePhase = miePhase / (1.0 + miePhase * 0.1);',
      'return miePhase * texture(mieTable, uv3).rgb + rayleighPhaseFunction(cosTheta) * texture(rayleighTable, uv3).rgb;',
    '}',

    "//The sky's own light, with the same fades as the sky pass and the fog below.",
    'vec3 cloudSkySunLight(){',
      'return vec3(sunHorizonFade * sunHorizonFade * smoothstep(-0.10, -0.02, sunPosition.y) * scatteringSunIntensity);',
    '}',

    'vec3 cloudSkyMoonLight(){',
      'return moonHorizonFade * moonHorizonFade * smoothstep(-0.10, -0.02, moonPosition.y) * scatteringMoonIntensity * moonLightColor;',
    '}',

    '//Mean radiance of the upper hemisphere as it actually looks from where the light',
    '//lands, in three versions, one per texel of cloudAmbientMap:',
    '//  0  the clear sky: what the mid deck sees, with nothing above it',
    '//  1  the clear sky behind the mid deck: what the low clouds see. It was the clear sky',
    '//     alone, so after sunset a cumulus under an altocumulus deck glowing pink could',
    '//     not see the glow and stayed a dark silhouette.',
    "//  2  everything, from last frame's resolved map: what the ground sees, for the bounce",
    '//     light under the clouds.',
    '//Not the resolved map for the low clouds as well: that is the view from the ground, of',
    '//the dark undersides of the cumulus, and near the horizon mostly of cumulus -- none of',
    '//which a cumulus two kilometres up can see. Tried: it darkened every cloud, and took',
    '//the bright twilight horizon away from them.',
    '//',
    "//The maps are premultiplied and in the sky's own units, so each direction is",
    '//sky (1 - a) + rgb. Clouds lit by other clouds is a feedback loop, but a stable one:',
    '//sky light is at most half of what lights a cloud, so it settles in a frame or two.',
    '//Over 144 directions uniform in solid angle (twelve rings evenly spaced in the cosine',
    '//of the zenith angle): altocumulus cells are small enough that a dozen directions, as',
    '//there were, would flicker as they drifted across.',
    'vec3 cloudMeanSkyRadiance(int sky){',
      'float yObserver = parameterizationOfHeightToY(cloudObserverRadius * METERS_TO_KM);',
      'vec3 sunLight = cloudSkySunLight();',
      'vec3 moonLight = cloudSkyMoonLight();',
      'vec3 sum = vec3(0.0);',
      'for(int ring = 0; ring < 12; ++ring){',
        'float y = (float(ring) + 0.5) / 12.0;',
        'float r = sqrt(1.0 - y * y);',
        'for(int k = 0; k < 12; ++k){',
          'float phi = PI_TIMES_TWO * (float(k) + 0.5 * float(ring & 1)) / 12.0;',
          'vec3 direction = vec3(r * cos(phi), y, r * sin(phi));',
          'vec3 skyLight = sunLight * cloudSkyRadiance(direction, sunPosition, yObserver, mieInscatteringSum, rayleighInscatteringSum);',
          'skyLight += moonLight * cloudSkyRadiance(direction, moonPosition, yObserver, mieInscatteringSum, rayleighInscatteringSum);',
          'vec2 uv = 0.5 + 0.5 * direction.xz / ((1.0 + direction.y) * CLOUD_MAP_K);',
          'vec4 cloud = vec4(0.0);',
          'if(sky == 1){',
            'cloud = textureLod(cloudMidSkyMap, uv, 0.0);',
          '}',
          'else if(sky == 2){',
            'cloud = textureLod(cloudPreviousMap, uv, 0.0);',
          '}',
          'sum += skyLight * (1.0 - cloud.a) + cloud.rgb;',
        '}',
      '}',
      'return sum / 144.0;',
    '}',

    'vec4 cloudRayMarcher(vec3 rayDirection, vec3 sunSourceColor, vec3 moonSourceColor, vec3 midSunSourceColor, vec3 midMoonSourceColor){',
      'float mu = rayDirection.y;',
      '//The ray crosses the low shell and then the mid one. Where they do not overlap the',
      '//march jumps the clear air between them (gapStart to gapEnd).',
      'const float CLOUD_NO_INTERVAL = 1e30;',
      'float lowStart = CLOUD_NO_INTERVAL;',
      'float lowEnd = -CLOUD_NO_INTERVAL;',
      'if(cloudCoverage > 0.0 && !cloudMidSkyPass){',
        'lowStart = cloudDistanceToHeight(mu, cloudShellBaseHeight());',
        'lowEnd = cloudDistanceToHeight(mu, cloudShellTopHeight());',
      '}',
      'float midStart = CLOUD_NO_INTERVAL;',
      'float midEnd = -CLOUD_NO_INTERVAL;',
      'if(midCloudCoverage > 0.0){',
        'midStart = cloudDistanceToHeight(mu, midCloudBase());',
        'midEnd = cloudDistanceToHeight(mu, midCloudTop());',
      '}',
      'float tStart = min(lowStart, midStart);',
      'float tEnd = min(max(lowEnd, midEnd), cloudCutoffDistance);',
      'if(tStart >= tEnd){',
        'return vec4(0.0);',
      '}',
      'float gapStart = lowEnd;',
      'float gapEnd = midStart;',
      'float midSwitch = midStart;',

      '//See CLOUD_STEP_GROWTH. <sky-cloud-raymarch-steps> is how many steps cross a',
      '//1500m cumulus, 47m at the default of 32; towering species step coarser',
      '//(cloudStepScale in cloud-density.glsl).',
      'const float CLOUD_STEP_REFERENCE_DEPTH = 1500.0;',
      'float baseStep = CLOUD_STEP_REFERENCE_DEPTH * cloudStepScale() / numberOfCloudMarchSteps;',
      '//How far the long shadow samples reach: 1 for cumulus, 5.5 for a 10km tower.',
      'float longShadowReach = max((cloudSpeciesTop(cloudType) - cloudSpeciesBase(cloudType)) / 1800.0, 1.0);',

      'float rayTransmittance = 1.0;',
      'vec3 luminance = vec3(0.0);',

      '//Transmittance weighted mean depth, for atmospheric perspective. First contact',
      '//put the fog at the leading wisp, which under-fogs the body behind it -- badly so',
      '//for clouds a hundred kilometres out, where the body can be kilometres deeper.',
      'float depthWeightSum = 0.0;',
      'float weightedDepth = 0.0;',

      '// Dual-light path: compute sun and moon contributions independently and',
      '// sum them at each step, so nothing jumps where the sun hands over to the moon.',
      '// Skip flags are uniform across all pixels, so the branch is free.',
      '//',
      '// Sign convention: light positions are direction vectors FROM origin TO',
      '// sun/moon. rayDirection is camera-into-scene. cosViewLight = dot(rayDir,',
      '// lightDir) is the cos of the scattering angle: +1 = looking AT light',
      '// (forward peak / silver), -1 = looking away (backward lobe).',
      'bool computeSun = dot(sunSourceColor + midSunSourceColor, vec3(1.0)) > 0.0;',
      'bool computeMoon = dot(moonSourceColor + midMoonSourceColor, vec3(1.0)) > 0.0;',
      'float cosViewSunLight = dot(rayDirection, sunPosition);',
      'float cosViewMoonLight = dot(rayDirection, moonPosition);',
      'float sunPhases[CLOUD_MS_OCTAVES];',
      'float moonPhases[CLOUD_MS_OCTAVES];',
      'cloudPhaseOctaves(cosViewSunLight, sunPhases);',
      'cloudPhaseOctaves(cosViewMoonLight, moonPhases);',

      '//Jitter starting position using blue noise (before the loop). Full-step',
      '//jitter is required -- half-step let visible banding rings through. The',
      '//buzz that full jitter leaves behind is what the TAA resolve averages out:',
      '//blue noise in space, plus a golden ratio walk in time, so every texel',
      '//visits [0, 1) evenly across frames instead of repeating one offset.',
      'float cloudBlueNoise = fract(texelFetch(blueNoiseTexture, cloudMarchTexel % 128, 0).r + cloudFrame * GOLDEN_RATIO_CONJUGATE);',
      'float t = tStart + cloudBlueNoise * max(baseStep, tStart * CLOUD_STEP_GROWTH);',

      "//Sky light, in the sky's own units: the mean radiance of the upper hemisphere, from",
      '//the same tables and with the same fades as the sky and the fog. Same for every',
      '//step of this ray, so worked out once. It used to be the hemisphere light that',
      '//lights the scene, which is gamma encoded and normalized to its own maximum --',
      '//no fixed relation to the sun at all, and the source of the grey-blue cast.',
      'float yObserver = parameterizationOfHeightToY(cloudObserverRadius * METERS_TO_KM);',
      'float fogGateSun = smoothstep(-0.10, -0.02, sunPosition.y);',
      'float fogGateMoon = smoothstep(-0.10, -0.02, moonPosition.y);',
      'vec3 clearSkyRadiance = texelFetch(cloudAmbientMap, ivec2(0, 0), 0).rgb;',
      'vec3 midSkyRadiance = texelFetch(cloudAmbientMap, ivec2(1, 0), 0).rgb;',
      'vec3 meanSkyRadiance = texelFetch(cloudAmbientMap, ivec2(2, 0), 0).rgb;',

      '//Light reflected up off the ground, for the cloud bases: the ground is lit by the',
      '//sun and moon through the atmosphere and by the whole sky (irradiance pi times its',
      "//mean radiance), and the sun's share is thinned by the clouds' own shadow, one",
      '//minus the coverage (takram). A Lambertian ground sends back albedo * E / pi, evenly',
      "//over the lower hemisphere. The albedo is the scene's own <sky-ground-color>, as the",
      "//scene's lighting uses it. It was a fixed 0.3, pale sand, ten times the default dark",
      '//soil: bounce was two thirds of what lit the darkest cloud, and lifted every',
      '//shadowed base until the clouds spanned 3.5x from shade to sunlit top instead of the',
      '//5 to 8x of real cumulus.',
      'const float CLOUD_SKY_OCCLUSION_SOFTNESS = 0.25;',
      'vec3 sunGroundIrradiance = vec3(0.0);',
      'if(computeSun){',
        'sunGroundIrradiance += sunSourceColor * max(sunPosition.y, 0.0) * texture(transmittance, vec2(parameterizationOfCosOfViewZenithToX(max(sunPosition.y, 0.0)), yObserver)).rgb;',
      '}',
      'if(computeMoon){',
        'sunGroundIrradiance += moonSourceColor * max(moonPosition.y, 0.0) * texture(transmittance, vec2(parameterizationOfCosOfViewZenithToX(max(moonPosition.y, 0.0)), yObserver)).rgb;',
      '}',
      'vec3 groundRadiance = cloudGroundAlbedo * (meanSkyRadiance + (1.0 - cloudCoverage) * (1.0 - midCloudCoverage) * sunGroundIrradiance / PI);',

      'int emptyRun = 0;',
      '//For the skin (see CLOUD_SKIN_STEP_FRACTION): how far the last step went, whether',
      '//the last sample was clear air, and where a bisected surface was found.',
      'float lastStep = 0.0;',
      'bool wasEmpty = true;',
      'float approachEnd = -1.0;',
      'float skinStep = CLOUD_SKIN_STEP_FRACTION * baseStep;',
      '//A sheet has no skin: altostratus at 0.008/m has a mean free path of 125m, and',
      '//crossing it in the 23m steps meant for the 5 to 20m lit skin of a cumulus made an',
      '//overcast of it cost half as much again as the whole low deck. In the mid deck the',
      '//step is kept to at least half a mean free path, as much as the deck is a sheet;',
      '//altocumulus is unaffected.',
      'float midSheetStep = midCloudType * 0.5 / midCloudKey(MID_CLOUD_DENSITY_SCALE);',
      'for(int i = 0; i < MAX_CLOUD_MARCH_STEPS; ++i){',
        'if(t >= tEnd){',
          'break;',
        '}',
        "//Clear air between the decks: jump to the mid deck's base, jittered like the start",
        '//of the march, and let the skin bisection find the first cell from there.',
        'if(t > gapStart && t < gapEnd){',
          'float jump = cloudBlueNoise * max(baseStep, gapEnd * CLOUD_STEP_GROWTH);',
          't = gapEnd + jump;',
          'lastStep = jump;',
          'wasEmpty = true;',
          'emptyRun = 0;',
          'continue;',
        '}',
        'vec3 currentPosition = rayDirection * t;',
        '//Deeper into a cloud, whatever lies further along is seen through less and less',
        '//of it, so the step can open up as the view transmittance falls -- up to 3x once',
        '//the ray is mostly occluded.',
        'float rayDeltaT = max(baseStep, t * CLOUD_STEP_GROWTH) * (3.0 - 2.0 * rayTransmittance);',
        '//Coming up to a surface found by bisection, or in the skin just past it, step fine.',
        'bool inSkin = t < approachEnd + skinStep || (!wasEmpty && rayTransmittance > CLOUD_SKIN_TRANSMITTANCE);',
        'if(inSkin){',
          'rayDeltaT = min(rayDeltaT, skinStep);',
        '}',
        'if(midSheetStep > 0.0 && t >= midSwitch && cloudHeight(rayDirection * t) >= midCloudBase()){',
          'rayDeltaT = max(rayDeltaT, midSheetStep);',
        '}',

        '//Empty-space skip on the weather alone, which bounds the full density (the noise',
        '//only ever erodes). A miss means there is nothing to light at this sample. In a',
        '//long run of clear air, stride further.',
        'if(!cloudMayHaveDensity(currentPosition, t)){',
          '++emptyRun;',
          'wasEmpty = true;',
          'lastStep = (emptyRun > CLOUD_EMPTY_RUN_BEFORE_STRIDE && !inSkin) ? CLOUD_EMPTY_STRIDE * rayDeltaT : rayDeltaT;',
          't += lastStep;',
          'continue;',
        '}',
        'if(emptyRun > CLOUD_EMPTY_RUN_BEFORE_STRIDE && !inSkin){',
          "//A long stride may have jumped over the cloud's leading edge; back up to one",
          '//fine step past the last empty sample and come in at normal pace.',
          'emptyRun = 0;',
          't -= (CLOUD_EMPTY_STRIDE - 1.0) * rayDeltaT;',
          'lastStep = rayDeltaT;',
          'continue;',
        '}',
        'emptyRun = 0;',

        'float extinction = cloudDensityFull(currentPosition, t);',
        '//Just entered a cloud on a step longer than the skin step: find its surface',
        '//between the last clear sample and here, then come back in through the skin',
        '//from just outside it, jittered by a skin step rather than a whole step.',
        'if(extinction > 0.0 && wasEmpty && lastStep > 1.01 * skinStep){',
          'float outside = t - lastStep;',
          'float inside = t;',
          'for(int k = 0; k < CLOUD_SKIN_BISECTIONS; ++k){',
            'float middle = 0.5 * (outside + inside);',
            'if(cloudDensityCheap(rayDirection * middle, middle) > 0.0){',
              'inside = middle;',
            '}',
            'else{',
              'outside = middle;',
            '}',
          '}',
          'approachEnd = inside;',
          't = outside + cloudBlueNoise * skinStep;',
          'lastStep = 0.0;',
          'continue;',
        '}',
        'wasEmpty = extinction <= 0.0;',
        'lastStep = rayDeltaT;',
        'if(extinction > 0.0){',
          "//Per-sample atmospheric transmittance, looked up at this sample's own",
          '//altitude and against its own local vertical -- a cloud far out on the',
          '//curve of the Earth sees the sun at a different elevation than we do.',
          'vec3 localUp = cloudLocalUp(currentPosition);',
          'float yLightSrc = parameterizationOfHeightToY((cloudObserverRadius + cloudHeight(currentPosition)) * METERS_TO_KM);',

          "//Above the mid deck's base, its own horizon fade (see main).",
          'bool inMidDeck = t >= midSwitch && cloudHeight(currentPosition) >= midCloudBase();',
          "//Each light's block is compiled in only when CloudRenderer asks for it",
          "//(CLOUD_SUN_LIGHT, CLOUD_MOON_LIGHT). Skipped at run time, the moon's block",
          '//still cost a quarter of the frame by day -- it made the shader bigger, and a',
          '//bigger shader keeps fewer pixels in flight -- so there are three builds, and',
          '//both lights share one only through twilight.',
          'vec3 radiance = vec3(0.0);',
          '#ifdef CLOUD_SUN_LIGHT',
          'if(computeSun){',
            'vec2 uvSun = vec2(parameterizationOfCosOfViewZenithToX(max(dot(sunPosition, localUp), 0.0)), yLightSrc);',
            'vec3 sunLight = (inMidDeck ? midSunSourceColor : sunSourceColor) * texture(transmittance, uvSun).rgb;',
            'float sunOpticalDepth = cloudLightOpticalDepth(currentPosition, sunPosition, t, longShadowReach);',
            'radiance += sunLight * dot(cloudMultipleScattering(sunOpticalDepth, sunPhases), midCloudShadow(currentPosition, sunPosition, false));',
          '}',
          '#endif',
          '#ifdef CLOUD_MOON_LIGHT',
          'if(computeMoon){',
            'vec2 uvMoon = vec2(parameterizationOfCosOfViewZenithToX(max(dot(moonPosition, localUp), 0.0)), yLightSrc);',
            'vec3 moonLight = (inMidDeck ? midMoonSourceColor : moonSourceColor) * texture(transmittance, uvMoon).rgb;',
            'float moonOpticalDepth = cloudLightOpticalDepth(currentPosition, moonPosition, t, longShadowReach);',
            'radiance += moonLight * dot(cloudMultipleScattering(moonOpticalDepth, moonPhases), midCloudShadow(currentPosition, moonPosition, true));',
          '}',
          '#endif',

          '//Sky light: in-scattered isotropically from the upper hemisphere, 2 pi of',
          '//solid angle at a phase of 1 / (4 pi), so half the mean radiance -- through',
          '//whatever cloud lies above this point, 100m, 150m and 350m segments on the',
          '//cheap density. takram scales by the height fraction instead, which lit the',
          '//base of a 5km tower like the base of a small cumulus. Diffuse light arrives',
          '//from the whole hemisphere and scatters on through, so it sees a softened',
          '//extinction, like the far octaves (CLOUD_SKY_OCCLUSION_SOFTNESS).',
          '//',
          '//Three segments here and three below, not two: with two, a point flipped',
          '//between lit and occluded as one sample moved in or out of cloud, and shaded',
          '//bases broke into flat patches, a posterized palette. Jittering two samples',
          '//instead smoothed them for free but nearly doubled the frame to frame flicker;',
          '//five and four fixed ones cost 15 to 35% for no more smoothness than these.',
          'float skyOpticalDepth = 100.0 * cloudDensityCheap(currentPosition + localUp * 50.0, t) + 150.0 * cloudDensityCheap(currentPosition + localUp * 175.0, t) + 350.0 * cloudDensityCheap(currentPosition + localUp * 425.0, t);',
          'radiance += 0.5 * (inMidDeck ? clearSkyRadiance : midSkyRadiance) * exp(-CLOUD_SKY_OCCLUSION_SOFTNESS * skyOpticalDepth);',

          '//Ground bounce, from the lower hemisphere the same way, through whatever cloud',
          '//lies below this point.',
          'float groundOpticalDepth = 80.0 * cloudDensityCheap(currentPosition - localUp * 40.0, t) + 100.0 * cloudDensityCheap(currentPosition - localUp * 130.0, t) + 120.0 * cloudDensityCheap(currentPosition - localUp * 240.0, t);',
          'radiance += 0.5 * groundRadiance * exp(-groundOpticalDepth);',

          '//Powder (Schneider): the thinnest wisps have too little cloud around them to',
          "//scatter much light back out towards us. takram's form, keyed on the local",
          '//extinction, so it only ever darkens the tenuous fringes -- at the density of',
          "//a cloud's body it is 1.",
          'radiance *= 1.0 - 0.8 * exp(-extinction * 150.0);',

          '//Energy conserving step integration (Hillaire, Frostbite 2016): the exact',
          '//integral over the step of a constant source, (S - S T) / sigma_t, with the',
          '//scattering coefficient equal to the extinction (cloud droplets barely absorb).',
          'float stepTransmittance = exp(-extinction * rayDeltaT);',
          'luminance += rayTransmittance * radiance * (1.0 - stepTransmittance);',
          'weightedDepth += t * rayTransmittance * (1.0 - stepTransmittance);',
          'depthWeightSum += rayTransmittance * (1.0 - stepTransmittance);',
          'rayTransmittance *= stepTransmittance;',

          '//Past 1% nothing further along the ray can show -- and whatever the ray still',
          '//had left is taken as blocked. Stopping with the 1% still stored let the sun',
          '//through the thickest cumulus: the sky pass shows the sun disk at (1 - a), and',
          '//1% of a disk thousands of times brighter than the cloud is a bright, crisp',
          '//edged disk sitting in the middle of it. Thin cloud still lets it through at',
          '//exp(-tau), the watery sun, since it never gets down here.',
          'if(rayTransmittance < 0.01){',
            'rayTransmittance = 0.0;',
            'break;',
          '}',
        '}',
        't += rayDeltaT;',
      '}',

      'if(depthWeightSum > 0.0){',
        '//Proper atmospheric perspective using the Elek/Chalmers LUT subtraction:',
        '//  S(viewer->cloud) = S(viewer->inf) - T(viewer->cloud) * S(cloud->inf)',
        "//The inscattering LUTs don't have earth shadow baked in (that's applied",
        '//post-hoc in linearAtmosphericPass), so this naturally gives shadow-free',
        '//fog for the viewer-to-cloud path.',
        '//',
        '//Both ends are looked up with their OWN view zenith: along a straight ray the',
        '//angle to the local vertical opens up by the distance over the planet radius,',
        "//which is a degree and a half for a cloud 150km out. Reusing the observer's",
        '//angle at the far end is what made distant clouds sit in the wrong fog.',
        'float meanDepth = weightedDepth / depthWeightSum;',
        'cloudMarchDepth = meanDepth;',
        'vec3 cloudPoint = rayDirection * meanDepth;',
        'vec3 cloudUp = cloudLocalUp(cloudPoint);',
        'float observerR = cloudObserverRadius * METERS_TO_KM;',
        'float cloudR = observerR + cloudHeight(cloudPoint) * METERS_TO_KM;',
        'float xParamObs = parameterizationOfCosOfViewZenithToX(max(mu, 0.0));',
        'float xParamCloud = parameterizationOfCosOfViewZenithToX(max(dot(rayDirection, cloudUp), 0.0));',
        'float yObs = parameterizationOfHeightToY(observerR);',
        'float yCloud = parameterizationOfHeightToY(cloudR);',

        '//Viewer-to-cloud transmittance: T(v->c) = T(v->inf) / T(c->inf)',
        'vec3 T_obs = texture(transmittance, vec2(xParamObs, yObs)).rgb;',
        'vec3 T_cloud = texture(transmittance, vec2(xParamCloud, yCloud)).rgb;',
        'vec3 T_path = T_obs / max(T_cloud, vec3(0.001));',

        '//Attenuate cloud luminance by viewer-to-cloud extinction',
        'luminance *= T_path;',

        '//Compute inscattering along viewer-to-cloud path for sun',
        'float zSun = parameterizationOfCosOfSourceZenithToZ(sunPosition.y);',
        'vec3 uv3ObsSun = vec3(xParamObs, yObs, zSun);',
        'vec3 uv3CloudSun = vec3(xParamCloud, yCloud, parameterizationOfCosOfSourceZenithToZ(dot(sunPosition, cloudUp)));',
        'vec3 fogMieSun = max(texture(mieInscatteringSum, uv3ObsSun).rgb - T_path * texture(mieInscatteringSum, uv3CloudSun).rgb, vec3(0.0));',
        'vec3 fogRaySun = max(texture(rayleighInscatteringSum, uv3ObsSun).rgb - T_path * texture(rayleighInscatteringSum, uv3CloudSun).rgb, vec3(0.0));',
        'float cosViewSun = dot(rayDirection, sunPosition);',
        '// Soft-saturate the Mie phase peak on the viewer->cloud fog inscatter',
        '// path. miePhaseFunction (Cornette-Shanks, g~0.76) peaks at ~50 at',
        '// cos=1 (looking toward the sun), which produced the "arc light" /',
        '// "edges glowing" behaviour at sunset where the short fog path',
        '// multiplied by the unbounded peak overwhelmed cloud silhouettes.',
        '// Soft form `x / (1 + x/CAP)` smoothly asymptotes to CAP=10 with',
        '// no kink -- at cos=1 reduces ~50->8.3, at cos=0.9 reduces ~4.6->3.2,',
        '// perpendicular angles unaffected. Hard min(x, 10) would create a',
        '// visible ring at the cap transition.',
        'float miePhaseSun = miePhaseFunction(cosViewSun);',
        'float cappedMiePhaseSun = miePhaseSun / (1.0 + miePhaseSun * 0.1);',
        '// Extra smoothstep gate on cloud-fog (in addition to sunHorizonFade^2):',
        '// C++ horizonFade only zeros at sun 18 deg below horizon, so at nautical',
        '// twilight (sun -6 deg to -10 deg) sunHorizonFade is still 0.4-0.7. Squared',
        '// and times scatteringSunIntensity (default 20), the fog term gets a',
        '// ~3-10x multiplier on dim-blue Rayleigh LUT values -- visible blue',
        '// tint on cloud bodies even with sky still nearly black. The sky',
        '// pass uses sunHorizonFade^2 unchanged because it SHOULD glow during',
        "// astronomical twilight; clouds shouldn't pick up the same scatter",
        "// since they're being viewed against an already-near-dark sky.",
        '// Cuts fog at sun -6 deg (smoothstep -0.10 -> -0.02 in y units, ~ -5.7 deg -> -1.1 deg).',
        'vec3 fogSun = sunHorizonFade * sunHorizonFade * fogGateSun * scatteringSunIntensity * (cappedMiePhaseSun * fogMieSun + rayleighPhaseFunction(cosViewSun) * fogRaySun);',

        '//Compute inscattering along viewer-to-cloud path for moon',
        'float zMoon = parameterizationOfCosOfSourceZenithToZ(moonPosition.y);',
        'vec3 uv3ObsMoon = vec3(xParamObs, yObs, zMoon);',
        'vec3 uv3CloudMoon = vec3(xParamCloud, yCloud, parameterizationOfCosOfSourceZenithToZ(dot(moonPosition, cloudUp)));',
        'vec3 fogMieMoon = max(texture(mieInscatteringSum, uv3ObsMoon).rgb - T_path * texture(mieInscatteringSum, uv3CloudMoon).rgb, vec3(0.0));',
        'vec3 fogRayMoon = max(texture(rayleighInscatteringSum, uv3ObsMoon).rgb - T_path * texture(rayleighInscatteringSum, uv3CloudMoon).rgb, vec3(0.0));',
        'float cosViewMoon = dot(rayDirection, moonPosition);',
        '// Same soft-cap as the sun path -- moonlight is dimmer overall but the',
        '// forward Mie peak still produces a visible bright halo around the',
        '// moon when looking through cloud fog at low altitude. Same fog gate',
        '// as sun for symmetric behavior -- moon fog dies when moon is well',
        '// below horizon rather than persisting via permissive C++ horizonFade.',
        'float miePhaseMoon = miePhaseFunction(cosViewMoon);',
        'float cappedMiePhaseMoon = miePhaseMoon / (1.0 + miePhaseMoon * 0.1);',
        'vec3 fogMoon = moonHorizonFade * moonHorizonFade * fogGateMoon * scatteringMoonIntensity * moonLightColor * (cappedMiePhaseMoon * fogMieMoon + rayleighPhaseFunction(cosViewMoon) * fogRayMoon);',

        '//The cloud light is already premultiplied (see the step integration), but the',
        '//fog in front of the cloud is a radiance, so it is weighted by how much of this',
        '//texel the cloud covers -- where the cloud is thin, the sky behind it already',
        '//carries this stretch of air.',
        'luminance += (fogSun + fogMoon) * (1.0 - rayTransmittance);',
      '}',

      '//No final * max(sunHorizonFade, moonHorizonFade): sun/moonSourceColor',
      '//are already faded via sunCloudFade/moonCloudFade in main() (so direct +',
      '//MS terms fade naturally), and fogSun/fogMoon carry their own ^2 fade.',
      '//Multiplying again here produced double-fade (fade*fade for direct,',
      '//fade^3 for fog) which collapsed twilight clouds to near-black before',
      '//the sun had even crossed the horizon.',
      'return vec4(luminance, 1.0 - rayTransmittance);',
    '}',

    'vec3 cloudMapDirection(vec2 uv){',
      'vec2 p = (2.0 * uv - 1.0) * CLOUD_MAP_K;',
      'float pSquared = dot(p, p);',
      'return vec3(2.0 * p.x, 1.0 - pSquared, 2.0 * p.y) / (1.0 + pSquared);',
    '}',

    '#ifdef CLOUD_AMORTIZE_MERGE',
    '//Catmull-Rom in nine bilinear taps (Jimenez, Filmic SMAA), as the resolve fetches its',
    '//history. A carried texel is resampled at a fractional offset every frame until it is',
    '//marched again, up to side^2 frames later; bilinear softened it on each of those, and',
    '//sixteen of them wiped out the cauliflower detail that makes cumulus read as cumulus.',
    'vec4 cloudAmortizeHistoryFetch(vec2 uv){',
      'vec2 size = 1.0 / cloudMarchTexelSize;',
      'vec2 samplePosition = uv * size;',
      'vec2 texPos1 = floor(samplePosition - 0.5) + 0.5;',
      'vec2 f = samplePosition - texPos1;',
      'vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));',
      'vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);',
      'vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));',
      'vec2 w3 = f * f * (-0.5 + 0.5 * f);',
      'vec2 w12 = w1 + w2;',
      'vec2 offset12 = w2 / w12;',
      'vec2 texPos0 = (texPos1 - 1.0) / size;',
      'vec2 texPos3 = (texPos1 + 2.0) / size;',
      'vec2 texPos12 = (texPos1 + offset12) / size;',
      'vec4 result = textureLod(cloudAmortizeHistory, vec2(texPos0.x, texPos0.y), 0.0) * w0.x * w0.y',
        '+ textureLod(cloudAmortizeHistory, vec2(texPos12.x, texPos0.y), 0.0) * w12.x * w0.y',
        '+ textureLod(cloudAmortizeHistory, vec2(texPos3.x, texPos0.y), 0.0) * w3.x * w0.y',
        '+ textureLod(cloudAmortizeHistory, vec2(texPos0.x, texPos12.y), 0.0) * w0.x * w12.y',
        '+ textureLod(cloudAmortizeHistory, vec2(texPos12.x, texPos12.y), 0.0) * w12.x * w12.y',
        '+ textureLod(cloudAmortizeHistory, vec2(texPos3.x, texPos12.y), 0.0) * w3.x * w12.y',
        '+ textureLod(cloudAmortizeHistory, vec2(texPos0.x, texPos3.y), 0.0) * w0.x * w3.y',
        '+ textureLod(cloudAmortizeHistory, vec2(texPos12.x, texPos3.y), 0.0) * w12.x * w3.y',
        '+ textureLod(cloudAmortizeHistory, vec2(texPos3.x, texPos3.y), 0.0) * w3.x * w3.y;',
      '//Negative lobes must not push radiance or opacity below zero, nor opacity past one.',
      'result = max(result, vec4(0.0));',
      'result.a = min(result.a, 1.0);',
      'return result;',
    '}',

    '//The merge pass of the amortized march, one fragment per texel of the full map: this',
    "//frame's packed sample where there is one, otherwise last frame's map carried along by the",
    "//wind and the camera -- the resolve's reprojection, one deck height per texel.",
    'void cloudAmortizeMergeTexel(){',
      'ivec2 texel = ivec2(gl_FragCoord.xy);',
      'ivec2 block = texel / cloudAmortizeSide;',
      'vec4 packedDepth = texelFetch(cloudAmortizePackedDepth, block, 0);',
      'if(texel - block * cloudAmortizeSide == cloudAmortizeOffset && packedDepth.b > 0.5){',
        'gl_FragColor = texelFetch(cloudAmortizePacked, block, 0);',
        'cloudDepthOutput = packedDepth;',
        'return;',
      '}',
      'vec3 direction = cloudMapDirection((vec2(texel) + 0.5) * cloudMarchTexelSize);',
      'if(direction.y <= 0.0){',
        'gl_FragColor = vec4(0.0);',
        'cloudDepthOutput = vec4(0.0);',
        'return;',
      '}',
      'float r = cloudObserverRadius;',
      'float mu = max(direction.y, 0.0);',
      'float h = cloudAmortizeHeight;',
      'float lastDepth = texelFetch(cloudAmortizeHistoryDepth, texel, 0).r * 1000.0;',
      'if(lastDepth > 0.0){',
        'float hitHeight = sqrt(r * r + lastDepth * lastDepth + 2.0 * r * lastDepth * mu) - r;',
        'h = hitHeight > cloudAmortizeMidSplit ? cloudAmortizeMidHeight : h;',
      '}',
      'float depth = min(-r * mu + sqrt(r * r * mu * mu + 2.0 * r * h + h * h), cloudCutoffDistance);',
      'vec3 previousDirection = normalize(direction * depth + cloudAmortizeShift);',
      'vec2 previousUV = 0.5 + 0.5 * previousDirection.xz / ((1.0 + previousDirection.y) * CLOUD_MAP_K);',
      'vec2 previousP = 2.0 * previousUV - 1.0;',
      'if(previousDirection.y > 0.0 && dot(previousP, previousP) <= 1.0){',
        'gl_FragColor = cloudAmortizeHistoryFetch(previousUV);',
        'cloudDepthOutput = texelFetch(cloudAmortizeHistoryDepth, ivec2(previousUV / cloudMarchTexelSize), 0);',
        'return;',
      '}',
      "//Came in over the edge of the map: the nearest thing marched is this block's own sample.",
      'gl_FragColor = texelFetch(cloudAmortizePacked, block, 0);',
      'cloudDepthOutput = packedDepth;',
    '}',

    '#endif',

    'void main(){',
      '#ifdef CLOUD_AMORTIZE_MERGE',
      'cloudAmortizeMergeTexel();',
      '#else',
      'if(cloudAmbientPass){',
        'gl_FragColor = vec4(cloudMeanSkyRadiance(int(gl_FragCoord.x)), 1.0);',
        'cloudDepthOutput = vec4(0.0);',
        'return;',
      '}',

      "//Direction for this texel, nudged by this frame's sub texel jitter so that the",
      "//resolve pass accumulates genuinely new sample positions over time. The mid deck's",
      '//own little map is not resolved, so it goes without.',
      'cloudMarchTexel = ivec2(gl_FragCoord.xy);',
      'vec2 uv = vUv;',
      'if(cloudAmortizeSide > 0 && !cloudMidSkyPass){',
        "//Packed: this fragment is one block, and marches that block's texel for this frame.",
        'ivec2 block = cloudMarchTexel;',
        'cloudMarchTexel = block * cloudAmortizeSide + cloudAmortizeOffset;',
        'int k = cloudAmortizeOffscreenSide / cloudAmortizeSide;',
        'if(k > 1){',
          'vec3 centreDirection = cloudMapDirection((vec2(cloudMarchTexel) + 0.5) * cloudMarchTexelSize);',
          'if(dot(centreDirection, cloudViewForward) <= cloudViewCosHalfAngle){',
            '//Off screen: march only one cycle in k * k, the tiles of 8 x 8 blocks taking turns.',
            'int cycle = cloudAmortizeFrame / (cloudAmortizeSide * cloudAmortizeSide);',
            'int tilePhase = ((block.x >> 3) + 3 * (block.y >> 3)) % (k * k);',
            'if(cycle % (k * k) != tilePhase){',
              'gl_FragColor = vec4(0.0);',
              'cloudDepthOutput = vec4(0.0);   //.b = 0: no sample, the merge carries the history',
              'return;',
            '}',
          '}',
        '}',
        'uv = (vec2(cloudMarchTexel) + 0.5 + cloudJitter) * cloudMarchTexelSize;',
      '}',
      'else if(!cloudMidSkyPass){',
        'if(cloudCheckerboardParity >= 0){',
          'cloudMarchTexel.x = 2 * cloudMarchTexel.x + ((cloudMarchTexel.y + cloudCheckerboardParity) & 1);',
        '}',
        'uv = (vec2(cloudMarchTexel) + 0.5 + cloudJitter) * cloudMarchTexelSize;',
      '}',
      'vec2 p = (2.0 * uv - 1.0) * CLOUD_MAP_K;',
      'float pSquared = dot(p, p);',
      'vec3 rayDirection = vec3(2.0 * p.x, 1.0 - pSquared, 2.0 * p.y) / (1.0 + pSquared);',

      '//Clouds only exist above the horizon, and the guard band below it stays empty.',
      'if(rayDirection.y <= 0.0){',
        'gl_FragColor = vec4(0.0);',
        'cloudDepthOutput = vec4(0.0);',
        'return;',
      '}',


      '//Cloud-illumination strength uses CLOUD-LOCAL horizon, not world horizon.',
      '//A cloud at altitude h has its horizon dipped below the world horizon by',
      '//sqrt(2h/R_earth) (small-angle approximation). For default 1000-2500m',
      '//clouds the dip is ~1.34deg; for 10km cirrus, ~3.2deg. So a moon at',
      '//-2deg world-elevation is still fully above a 10km cirrus local horizon',
      '//and should be lighting it even though it appears to be below horizon',
      '//from the ground observer perspective. The previous sunPosition.y-based',
      '//fade got this wrong (clouds went dark as soon as the light source',
      '//crossed the world horizon, regardless of cloud altitude).',
      '//',
      '//Above the cloud local horizon: full intensity (clouds are 3D',
      '//scatterers, not flat surfaces, so no Lambert cosine). Below: smoothstep',
      '//fades over a ~5.7deg band so the transition is soft. The atmospheric',
      '//transmittance LUT inside the marcher still reddens the light at low',
      '//sun, so sunset color comes through correctly without needing fade',
      '//gymnastics here.',
      'float cloudMidHeightKm = (cloudSpeciesBase(cloudType) + cloudSpeciesTop(cloudType)) * 0.0005;',
      'float cloudHorizonDip = sqrt(2.0 * cloudMidHeightKm / RADIUS_OF_EARTH);',
      'float effectiveSunY = sunPosition.y + cloudHorizonDip;',
      'float effectiveMoonY = moonPosition.y + cloudHorizonDip;',
      'float sunCloudFade = smoothstep(-0.1, 0.05, effectiveSunY);',
      'float moonCloudFade = smoothstep(-0.1, 0.05, effectiveMoonY);',
      '//The mid deck sits higher, so it keeps the light a few minutes longer after sunset.',
      'float midCloudHorizonDip = sqrt(2.0 * (midCloudBase() + midCloudTop()) * 0.0005 / RADIUS_OF_EARTH);',
      'float midSunCloudFade = smoothstep(-0.1, 0.05, sunPosition.y + midCloudHorizonDip);',
      'float midMoonCloudFade = smoothstep(-0.1, 0.05, moonPosition.y + midCloudHorizonDip);',

      '//Pre-transmittance source colors. Pass these into the cloud marcher',
      '//unmodified -- the marcher re-applies atmospheric transmittance',
      '//per-cloud-sample (which is the physically correct place since each',
      '//cloud sample is at a different altitude with a different path length',
      '//to the sun/moon).',
      'vec3 sunSourceColor = scatteringSunIntensity * vec3(1.0) * sunCloudFade;',
      '//The moon lights clouds with the same weight it lights the sky with, exactly as the',
      '//sun does: a moonlit scene is a dimmer copy of a daylit one, so moonlit cumulus',
      '//stands out silver against a dark sky the same way white cumulus stands out by',
      '//day. The old 0.3 (tuned against the retired density) left clouds as near black',
      '//silhouettes beside a bright gibbous moon.',
      'vec3 moonSourceColor = scatteringMoonIntensity * moonLightColor * moonCloudFade;',
      'vec3 midSunSourceColor = scatteringSunIntensity * vec3(1.0) * midSunCloudFade;',
      'vec3 midMoonSourceColor = scatteringMoonIntensity * moonLightColor * midMoonCloudFade;',

      '//The ray starts at the camera, which is the origin of the cloud frame. The sky',
      '//dome used to start it at the dome vertex, which pushed the origin 5km out along',
      '//the horizontal view direction and quietly stretched the cloud field towards the',
      '//horizon. Where the camera is over the ground rides in cloudNoiseOffset.',
      'vec4 cloud = cloudRayMarcher(rayDirection, sunSourceColor, moonSourceColor, midSunSourceColor, midMoonSourceColor);',
      'cloudDepthOutput = vec4(cloudMarchDepth * METERS_TO_KM, 0.0, 1.0, 1.0);   //.b = 1: a real sample',

      '//Stored premultiplied, (L * a, a), and composited as sky * (1 - a) + rgb. It has',
      '//to be premultiplied BEFORE anything filters the map: the temporal resolve',
      '//averages texels over frames and the sky samples them bilinearly, and wherever',
      '//cloud meets clear sky avg(L) * avg(a) comes out well short of avg(L * a).',
      "//The march's integral, the sum of T (1 - e^(-sigma dt)) L, is ALREADY L * a, so",
      '//it goes out as it is. Multiplying by a again, as this used to, squared the',
      '//opacity of every translucent edge: thin cloud came out dark and eaten away.',
      'gl_FragColor = cloud;',
      '#endif',
    '}',
    ];

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$atmosphericFunctions/g, atmosphereFunctions);
      updatedGLSL = updatedGLSL.replace(/\$cloudDensityFunctions/g, StarrySky.Materials.Clouds.cloudDensity.partialFragmentShader);
      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  }
};

StarrySky.Materials.Clouds.cloudResolve = {
  uniforms: function(){
    return {
      cloudMarchMap: {value: null},
      cloudHistoryMap: {value: null},
      cloudJitter: {value: new THREE.Vector2()},
      cloudMarchSize: {value: new THREE.Vector2()},
      cloudMarchTexelSize: {value: new THREE.Vector2()},
      cloudReprojectionShift: {value: new THREE.Vector3()},
      cloudReprojectionHeight: {value: 1750.0},
      cloudMidReprojectionHeight: {value: 4500.0},
      cloudMidSplitHeight: {value: 1e9},
      cloudMarchDepth: {value: null},
      cloudEarthRadius: {value: 6366700.0},
      cloudCutoffDistance: {value: 40000.0},
      cloudHistoryBlend: {value: 1.0},
      cloudResolveSize: {value: new THREE.Vector2()},
      cloudCheckerboardParity: {value: -1}
    };
  },
  vertexShader: [
    'varying vec2 vUv;',

    '//A full target quad. The cloud passes draw with a bare THREE.Camera whose matrices',
    "//are identity, so the plane's vertices are already in clip space.",
    'void main(){',
      'vUv = uv;',
      'gl_Position = vec4(position, 1.0);',
    '}',
  ].join('\n'),
  fragmentShader: [
    '//Temporal resolve for the cloud map. Upsamples the half resolution march map to',
    '//the full map and folds it into the history, so the blue noise jitter in the',
    '//march averages away into a smooth, very slightly soft image.',
    '//',
    '//Because the map is indexed by direction rather than by screen pixel, turning',
    '//the head moves nothing in it. The only reprojection left is for things that',
    '//genuinely move the clouds relative to the viewer: the wind, and the camera',
    '//walking around underneath them.',

    'varying vec2 vUv;',

    'uniform sampler2D cloudMarchMap;',
    'uniform sampler2D cloudHistoryMap;',
    "uniform vec2 cloudJitter;             //This frame's march jitter, in march texels",
    'uniform vec2 cloudMarchSize;          //March map size in texels',
    'uniform vec2 cloudMarchTexelSize;     //1 / march map size',
    'uniform vec3 cloudReprojectionShift;  //Camera motion minus wind motion since last frame, sky frame, meters',
    'uniform float cloudReprojectionHeight;//Middle of the low deck, meters above the observer',
    'uniform float cloudMidReprojectionHeight; //Middle of the mid deck, meters above the observer',
    'uniform float cloudMidSplitHeight;    //Cloud found above this is reprojected with the mid deck, meters',
    "uniform sampler2D cloudMarchDepth;    //The march's second output: distance to the cloud in each texel, km, 0 for none",
    'uniform float cloudEarthRadius;       //Meters',
    'uniform float cloudCutoffDistance;    //Meters',
    'uniform float cloudHistoryBlend;      //Weight of the new frame where this frame has a sample right here. 1.0 discards the history.',
    'uniform vec2 cloudResolveSize;        //Resolve (output) map size in texels',
    'uniform int cloudCheckerboardParity;  //-1 when every march texel was marched; see cloud-march.glsl',

    '//Must match CLOUD_MAP_K in cloud-march.glsl, atmosphere-pass.glsl and CloudRenderer.js',
    'const float CLOUD_MAP_K = 1.0723687100246826;',

    '//How far outside the local min/max the history may sit before it is clipped, in',
    '//standard deviations. Lower rejects ghosts harder but lets more of the march noise',
    '//through; 1.25 is the usual compromise for noisy half resolution inputs.',
    'const float CLOUD_TAA_VARIANCE_GAMMA = 1.25;',

    "//Falloff of a march sample's weight with its distance from this texel, in output",
    '//texels: exp(-k * d^2), the usual Gaussian fit to Blackman-Harris. The march map is',
    "//half resolution, so on any one frame a texel's nearest sample sits anywhere up to",
    '//about 1.4 output texels away. Weighting by that distance, rather than handing',
    '//every texel the same bilinear blend of its neighbours, means each texel mostly',
    '//learns from the frames whose jitter put a sample close to it -- which is what',
    '//turns sixteen jittered half resolution frames into a full resolution image',
    '//instead of a blurred half resolution one.',
    '//2.29 is the textbook value; 3.0 leans a little further towards the nearest sample,',
    '//which keeps more of the cauliflower detail that the nine tap reconstruction',
    '//otherwise softens.',
    'const float CLOUD_TAA_SAMPLE_SHARPNESS = 3.0;',

    'vec2 cloudDirectionToUV(vec3 direction){',
      'return 0.5 + 0.5 * direction.xz / ((1.0 + direction.y) * CLOUD_MAP_K);',
    '}',

    'vec3 cloudUVToDirection(vec2 uv){',
      'vec2 p = (2.0 * uv - 1.0) * CLOUD_MAP_K;',
      'float pSquared = dot(p, p);',
      'return vec3(2.0 * p.x, 1.0 - pSquared, 2.0 * p.y) / (1.0 + pSquared);',
    '}',

    'vec3 RGBToYCoCg(vec3 c){',
      'return vec3(',
        '0.25 * c.r + 0.5 * c.g + 0.25 * c.b,',
        '0.5 * c.r - 0.5 * c.b,',
        '-0.25 * c.r + 0.5 * c.g - 0.25 * c.b',
      ');',
    '}',

    'vec3 YCoCgToRGB(vec3 c){',
      'return vec3(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z);',
    '}',

    '//Clip towards the centre of the box rather than clamping each axis, so a history',
    '//colour outside the box moves along the line to the local mean and keeps its hue',
    '//(Playdead, INSIDE, GDC 2016).',
    'vec4 clipToAABB(vec4 history, vec4 boxMin, vec4 boxMax){',
      'vec4 center = 0.5 * (boxMax + boxMin);',
      'vec4 extents = 0.5 * (boxMax - boxMin) + 1e-5;',
      'vec4 offset = history - center;',
      'vec4 unitOffset = abs(offset / extents);',
      'float maxUnit = max(max(unitOffset.x, unitOffset.y), max(unitOffset.z, unitOffset.w));',
      'return maxUnit > 1.0 ? center + offset / maxUnit : history;',
    '}',

    '//Catmull-Rom history fetch in nine bilinear taps (Jimenez, Filmic SMAA). The',
    '//history is resampled at a fractional offset every frame while the wind carries',
    '//it along, and a plain bilinear fetch softens it a little on every one of those',
    '//resamples -- over a dozen frames that compounds into visible blur.',
    'vec4 sampleHistoryCatmullRom(sampler2D historyMap, vec2 uv, vec2 size){',
      'vec2 samplePosition = uv * size;',
      'vec2 texPos1 = floor(samplePosition - 0.5) + 0.5;',
      'vec2 f = samplePosition - texPos1;',
      'vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));',
      'vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);',
      'vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));',
      'vec2 w3 = f * f * (-0.5 + 0.5 * f);',
      'vec2 w12 = w1 + w2;',
      'vec2 offset12 = w2 / w12;',
      'vec2 texPos0 = (texPos1 - 1.0) / size;',
      'vec2 texPos3 = (texPos1 + 2.0) / size;',
      'vec2 texPos12 = (texPos1 + offset12) / size;',

      'vec4 result = vec4(0.0);',
      'result += texture(historyMap, vec2(texPos0.x, texPos0.y)) * w0.x * w0.y;',
      'result += texture(historyMap, vec2(texPos12.x, texPos0.y)) * w12.x * w0.y;',
      'result += texture(historyMap, vec2(texPos3.x, texPos0.y)) * w3.x * w0.y;',
      'result += texture(historyMap, vec2(texPos0.x, texPos12.y)) * w0.x * w12.y;',
      'result += texture(historyMap, vec2(texPos12.x, texPos12.y)) * w12.x * w12.y;',
      'result += texture(historyMap, vec2(texPos3.x, texPos12.y)) * w3.x * w12.y;',
      'result += texture(historyMap, vec2(texPos0.x, texPos3.y)) * w0.x * w3.y;',
      'result += texture(historyMap, vec2(texPos12.x, texPos3.y)) * w12.x * w3.y;',
      'result += texture(historyMap, vec2(texPos3.x, texPos3.y)) * w3.x * w3.y;',

      '//Catmull-Rom has negative lobes; keep them from pushing radiance or opacity below zero.',
      'return max(result, vec4(0.0));',
    '}',

    'void main(){',
      'vec2 p = (2.0 * vUv - 1.0);',
      'if(dot(p, p) > 1.0){',
        'gl_FragColor = vec4(0.0);',
        'return;',
      '}',

      '//The march texel k holds the value at (k + 0.5 + jitter) / size. Centre on the',
      '//one whose sample landed nearest this texel.',
      'vec2 marchPosition = vUv * cloudMarchSize - 0.5 - cloudJitter;',
      'vec2 nearestSample = floor(marchPosition + 0.5);',
      'ivec2 maxTexel = ivec2(cloudMarchSize) - 1;',
      'ivec2 centerTexel = clamp(ivec2(nearestSample), ivec2(0), maxTexel);',
      'vec2 marchToOutputTexels = cloudResolveSize / cloudMarchSize;',

      '//One pass over the 3x3 march samples around us does two jobs:',
      "//  - Reconstruct this frame's value here, weighting each sample by how close it",
      '//    landed. Using all nine rather than only the nearest keeps the per frame',
      '//    noise down -- a single sample at a cloud edge is either cloud or sky, and',
      '//    feeding that straight in is what made edges flicker. The weights are sharp',
      '//    enough that a sample right on top of us still dominates, which is what',
      '//    builds full resolution detail over the jitter sequence.',
      '//  - Neighbourhood statistics for clipping the history, in YCoCg so the box hugs',
      '//    luminance and chroma separately.',
      '//Under the checkerboard only four or five of the nine were marched this frame, and',
      '//they sit in a target half as wide; the rest are skipped. A texel whose nearest',
      '//sample was skipped simply gets little weight this frame, and takes the next.',
      'vec4 current = vec4(0.0);',
      'float totalSampleWeight = 0.0;',
      '//A softer reconstruction, for where there is no history to build on: the sharp',
      '//weights reduce to the nearest sample, which is blocky, and under the checkerboard',
      '//leaves a diamond pattern.',
      'vec4 softCurrent = vec4(0.0);',
      'float totalSoftWeight = 0.0;',
      'vec4 moment1 = vec4(0.0);',
      'vec4 moment2 = vec4(0.0);',
      'float sampleCount = 0.0;',
      '//The depth to reproject by comes from the sample nearest this texel.',
      'float nearestWeight = -1.0;',
      'ivec2 nearestTexel = ivec2(0);',
      'for(int y = -1; y <= 1; ++y){',
        'for(int x = -1; x <= 1; ++x){',
          'ivec2 texel = clamp(centerTexel + ivec2(x, y), ivec2(0), maxTexel);',
          'ivec2 storedTexel = texel;',
          'if(cloudCheckerboardParity >= 0){',
            'if(((texel.x + texel.y + cloudCheckerboardParity) & 1) != 0){',
              'continue;',
            '}',
            'storedTexel.x = texel.x >> 1;',
          '}',
          'vec4 s = texelFetch(cloudMarchMap, storedTexel, 0);',
          'vec2 offset = (marchPosition - vec2(texel)) * marchToOutputTexels;',
          'float distanceSquared = dot(offset, offset);',
          'float w = exp(-CLOUD_TAA_SAMPLE_SHARPNESS * distanceSquared);',
          'current += s * w;',
          'totalSampleWeight += w;',
          'float softWeight = exp(-0.5 * distanceSquared);',
          'softCurrent += s * softWeight;',
          'totalSoftWeight += softWeight;',
          'if(w > nearestWeight){',
            'nearestWeight = w;',
            'nearestTexel = storedTexel;',
          '}',

          's = vec4(RGBToYCoCg(s.rgb), s.a);',
          'moment1 += s;',
          'moment2 += s * s;',
          'sampleCount += 1.0;',
        '}',
      '}',
      'current /= max(totalSampleWeight, 1e-4);',
      'softCurrent /= max(totalSoftWeight, 1e-4);',
      '//How much evidence this frame has for this texel, ~1 when a sample sits on top',
      '//of it, less between samples.',
      'float sampleWeight = clamp(totalSampleWeight, 0.0, 1.0);',
      'vec4 mean = moment1 / sampleCount;',
      'vec4 sigma = sqrt(max(moment2 / sampleCount - mean * mean, 0.0));',
      'vec4 boxMin = mean - CLOUD_TAA_VARIANCE_GAMMA * sigma;',
      'vec4 boxMax = mean + CLOUD_TAA_VARIANCE_GAMMA * sigma;',

      "//Reproject. The point that is here now was at (here + shift) relative to last frame's",
      '//camera, and how far that moves it across the sky goes inversely with its distance --',
      '//taken here as the distance to the middle of its own deck. One sphere for everything',
      "//moved the mid deck's history more than twice as far as it had gone, and the clip",
      "//snapping it back read as a shimmer over the whole sky. But the march's own depth, per",
      '//texel, is worse inside a cloud: it is the mean of a lump and the core behind it, and',
      '//jumps between them from one texel to the next, so neighbouring texels of one cloud',
      '//had their history moved by different amounts. The history tore a little every frame',
      "//and the clip pulled it back: the middles of moving cumulus bobbed. So the march's depth",
      '//only says which deck a texel belongs to, and each deck moves as one.',
      'vec3 direction = cloudUVToDirection(vUv);',
      'float r = cloudEarthRadius;',
      'float mu = max(direction.y, 0.0);',
      'float h = cloudReprojectionHeight;',
      'float marchDepth = texelFetch(cloudMarchDepth, nearestTexel, 0).r * 1000.0;',
      'if(marchDepth > 0.0){',
        'float hitHeight = sqrt(r * r + marchDepth * marchDepth + 2.0 * r * marchDepth * mu) - r;',
        'h = hitHeight > cloudMidSplitHeight ? cloudMidReprojectionHeight : h;',
      '}',
      'float depth = -r * mu + sqrt(r * r * mu * mu + 2.0 * r * h + h * h);',
      'depth = min(depth, cloudCutoffDistance);',
      'vec3 previousDirection = normalize(direction * depth + cloudReprojectionShift);',
      'vec2 previousUV = cloudDirectionToUV(previousDirection);',
      'vec2 previousP = 2.0 * previousUV - 1.0;',
      'bool historyValid = previousDirection.y > -0.07 && dot(previousP, previousP) <= 1.0;',

      'vec4 result;',
      'if(!historyValid || cloudHistoryBlend >= 1.0){',
        '//Nothing to accumulate against, so reconstruct from this frame alone, smoothly.',
        'result = softCurrent;',
      '}',
      'else{',
        '//Longer history towards the horizon. There a sub texel of jitter swings the ray',
        '//from one cloud to another kilometres behind it, so each frame differs a lot and',
        '//the far clouds shimmered; but distant clouds barely move across the sky, with',
        '//the wind or with the camera, so a longer history there costs no ghosting.',
        'float blend = cloudHistoryBlend * sampleWeight * mix(0.33, 1.0, smoothstep(0.0, 0.2, direction.y));',
        'vec4 history = sampleHistoryCatmullRom(cloudHistoryMap, previousUV, cloudResolveSize);',
        'history = vec4(RGBToYCoCg(history.rgb), history.a);',
        'history = clipToAABB(history, boxMin, boxMax);',
        'history = vec4(YCoCgToRGB(history.rgb), history.a);',

        '//A plain lerp, deliberately. The usual luminance weighted blend (Karis) assumes',
        '//every sample is a colour over the same background; here clear sky is stored',
        '//as zero, which that weighting treats as the most trustworthy sample of all, so',
        '//every cloud edge got dragged towards empty -- thin, eroded, flickering clouds.',
        '//The map is premultiplied, so a straight average is exactly right.',
        'result = mix(history, current, blend);',
      '}',

      'gl_FragColor = max(result, vec4(0.0));',
    '}',
  ].join('\n')
};

StarrySky.Materials.Aurora.auroraMarch = {
  uniforms: function(){
    return {
      blueNoiseTexture: {value: null},
      numberOfAuroraRaymarchingSteps: {value: 32.0},
      auroraPromptEmission: {value: new THREE.Vector3()},
      auroraGreenEmission: {value: new THREE.Vector3()},
      auroraRedEmission: {value: new THREE.Vector3()},
      auroraEnergy: {value: 0.4},
      auroraFoldMap: {value: null},
      auroraBrightnessMap: {value: null},
      auroraRayMap: {value: null},
      auroraPoleward: {value: new THREE.Vector2(1.0, 0.0)},
      auroraCotDip: {value: 0.23},
      auroraOvalOffset: {value: 0.0},
      auroraOvalRadius: {value: 2500.0},
      auroraOvalWidth: {value: 800.0},
      auroraColumnScale: {value: 1.0},
      auroraRedScale: {value: 1.0},
      auroraPatchMap: {value: null},
      auroraPatchScale: {value: 0.0},
      auroraSunDirection: {value: new THREE.Vector3(0.0, -1.0, 0.0)},
      auroraHistoryMap: {value: null},
      auroraHistoryBlend: {value: 1.0},
      auroraJitter: {value: new THREE.Vector2()},
      auroraMapTexelSize: {value: new THREE.Vector2()},
      auroraFrame: {value: 0.0}
    };
  },
  vertexShader: [
    'varying vec2 vUv;',

    '//A full target quad. The cloud passes draw with a bare THREE.Camera whose matrices',
    "//are identity, so the plane's vertices are already in clip space.",
    'void main(){',
      'vUv = uv;',
      'gl_Position = vec4(position, 1.0);',
    '}',
  ].join('\n'),
  fragmentShader: function(atmosphereFunctions){
    let originalGLSL = [
    '//The aurora is marched into a view independent map of the upper hemisphere, the',
    '//same stereographic map the clouds use (see cloud-march.glsl), rather than once',
    '//per pixel in every sky pass. The sky dome, the moon pass and the metering pass',
    '//then read one texel each. The aurora only emits -- nothing lights it and nothing',
    '//in it casts a shadow -- and it hangs 100km and more overhead, so the camera',
    '//walking about underneath it moves nothing. The only thing that changes the map',
    '//is time, which is slow, so every frame blends into the last one: the blue noise',
    '//step jitter and the sub texel jitter average away over a few dozen frames.',
    '//',
    '//The aurora itself is a set of curtains: thin sheets hanging along the magnetic',
    '//field, their shape along the arc baked each frame by aurora-curtain.glsl. This',
    '//pass marches the shell they hang in, from where each ray enters the bottom of it',
    '//to where it leaves the top, on a round Earth, so low on the horizon the curtains',
    '//crowd together and foreshorten as they really do.',
    '//',
    '//AURORA_MAP_K must match CLOUD_MAP_K in cloud-march.glsl, and AURORA_MAP_K in',
    '//atmosphere-pass.glsl and AuroraRenderer.js. AURORA_CURTAIN_U_RANGE must match',
    '//aurora-curtain.glsl.',

    'varying vec2 vUv;',

    'uniform sampler2D blueNoiseTexture;',
    'uniform float numberOfAuroraRaymarchingSteps;',

    '//What each emitter looks like, in linear sRGB, per kilorayleigh, in units of the',
    '//luminance of a real dark sky (AuroraRenderer.js derives them from the CIE 1931',
    '//observer). The map is stored in these same dark-sky units; the sky passes turn',
    '//them into their own units against their own dark-sky floor.',
    'uniform vec3 auroraPromptEmission; //N2+ 427.8nm with the visible N2 first positive bands',
    'uniform vec3 auroraGreenEmission;  //O(1S) 557.7nm',
    'uniform vec3 auroraRedEmission;    //O(1D) 630.0nm and 636.4nm',
    '//How hard the incoming electrons are, 0 soft to 1 hard. Harder electrons reach',
    "//deeper, pushing the curtain's lower edge down and the pink fringe out below the",
    '//green, and leave less for the high red.',
    'uniform float auroraEnergy;',

    '//The curtains (aurora-curtain.glsl): one arc per channel, mipmapped.',
    'uniform sampler2D auroraFoldMap;',
    'uniform sampler2D auroraBrightnessMap;',
    'uniform sampler2D auroraRayMap;',
    '//Where the curtains hang, in the sky frame (x south, y up, z west). Poleward is the',
    "//horizontal direction towards the magnetic pole of the observer's hemisphere;",
    '//field lines lean that way as they descend, by the cotangent of the dip angle.',
    'uniform vec2 auroraPoleward;',
    'uniform float auroraCotDip;',
    "uniform float auroraOvalOffset; //km poleward of the observer to the oval's equatorward edge",
    'uniform float auroraOvalWidth;  //km across the oval, equatorward edge to poleward edge',
    '//Radius of the oval the arcs lie along, km. The arcs bend poleward towards their',
    '//east and west ends, which from the ground bends them down towards the poleward',
    '//horizon.',
    'uniform float auroraOvalRadius;',
    '//The storm (AuroraRenderer.js turns <sky-aurora-activity> into all of these):',
    'uniform float auroraColumnScale; //Brightness, against AURORA_COLUMN_KR',
    'uniform float auroraRedScale;    //Extra high red, which great storms carry to low latitudes',

    '//Pulsating patches (aurora-patch.glsl), and how bright they are this frame: they',
    '//come up as a substorm dies down (AuroraRenderer.js). 0 skips them.',
    'uniform sampler2D auroraPatchMap;',
    'uniform float auroraPatchScale;',

    '//Towards the sun, for the sunlit tops of the curtains.',
    'uniform vec3 auroraSunDirection;',

    '//Map and temporal parameters',
    'uniform sampler2D auroraHistoryMap; //Last frame, the same size as this target',
    'uniform float auroraHistoryBlend;   //Weight of this frame, 1 throws the history away',
    'uniform vec2 auroraJitter;          //Sub texel offset this frame, [-0.5, 0.5]',
    'uniform vec2 auroraMapTexelSize;    //1 / map size',
    'uniform float auroraFrame;          //Frame counter, walks the blue noise in time',

    'const float AURORA_MAP_K = 1.0723687100246826;',
    'const float GOLDEN_RATIO_CONJUGATE = 0.61803398875;',

    'const float AURORA_CURTAIN_U_RANGE = 6400.0; //km of arc the curtain maps span',
    'const float AURORA_CURTAIN_TEXELS = 4096.0;',

    '//Where each of the four arcs sits, as a fraction of the way across the oval from',
    '//its equatorward edge.',
    'const vec4 AURORA_ARC_FRACTION = vec4(0.1, 0.35, 0.6, 0.85);',

    '//The sheet: a Gaussian this many km across (real curtains are about 1km; 3 keeps',
    '//them from vanishing between map texels), with a faint wide glow around it.',
    'const float AURORA_SHEET_WIDTH = 3.0;',
    'const float AURORA_HALO_WIDTH = 30.0;',
    'const float AURORA_HALO_AMOUNT = 0.08;',
    '//The red is mostly glow, not sheet: O(1D) lives nearly two minutes before it',
    '//emits, and drifts and blurs out of the curtain in that time.',
    'const float AURORA_RED_SHEET_AMOUNT = 0.3;',
    'const float AURORA_RED_HALO_AMOUNT = 0.1;',

    '//Emission. A curtain of brightness 1 carries this many kR of 427.8nm up its',
    '//length (the column along the field), times auroraColumnScale. Green and red are',
    '//set against it.',
    'const float AURORA_COLUMN_KR = 10.0;',

    '//The ionization profile along a field line: a Gaussian below the peak, which is',
    '//the sharp lower border, and an exponential tail above it. The peak sits lower',
    '//the harder the electrons (auroraEnergy), from about 5keV to 20keV and more.',
    'const float AURORA_PEAK_HEIGHT_SOFT = 120.0;',
    'const float AURORA_PEAK_HEIGHT_HARD = 95.0;',
    'const float AURORA_LOWER_SCALE = 5.0;',
    'const float AURORA_UPPER_SCALE = 22.0;',

    '//Green, in kR per kR of 427.8, switched off below the quenching floor: under',
    '//about 100km collisions take the O(1S) energy before it can emit, while the',
    '//prompt N2 bands go on glowing. That is the pink lower fringe.',
    'const float AURORA_GREEN_PER_PROMPT = 3.0;',
    'const vec2 AURORA_GREEN_QUENCHING = vec2(92.0, 104.0);',

    '//Red, in kR per kR of 427.8, high and wide, and strong for soft electrons.',
    'const float AURORA_RED_PEAK_HEIGHT = 240.0;',
    'const float AURORA_RED_LOWER_SCALE = 35.0;',
    'const float AURORA_RED_UPPER_SCALE = 90.0;',
    'const float AURORA_RED_PER_PROMPT_SOFT = 1.2;',
    'const float AURORA_RED_PER_PROMPT_HARD = 0.15;',

    '//The altitude the field line offset is measured from: a curtain hangs straight',
    '//above its footprint here and leans equatorward above it.',
    'const float AURORA_FOOT_HEIGHT = 100.0;',

    '//Pulsating patches: the map spans this many km each way from the observer in this',
    '//many texels (both must match aurora-patch.glsl and AuroraRenderer.js). The',
    '//electrons behind them are hard, so they glow low and thin: a lower edge like the',
    "//curtains', around this peak, with a short upper tail.",
    'const float AURORA_PATCH_EXTENT = 1200.0;',
    'const float AURORA_PATCH_TEXELS = 256.0;',
    'const float AURORA_PATCH_PEAK_HEIGHT = 105.0;',
    'const float AURORA_PATCH_UPPER_SCALE = 12.0;',

    "//Sunlit tops. Where a curtain rises out of the Earth's shadow into sunlight, its",
    '//N2+ ions scatter the sunlight at 391.4nm and 427.8nm, many times over what the',
    '//electrons alone excite, and the tops of the rays turn blue violet: sunlit aurora,',
    "//seen in twilight. The shadow's edge is softened across these heights (km) above",
    '//the ground, where the lower atmosphere absorbs the grazing sunlight. The glow',
    '//follows the ions far up the field line.',
    'const vec2 AURORA_SUNLIT_SCREEN = vec2(60.0, 140.0);',
    'const float AURORA_SUNLIT_PER_PROMPT = 20.0;',
    'const float AURORA_SUNLIT_HEIGHT_ABOVE_PEAK = 100.0;',
    'const float AURORA_SUNLIT_LOWER_SCALE = 40.0;',
    'const float AURORA_SUNLIT_UPPER_SCALE = 200.0;',
    '//Linear sRGB per kR of 427.8nm, in dark-sky units, with 3 kR of 391.4nm alongside',
    '//it: the same CIE 1931 working as the other lines (AuroraRenderer.js).',
    'const vec3 AURORA_SUNLIT_EMISSION = vec3(0.02137, 0.0, 0.14540);',

    '//Marching steps per <sky-aurora-raymarch-steps>. The steps are cheap now -- three',
    '//texture reads -- and a grazing ray crosses 2000km of shell.',
    'const float AURORA_STEP_MULTIPLIER = 2.0;',

    '$atmosphericFunctions',

    '//Distance along a ray from radius r0 to where it leaves a sphere of the given',
    '//radius, from inside it. radius^2 - r0^2 is factored so single precision does not',
    '//take the difference of two numbers near 4e7.',
    'float raySphereExit(float r0, float cosZenith, float radius){',
      'float b = r0 * cosZenith;',
      'return -b + sqrt(max(b * b + (radius - r0) * (radius + r0), 0.0));',
    '}',

    '//Where a point in the shell hangs from: (u, v, h). v is km poleward and u km',
    '//along the arc (magnetic east) of the observer, measured on the ground, after',
    '//following the field line from the point down to AURORA_FOOT_HEIGHT; h is the',
    "//point's altitude in km.",
    'vec3 auroraFootprint(vec3 position, vec2 magneticEast){',
      'float r = length(position);',
      'float h = r - RADIUS_OF_EARTH;',
      'vec2 ground = position.xz * (RADIUS_OF_EARTH / r);',
      'ground += (h - AURORA_FOOT_HEIGHT) * auroraCotDip * auroraPoleward;',
      'return vec3(dot(ground, magneticEast), dot(ground, auroraPoleward), h);',
    '}',

    '//Emission per km of column along a field line, normalized so it integrates to 1',
    '//over altitude: a Gaussian of scale lower below the peak, an exponential of scale',
    '//upper above it. sqrt(pi) / 2 = 0.8862269.',
    'float columnProfile(float h, float peak, float lower, float upper){',
      'float x = h - peak;',
      'float shape = x < 0.0 ? exp(-x * x / (lower * lower)) : exp(-x / upper);',
      'return shape / (0.8862269 * lower + upper);',
    '}',

    '//The glow along one ray, in units of the luminance of a real dark sky: the sky',
    '//passes scale it by their own dark-sky floor when they read the map.',
    'vec3 auroraRayMarchPass(vec3 rayStartPosition, vec3 rayDirection){',
      '//From the bottom of the shell to its top. The observer is inside both.',
      'float r0 = rayStartPosition.y;',
      'float tStart = raySphereExit(r0, rayDirection.y, RADIUS_OF_AURORA_BOTTOM);',
      'float tEnd = raySphereExit(r0, rayDirection.y, RADIUS_OF_AURORA_TOP);',
      'float span = tEnd - tStart;',
      'float numberOfSteps = numberOfAuroraRaymarchingSteps * AURORA_STEP_MULTIPLIER;',

      '//Magnetic east, a right angle clockwise from poleward seen from above. In (x, z)',
      '//with x south and z west, north (-1, 0) turns to east (0, -1).',
      'vec2 magneticEast = vec2(-auroraPoleward.y, auroraPoleward.x);',

      '//How far the footprint moves per km of ray, along the arc and across it. A',
      "//step's jump along the arc picks the mip of the curtain maps, so a long step",
      '//averages the rays it jumps over; its jump across widens the sheet (keeping its',
      '//integral), so a long step cannot land between curtains and miss them. Both are',
      '//near constant along a ray, so the ends stand for the whole of it.',
      'vec3 footStart = auroraFootprint(rayStartPosition + tStart * rayDirection, magneticEast);',
      'vec3 footEnd = auroraFootprint(rayStartPosition + tEnd * rayDirection, magneticEast);',
      'vec2 footPerKm = abs(footEnd.xy - footStart.xy) / max(span, 1e-3);',

      '//Where this frame puts the curtain bottoms and how much red it leaves.',
      'float peakHeight = mix(AURORA_PEAK_HEIGHT_SOFT, AURORA_PEAK_HEIGHT_HARD, auroraEnergy);',
      'float redPerPrompt = mix(AURORA_RED_PER_PROMPT_SOFT, AURORA_RED_PER_PROMPT_HARD, auroraEnergy) * auroraRedScale;',
      'vec4 arcBase = auroraOvalOffset + AURORA_ARC_FRACTION * auroraOvalWidth;',
      'float oneOverOvalDiameter = 0.5 / auroraOvalRadius;',

      '//Stratified: one blue noise offset per texel, the same fraction into every',
      '//step, walked by the golden ratio each frame so the history averages them.',
      'float jitter = fract(texture(blueNoiseTexture, gl_FragCoord.xy * 0.0078125).r + auroraFrame * GOLDEN_RATIO_CONJUGATE);',

      '//Steps crowd towards the bottom of the shell, t going as the square of the step',
      '//index, where the sharp lower border is: about 4km steps there overhead, where an',
      '//even spacing gave 9, against a 5km edge.',
      'vec3 linearAuroraGlow = vec3(0.0);',
      'vec3 patchGlow = vec3(0.0);',
      'float footJump = length(footPerKm);',
      'float patchTexelsPerKm = AURORA_PATCH_TEXELS / (2.0 * AURORA_PATCH_EXTENT);',
      'for(float i = 0.0; i < numberOfSteps; i++){',
        'float stepFraction = (i + jitter) / numberOfSteps;',
        'float dt = 2.0 * stepFraction * span / numberOfSteps;',
        'vec3 position = rayStartPosition + (tStart + span * stepFraction * stepFraction) * rayDirection;',
        'vec3 foot = auroraFootprint(position, magneticEast);',

        '//Pulsating patches, which lie between the curtains as much as under them.',
        'if(auroraPatchScale > 0.0){',
          'vec2 patchUV = foot.xy / (2.0 * AURORA_PATCH_EXTENT) + 0.5;',
          'if(all(greaterThan(patchUV, vec2(0.0))) && all(lessThan(patchUV, vec2(1.0)))){',
            'float patchDensity = textureLod(auroraPatchMap, patchUV, log2(max(footJump * dt * patchTexelsPerKm, 1.0))).r;',
            'if(patchDensity > 1e-4){',
              'float patchPrompt = columnProfile(foot.z, AURORA_PATCH_PEAK_HEIGHT, AURORA_LOWER_SCALE, AURORA_PATCH_UPPER_SCALE);',
              'float patchGreen = AURORA_GREEN_PER_PROMPT * patchPrompt * smoothstep(AURORA_GREEN_QUENCHING.x, AURORA_GREEN_QUENCHING.y, foot.z);',
              'patchGlow += (dt * patchDensity) * (patchPrompt * auroraPromptEmission + patchGreen * auroraGreenEmission);',
            '}',
          '}',
        '}',

        'float x = foot.x / AURORA_CURTAIN_U_RANGE + 0.5;',
        'if(x <= 0.0 || x >= 1.0){',
          'continue;',
        '}',

        'float lod = log2(max(footPerKm.x * dt * AURORA_CURTAIN_TEXELS / AURORA_CURTAIN_U_RANGE, 1.0));',
        'vec4 fold = textureLod(auroraFoldMap, vec2(x, 0.5), lod);',
        'vec4 brightness = textureLod(auroraBrightnessMap, vec2(x, 0.5), lod);',
        'vec4 rays = textureLod(auroraRayMap, vec2(x, 0.5), lod);',

        '//Km across from each of the four sheets, and the sheets widened by the jump.',
        'float halfStepAcross = 0.5 * footPerKm.y * dt;',
        'float sheetWidthSquared = AURORA_SHEET_WIDTH * AURORA_SHEET_WIDTH + halfStepAcross * halfStepAcross;',
        'float haloWidthSquared = AURORA_HALO_WIDTH * AURORA_HALO_WIDTH + halfStepAcross * halfStepAcross;',
        'vec4 across = foot.y - (arcBase + foot.x * foot.x * oneOverOvalDiameter + fold);',
        'vec4 acrossSquared = across * across;',
        'float sheet = dot(brightness * rays, exp(-acrossSquared / sheetWidthSquared)) * AURORA_SHEET_WIDTH * inversesqrt(sheetWidthSquared);',
        'float halo = dot(brightness, exp(-acrossSquared / haloWidthSquared)) * AURORA_HALO_WIDTH * inversesqrt(haloWidthSquared);',
        'if(sheet + halo < 1e-4){',
          'continue;',
        '}',

        '//kR of 427.8 per km of column at this height, and what rides on it.',
        'float prompt = columnProfile(foot.z, peakHeight, AURORA_LOWER_SCALE, AURORA_UPPER_SCALE);',
        'float green = AURORA_GREEN_PER_PROMPT * prompt * smoothstep(AURORA_GREEN_QUENCHING.x, AURORA_GREEN_QUENCHING.y, foot.z);',
        'float red = redPerPrompt * columnProfile(foot.z, AURORA_RED_PEAK_HEIGHT, AURORA_RED_LOWER_SCALE, AURORA_RED_UPPER_SCALE);',

        'float curtain = sheet + AURORA_HALO_AMOUNT * halo;',
        'vec3 curtainEmission = curtain * (prompt * auroraPromptEmission + green * auroraGreenEmission);',
        'vec3 redEmission = (AURORA_RED_SHEET_AMOUNT * sheet + AURORA_RED_HALO_AMOUNT * halo) * red * auroraRedEmission;',

        "//In sunlight: on the sun's side of the Earth, or far enough off the axis of its",
        '//shadow to clear it.',
        'float alongSun = dot(position, auroraSunDirection);',
        'float fromShadowAxis = length(position - alongSun * auroraSunDirection);',
        'float sunlit = alongSun > 0.0 ? 1.0 : smoothstep(RADIUS_OF_EARTH + AURORA_SUNLIT_SCREEN.x, RADIUS_OF_EARTH + AURORA_SUNLIT_SCREEN.y, fromShadowAxis);',
        'float resonant = AURORA_SUNLIT_PER_PROMPT * columnProfile(foot.z, peakHeight + AURORA_SUNLIT_HEIGHT_ABOVE_PEAK, AURORA_SUNLIT_LOWER_SCALE, AURORA_SUNLIT_UPPER_SCALE);',
        'vec3 sunlitEmission = (curtain * sunlit * resonant) * AURORA_SUNLIT_EMISSION;',

        'linearAuroraGlow += dt * (curtainEmission + redEmission + sunlitEmission);',
      '}',

      '//In dark-sky luminance units: 1 is the brightness of a real moonless sky.',
      'return AURORA_COLUMN_KR * (auroraColumnScale * linearAuroraGlow + auroraPatchScale * patchGlow);',
    '}',

    'void main(){',
      '//Stereographic projection from the nadir, as in cloud-march.glsl. The map is the',
      '//same size as its history, so this texel reads its own history texel directly.',
      'vec2 uv = vUv + auroraJitter * auroraMapTexelSize;',
      'vec2 p = (2.0 * uv - 1.0) * AURORA_MAP_K;',
      'float pSquared = dot(p, p);',
      'vec3 rayDirection = vec3(2.0 * p.x, 1.0 - pSquared, 2.0 * p.y) / (1.0 + pSquared);',

      '//The aurora only ever sits above the horizon; the guard band below stays empty.',
      'vec3 glow = vec3(0.0);',
      'if(rayDirection.y > 0.0){',
        'glow = auroraRayMarchPass(vec3(0.0, RADIUS_OF_EARTH, 0.0), rayDirection);',
      '}',

      'vec3 history = texelFetch(auroraHistoryMap, ivec2(gl_FragCoord.xy), 0).rgb;',
      'gl_FragColor = vec4(mix(history, glow, auroraHistoryBlend), 1.0);',
    '}',
    ];

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      updatedLines.push(originalGLSL[i].replace(/\$atmosphericFunctions/g, atmosphereFunctions));
    }

    return updatedLines.join('\n');
  }
};

StarrySky.Materials.Aurora.auroraCurtain = {
  uniforms: function(){
    return {
      auroraTime: {value: 0.0},
      auroraFoldScale: {value: 1.0}
    };
  },
  vertexShader: [
    'varying vec2 vUv;',

    '//A full target quad. The cloud passes draw with a bare THREE.Camera whose matrices',
    "//are identity, so the plane's vertices are already in clip space.",
    'void main(){',
      'vUv = uv;',
      'gl_Position = vec4(position, 1.0);',
    '}',
  ].join('\n'),
  fragmentShader: [
    "//The aurora's curtains, baked once per frame into three strips 4096 texels long",
    '//and one high, one arc of the auroral oval per channel. A curtain is a sheet a',
    '//few kilometres thick hanging along the magnetic field, running thousands of',
    '//kilometres east to west, so everything about it is a function of one number:',
    '//how far along the arc (magnetic east) you are, in kilometres from the observer.',
    "//  location 0 -- how far the arc has folded poleward there (km). The oval's own",
    '//                bend is added in the march, where it runs to 2000km and more,',
    '//                far past what a half float holds to the kilometre.',
    '//  location 1 -- how bright the arc is there, 0 to 1',
    '//  location 2 -- the bright vertical rays, 0 to 1',
    '//aurora-march.glsl reads them back with mipmaps, so a step that jumps many texels',
    '//along the arc averages them instead of point sampling.',
    '//',
    '//AURORA_CURTAIN_U_RANGE must match aurora-march.glsl.',

    'varying vec2 vUv;',

    "//The aurora's own clock, in seconds: the wall clock run faster or slower with the",
    '//storm (AuroraRenderer.js). It is integrated, not scaled, so a storm that',
    '//strengthens moves the curtains faster from where they are instead of jumping.',
    'uniform float auroraTime;',
    '//How far the arcs fold, against AURORA_FOLD_AMPLITUDE: more in a strong storm.',
    'uniform float auroraFoldScale;',

    'layout(location = 1) out highp vec4 auroraArcBrightness;',
    'layout(location = 2) out highp vec4 auroraArcRays;',

    'const float AURORA_CURTAIN_U_RANGE = 6400.0;',

    '//Folds, km of poleward displacement at three scales: the great loops, the folds,',
    '//and the small curls. The time rates are per second of wall clock.',
    'const vec3 AURORA_FOLD_AMPLITUDE = vec3(70.0, 25.0, 6.0);',
    'const vec3 AURORA_FOLD_WAVELENGTH = vec3(500.0, 150.0, 40.0);',
    'const vec3 AURORA_FOLD_RATE = vec3(0.004, 0.012, 0.03);',

    '//Rays, km across, and how fast they walk along the arc in noise cycles a second.',
    'const vec2 AURORA_RAY_WIDTH = vec2(6.0, 20.0);',
    'const float AURORA_RAY_DRIFT = 0.3;',
    '//How dark the gaps between rays get, 0 (no rays) to 1 (black gaps).',
    'const float AURORA_RAY_CONTRAST = 0.65;',

    '//Each arc is brighter in some stretches than others, over this many km.',
    'const float AURORA_BRIGHTNESS_WAVELENGTH = 900.0;',
    'const float AURORA_BRIGHTNESS_RATE = 0.003;',
    '//Peak brightness of each of the four arcs.',
    'const vec4 AURORA_ARC_WEIGHT = vec4(0.6, 1.0, 0.8, 0.4);',

    '//Hash without sine (Dave Hoskins, https://www.shadertoy.com/view/4djSRW, MIT',
    '//License). The usual fract(sin(x) * 43758) falls apart once x reaches the',
    '//thousands, and the time terms here get there within the hour.',
    'vec2 hash(vec2 p){',
      'vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));',
      'p3 += dot(p3, p3.yzx + 33.33);',
      'return 2.0 * fract((p3.xx + p3.yz) * p3.zy) - 1.0;',
    '}',

    '//Simplex noise from https://www.shadertoy.com/view/Msf3WH (MIT License)',

    'float simplexNoise(vec2 p){',
      'const float K1 = 0.366025404; // (sqrt(3)-1)/2;',
      'const float K2 = 0.211324865; // (3-sqrt(3))/6;',

      'vec2  i = floor(p + (p.x + p.y) * K1);',
      'vec2  a = p - i + (i.x + i.y) * K2;',
      'float m = step(a.y, a.x);',
      'vec2  o = vec2(m, 1.0 - m);',
      'vec2  b = a - o + K2;',
      'vec2  c = a - 1.0 + 2.0 * K2;',
      'vec3  h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c) ), 0.0);',
      'vec3  n = h * h * h * h * vec3(dot(a, hash(i + 0.0)), dot(b, hash(i + o)), dot(c, hash(i + 1.0)));',

      'return dot(n, vec3(70.0));',
    '}',

    'void main(){',
      'float u = (vUv.x - 0.5) * AURORA_CURTAIN_U_RANGE;',
      'float t = auroraTime;',

      'vec4 fold;',
      'vec4 brightness;',
      'vec4 rays;',
      'for(int k = 0; k < 4; ++k){',
        'float seed = float(k);',

        '//Where the arc sits: three octaves of folding.',
        'vec3 amplitude = AURORA_FOLD_AMPLITUDE * auroraFoldScale;',
        'float f = amplitude.x * simplexNoise(vec2(u / AURORA_FOLD_WAVELENGTH.x, t * AURORA_FOLD_RATE.x + seed * 11.3));',
        'f += amplitude.y * simplexNoise(vec2(u / AURORA_FOLD_WAVELENGTH.y + seed * 5.7, t * AURORA_FOLD_RATE.y + seed * 3.1));',
        'f += amplitude.z * simplexNoise(vec2(u / AURORA_FOLD_WAVELENGTH.z, t * AURORA_FOLD_RATE.z + seed * 1.7));',
        'fold[k] = f;',

        '//Stretches of the arc brighten and fade.',
        'float b = simplexNoise(vec2(u / AURORA_BRIGHTNESS_WAVELENGTH + seed * 2.3, t * AURORA_BRIGHTNESS_RATE + seed * 4.1));',
        'brightness[k] = AURORA_ARC_WEIGHT[k] * smoothstep(-0.35, 0.5, b);',

        '//Rays: two widths, walking along the arc, squared so they read as bright',
        '//streaks over darker gaps rather than a soft ripple.',
        'float r1 = simplexNoise(vec2(u / AURORA_RAY_WIDTH.x - t * AURORA_RAY_DRIFT, seed * 9.1 + t * 0.05));',
        'float r2 = simplexNoise(vec2(u / AURORA_RAY_WIDTH.y + t * 0.3 * AURORA_RAY_DRIFT, seed * 6.7 + t * 0.02));',
        'float r = clamp(0.5 + 0.5 * (0.6 * r1 + 0.4 * r2), 0.0, 1.0);',
        'rays[k] = (1.0 - AURORA_RAY_CONTRAST) + AURORA_RAY_CONTRAST * r * r;',
      '}',

      'gl_FragColor = fold;',
      'auroraArcBrightness = brightness;',
      'auroraArcRays = rays;',
    '}',
  ].join('\n')
};

StarrySky.Materials.Aurora.auroraPatch = {
  uniforms: function(){
    return {
      auroraPatchTime: {value: 0.0}
    };
  },
  vertexShader: [
    'varying vec2 vUv;',

    '//A full target quad. The cloud passes draw with a bare THREE.Camera whose matrices',
    "//are identity, so the plane's vertices are already in clip space.",
    'void main(){',
      'vUv = uv;',
      'gl_Position = vec4(position, 1.0);',
    '}',
  ].join('\n'),
  fragmentShader: [
    '//Pulsating aurora: the diffuse patches, tens of kilometres across, that blink on',
    '//and off every few seconds, most of all as a substorm dies down. Baked once per',
    '//frame into a map of the ground around the observer, where each patch hangs along',
    "//the field above; aurora-march.glsl reads it at every step's footprint.",
    '//',
    '//Every patch cell carries its own period, phase and duty, so the patches blink out',
    '//of step with one another the way real ones do. They drift slowly eastward with the',
    '//plasma they sit in. Real patches are ragged and mottled, a lot like thin cloud,',
    '//with a flat glow inside and a soft but definite edge, so each one here is a disc',
    '//whose outline is pushed about by two octaves of noise, cut off by a smoothstep',
    '//rather than a Gaussian (which read as a round fuzzy lamp), and mottled inside.',
    '//',
    '//AURORA_PATCH_EXTENT must match aurora-march.glsl.',

    'varying vec2 vUv;',

    'uniform float auroraPatchTime; //Seconds of wall clock; pulsation does not speed up with the storm',

    'const float AURORA_PATCH_EXTENT = 1200.0; //km from the observer to the edge of the map',
    'const float AURORA_PATCH_CELL = 80.0;     //km, about one patch per cell',
    'const float AURORA_PATCH_DRIFT = 0.5;     //km per second, eastward',
    '//Patches mostly lie equatorward of the arcs: they fade out this far poleward (km).',
    'const vec2 AURORA_PATCH_POLEWARD_FADE = vec2(250.0, 600.0);',
    '//Periods run from here to here (seconds), and each patch is on for this fraction of',
    '//its period, easing on over the first fraction of it and off over the last. Real',
    '//patches can switch in a fraction of a second, but at that speed they read as a',
    '//glitch rather than a slow breath of light.',
    'const vec2 AURORA_PATCH_PERIOD = vec2(5.0, 20.0);',
    'const float AURORA_PATCH_DUTY = 0.5;',
    'const float AURORA_PATCH_EASE_ON = 0.15;',
    'const float AURORA_PATCH_EASE_OFF = 0.2;',
    '//The fraction of cells that hold a patch at all.',
    'const float AURORA_PATCH_OCCUPANCY = 0.6;',

    "//How far the noise pushes a patch's outline about, as a fraction of its radius,",
    '//and how deep the mottling inside it runs.',
    'const float AURORA_PATCH_RAGGEDNESS = 0.55;',
    'const float AURORA_PATCH_MOTTLING = 0.45;',

    '//Hash without sine (Dave Hoskins, https://www.shadertoy.com/view/4djSRW, MIT',
    '//License), four values per cell.',
    'vec4 hash42(vec2 p){',
      'vec4 p4 = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099));',
      'p4 += dot(p4, p4.wzxy + 33.33);',
      'return fract((p4.xxyz + p4.yzzw) * p4.zywx);',
    '}',

    '//Value noise, 0 to 1, and two octaves of it.',
    'float valueNoise(vec2 p){',
      'vec2 i = floor(p);',
      'vec2 f = fract(p);',
      'f = f * f * (3.0 - 2.0 * f);',
      'float a = hash42(i).x;',
      'float b = hash42(i + vec2(1.0, 0.0)).x;',
      'float c = hash42(i + vec2(0.0, 1.0)).x;',
      'float d = hash42(i + vec2(1.0, 1.0)).x;',
      'return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);',
    '}',

    'float twoOctaves(vec2 p){',
      'return 0.65 * valueNoise(p) + 0.35 * valueNoise(2.3 * p + 7.1);',
    '}',

    'void main(){',
      '//u along magnetic east, v poleward, km, as the march measures footprints.',
      'vec2 foot = (vUv - 0.5) * (2.0 * AURORA_PATCH_EXTENT);',
      'vec2 cellPosition = (foot - vec2(AURORA_PATCH_DRIFT * auroraPatchTime, 0.0)) / AURORA_PATCH_CELL;',
      'vec2 cell = floor(cellPosition);',

      'float patchDensity = 0.0;',
      'for(int j = -1; j <= 1; ++j){',
        'for(int i = -1; i <= 1; ++i){',
          'vec2 neighbour = cell + vec2(float(i), float(j));',
          'vec4 h = hash42(neighbour);',
          'vec4 g = hash42(neighbour + 71.3);',
          'if(g.w > AURORA_PATCH_OCCUPANCY){',
            'continue;',
          '}',

          '//A ragged, slightly squashed patch somewhere in its cell: the outline is',
          '//pushed about by noise tied to the patch, so it keeps its shape as it drifts',
          '//and blinks.',
          'vec2 centre = neighbour + 0.2 + 0.6 * h.xy;',
          'float radius = 0.3 + 0.3 * h.z;',
          'vec2 local = cellPosition - neighbour;',
          'vec2 warp = vec2(twoOctaves(3.0 * local + 17.0 * g.xy), twoOctaves(3.0 * local + 23.0 * h.zw + 5.2)) - 0.5;',
          'vec2 offset = cellPosition - centre + (2.0 * AURORA_PATCH_RAGGEDNESS * radius) * warp;',
          'offset.y *= 1.0 + g.z;',
          'float shape = 1.0 - smoothstep(0.5 * radius, radius, length(offset));',
          'shape *= (1.0 - AURORA_PATCH_MOTTLING) + AURORA_PATCH_MOTTLING * twoOctaves(6.0 * local + 31.0 * g.zw);',

          '//On for AURORA_PATCH_DUTY of its period, easing on and a little more slowly off.',
          'float period = mix(AURORA_PATCH_PERIOD.x, AURORA_PATCH_PERIOD.y, h.w);',
          'float cycle = fract(auroraPatchTime / period + g.x);',
          'float pulse = smoothstep(0.0, AURORA_PATCH_EASE_ON, cycle) * (1.0 - smoothstep(AURORA_PATCH_DUTY - AURORA_PATCH_EASE_OFF, AURORA_PATCH_DUTY, cycle));',

          'patchDensity = max(patchDensity, shape * pulse * (0.5 + 0.5 * g.y));',
        '}',
      '}',

      'patchDensity *= 1.0 - smoothstep(AURORA_PATCH_POLEWARD_FADE.x, AURORA_PATCH_POLEWARD_FADE.y, foot.y);',
      'gl_FragColor = vec4(patchDensity, 0.0, 0.0, 1.0);',
    '}',
  ].join('\n')
};

StarrySky.Materials.Fog.fogParsMaterial = {
  fragmentShader: function(rayleigh, exposure, groundFexDistanceMultiplier, useAdvancedAtmospehericPerspective, atmosphericParameters){
    let originalGLSL = [
    '#ifdef USE_FOG',
      'uniform vec3 fogColor; //Phi-Theta of Sun and Phi of Mooon',
      'varying float vFogDepth;',
      '#ifdef FOG_EXP2',
        'uniform float fogDensity;',
      '#else',
        'uniform float fogNear;',
        'uniform float fogFar;',
        '#if($useAdvancedAtmospehericPerspective)',
          'varying vec3 vFogWorldPosition;',
          'varying vec3 vSunDirection;',
          'varying vec3 vMoonDirection;',
          'varying vec3 vSunE;          // Sun radiance, color-shifted by atmospheric extinction',
          'varying vec3 vMoonE;         // Moon radiance, color-shifted by atmospheric extinction',
          'varying vec3 vMoonLightColor;',

          'const float fogLightExposure = $exposure;',
          'const float groundFexDistanceMultiplier = $groundFexDistanceMultiplier;',

          '// Same beta values as the sky LUT bake (template-substituted from sky-atmospheric-parameters,',
          '// converted from per-km to per-meter to match world-space distances).',
          'const vec3 betaR = $rayleighBeta;',
          'const vec3 betaM = $mieBeta;',
          'const vec3 betaExt = betaR + betaM;',

          '// Cornette-Shanks Mie phase function -- matches atmosphere-functions.glsl miePhaseFunction.',
          'const float MIE_G = $mieDirectionalG;',
          'const float MIE_G_SQUARED = MIE_G * MIE_G;',
          'const float MIE_PHASE_COEFF = 1.5 * (1.0 - MIE_G_SQUARED) / (2.0 + MIE_G_SQUARED);',
          'const float THREE_OVER_SIXTEEN_PI = 0.05968310365946075;',

          'const vec3 up = vec3(0.0, 1.0, 0.0);',
          'const float pi = 3.1415926535897932;',

          'vec4 fogsRGBToLinear(vec4 value ) {',
          '	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );',
          '}',

          'vec4 fogLinearTosRGB(vec4 value ) {',
          '	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );',
          '}',

          '//Tonemapper. FOG_SKY_TONEMAPPER must match SKY_TONEMAPPER in atmosphere-pass.glsl',
          '//and moon-and-sun-output.glsl, so the ground seen through the fog is tonemapped',
          '//the same way as the sky above it (0 AES, 1 PBR Neutral, 2 AgX). This chunk goes',
          '//into every THREE material, hence the fog prefix: THREE has its own AgXToneMapping.',
          'const int FOG_SKY_TONEMAPPER = 1;',

          'vec3 MyAESFilmicToneMapping(vec3 color) {',
            'return clamp((color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14), 0.0, 1.0);',
          '}',

          '//https://github.com/KhronosGroup/ToneMapping/tree/main/PBR_Neutral',
          'vec3 fogPBRNeutralToneMapping(vec3 color) {',
            'const float startCompression = 0.8 - 0.04;',
            'const float desaturation = 0.15;',
            'float x = min(color.r, min(color.g, color.b));',
            'float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;',
            'color -= offset;',
            'float peak = max(color.r, max(color.g, color.b));',
            'if(peak < startCompression){',
              'return color;',
            '}',
            'const float d = 1.0 - startCompression;',
            'float newPeak = 1.0 - d * d / (peak + d - startCompression);',
            'color *= newPeak / peak;',
            'float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);',
            'return mix(color, vec3(newPeak), g);',
          '}',

          '//https://iolite-engine.com/blog_posts/minimal_agx_implementation -- returns linear.',
          'vec3 fogAgXToneMapping(vec3 color) {',
            'const mat3 agxInset = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,',
              '0.0784335999999992, 0.878468636469772, 0.0784336,',
              '0.0792237451477643, 0.0791661274605434, 0.879142973793104);',
            'const mat3 agxOutset = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,',
              '-0.0980208811401368, 1.15190312990417, -0.0980434501171241,',
              '-0.0990297440797205, -0.0989611768448433, 1.15107367264116);',
            'const float minEv = -12.47393;',
            'const float maxEv = 4.026069;',
            'vec3 v = agxInset * max(color, vec3(0.0));',
            'v = (clamp(log2(max(v, vec3(1e-10))), minEv, maxEv) - minEv) / (maxEv - minEv);',
            'vec3 v2 = v * v;',
            'vec3 v4 = v2 * v2;',
            'v = 15.5 * v4 * v2 - 40.14 * v4 * v + 31.96 * v4 - 6.868 * v2 * v + 0.4298 * v2 + 0.1191 * v - 0.00232;',
            'v = agxOutset * v;',
            'return pow(max(v, vec3(0.0)), vec3(2.2));',
          '}',

          '//PBR Neutral maps mid grey (0.18) to 0.14, where AES gives 0.27. This was 1.7 to',
          '//match AES at mid grey, but that was set while a black row in the transmittance',
          '//table halved every cloud; with it fixed, 1.7 pushed sunlit cloud into the',
          '//shoulder. At 1.0 the scene sits a little darker than AES and lit tops keep detail.',
          'const float FOG_SKY_NEUTRAL_EXPOSURE = 1.0;',
          '',
          '//Neutral has no toe: it only takes the smallest channel down, so a dark saturated',
          '//colour keeps its dominant channel nearly linear, up to 3x brighter than under',
          '//AES, whose toe crushed it. At night that lit the whole scene. So in the dark the',
          '//curve hands back to AES, blending over this range of the brightest channel out.',
          'const float FOG_SKY_NEUTRAL_TOE_START = 0.05;',
          'const float FOG_SKY_NEUTRAL_TOE_END = 0.25;',

          'vec3 fogSkyToneMap(vec3 color) {',
            'if(FOG_SKY_TONEMAPPER == 1){',
              'vec3 neutral = clamp(fogPBRNeutralToneMapping(FOG_SKY_NEUTRAL_EXPOSURE * color), 0.0, 1.0);',
              'float toe = smoothstep(FOG_SKY_NEUTRAL_TOE_START, FOG_SKY_NEUTRAL_TOE_END, max(neutral.r, max(neutral.g, neutral.b)));',
              'return mix(MyAESFilmicToneMapping(color), neutral, toe);',
            '}',
            'if(FOG_SKY_TONEMAPPER == 2){',
              'return clamp(fogAgXToneMapping(color), 0.0, 1.0);',
            '}',
            'return MyAESFilmicToneMapping(color);',
          '}',

          'float rayleighPhase( float cosTheta ) {',
            'return THREE_OVER_SIXTEEN_PI * ( 1.0 + cosTheta * cosTheta );',
          '}',

          '// The sky LUTs bake 7 orders of multiple scattering which smooth the Mie forward peak;',
          '// single-scatter fog has no such smoothing, so we cap the peak to avoid the un-physical',
          '// brightness blowout when looking near the sun. Cap value chosen to produce a forward',
          '// lobe slightly stronger than the Henyey-Greenstein equivalent at g=0.8 (~3.6).',
          'const float MIE_PHASE_CAP = 5.0;',
          'float miePhase( float cosTheta ) {',
            'float t = 1.0 + MIE_G_SQUARED - 2.0 * MIE_G * cosTheta;',
            'return min(MIE_PHASE_COEFF * ((1.0 + cosTheta * cosTheta) / (t * sqrt(t))), MIE_PHASE_CAP);',
          '}',

          '// Single-scattering aerial perspective using the same beta values and phase functions',
          "// as the Elek sky LUT bake, so ground objects' atmospheric perspective matches the sky.",
          '// vLightE is the source radiance already attenuated by sun-to-observer Kasten-Young',
          "// extinction in the vertex shader (so it's wavelength-shifted -- red at horizon).",
          '// Standard analytic form: integral_0^d beta_sca * P(theta) * E * exp(-beta_ext * x) dx',
          '//                       = (beta_sca * P(theta) / beta_ext) * (1 - exp(-beta_ext * d)) * E',
          'vec3 addLightSource(vec3 viewDirection, vec3 lightDirection, vec3 vLightE, float distToPoint, out vec3 Fex){',
            'Fex = exp(-betaExt * distToPoint);',
            'float cosTheta = dot(viewDirection, lightDirection);',
            'vec3 phaseScatter = betaR * rayleighPhase(cosTheta) + betaM * miePhase(cosTheta);',
            'return (phaseScatter / max(betaExt, vec3(1e-9))) * (vec3(1.0) - Fex) * vLightE;',
          '}',

          'vec3 atmosphericFogMethod() {',
            'vec3 vecToPoint = vFogWorldPosition - cameraPosition;',
            'float distToPoint = length(vecToPoint) * groundFexDistanceMultiplier;',
            'vec3 viewDirection = normalize(vecToPoint);',

            'vec3 FexSun;',
            'vec3 LSun = addLightSource(viewDirection, vSunDirection, vSunE, distToPoint, FexSun);',
            'vec3 FexMoon;',
            'vec3 LMoon = vMoonLightColor * addLightSource(viewDirection, vMoonDirection, vMoonE, distToPoint, FexMoon);',

            'return fogLightExposure * (LSun + LMoon);',
          '}',
        '#endif',
      '#endif',
    '#endif',
    ];

    let updatedLines = [];
    let rayBet = JSON.parse(JSON.stringify(atmosphericParameters.rayleighBeta));
    rayBet.red *= 0.001;
    rayBet.green *= 0.001;
    rayBet.blue *= 0.001;
    const rayleighBeta = `vec3(${rayBet.red.toFixed(16)}, ${rayBet.green.toFixed(16)}, ${rayBet.blue.toFixed(16)})`;
    let mieBet = JSON.parse(JSON.stringify(atmosphericParameters.mieBeta));
    mieBet.red *= 0.001;
    mieBet.green *= 0.001;
    mieBet.blue *= 0.001;
    const mieBeta = `vec3(${mieBet.red.toFixed(16)}, ${mieBet.green.toFixed(16)}, ${mieBet.blue.toFixed(16)})`;
    const mieScaleHeight = atmosphericParameters.mieScaleHeight * 1000.0;
    const rayleighScaleHeight = atmosphericParameters.rayleighScaleHeight * 1000.0;
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$mieDirectionalG/g, atmosphericParameters.mieDirectionalG.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$rayleighBeta/g, rayleighBeta);
      updatedGLSL = updatedGLSL.replace(/\$mieBeta/g, mieBeta);
      updatedGLSL = updatedGLSL.replace(/\$rayleighScaleHeight/g, rayleighScaleHeight.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$rayleigh/g, rayleigh.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$exposure/g, exposure.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$groundFexDistanceMultiplier/g, groundFexDistanceMultiplier.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$mieScaleHeight/g, mieScaleHeight.toFixed(5));

      if(useAdvancedAtmospehericPerspective){
        updatedGLSL = updatedGLSL.replace(/\$useAdvancedAtmospehericPerspective/g, '1');
      }
      else{
        updatedGLSL = updatedGLSL.replace(/\$useAdvancedAtmospehericPerspective/g, '0');
      }

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  },
  vertexShader: function(rayleigh, turbidty, groundDistanceMultp, solarRadius, lunarRadius, useAdvancedAtmospehericPerspective, atmosphericParameters){
    let originalGLSL = [
    '#ifdef USE_FOG',
    'varying float vFogDepth;',
      '#ifndef FOG_EXP2',
        '#if($useAdvancedAtmospehericPerspective)',
          'varying vec3 vFogWorldPosition;',
          'varying vec3 vSunDirection;',
          'varying vec3 vMoonDirection;',
          'varying vec3 vSunE;          // Sun radiance reaching observer, color-shifted by atmosphere',
          'varying vec3 vMoonE;         // Moon radiance reaching observer, color-shifted by atmosphere',
          'varying vec3 vMoonLightColor;',

          'uniform vec3 fogColor; //Altitude, Azimuth of Sun and Altitude of Mooon',
          'uniform float fogNear; //Azimuth of moon',
          'uniform float fogFar;  //Intensity of moon (negated; sign-bit flag for advanced mode)',
          'const float sunRadius = $solarRadius;',
          'const float moonRadius = $lunarRadius;',
          'const vec3 up = vec3(0.0, 1.0, 0.0);',
          'const float e = 2.7182818284590452;',
          'const float pi = 3.1415926535897932;',
          'const float piOver2 = 1.57079632679;',
          'const float sqrtOf2 = 1.41421356237;',

          '// Same beta values as the sky LUT bake (per-meter, matching world-space distances).',
          'const vec3 betaR = $rayleighBeta;',
          'const vec3 betaM = $mieBeta;',

          '// Vertical optical depth at zenith (in meters; scale heights are pre-multiplied by 1000).',
          'const float rayleighZenithLength = $rayleighScaleHeight;',
          'const float mieZenithLength = $mieScaleHeight;',

          '// Analytic horizon falloff for source intensity (sun/moon dim as they approach',
          '// the horizon and below). Cleaner than passing sunHorizonFade through fog.color',
          '// would require encoding more bits than we have available in the existing fog',
          '// uniform smuggle.',
          'const float cutoffAngle = 1.6110731556870734;  // pi / 1.95 -- slightly past horizon',
          'const float steepness = 1.5;',
          'float sourceIntensity( float zenithAngleCos, float EE ) {',
            'zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );',
            'return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );',
          '}',

          '// Kasten-Young 1989 air-mass approximation. Returns the multiplicative factor',
          '// (relative to vertical column) by which the atmospheric path length increases',
          '// for a given zenith angle. Matches what the Elek LUT integrates analytically.',
          'float airMass( float zenithAngleCos ) {',
            'float zenithAngleDeg = acos(clamp(zenithAngleCos, -1.0, 1.0)) * 180.0 / pi;',
            'return 1.0 / ( zenithAngleCos + 0.15 * pow( max(0.001, 93.885 - zenithAngleDeg), -1.253 ) );',
          '}',

          '// Sun/moon radiance reaching the observer through the vertical atmospheric column,',
          '// wavelength-attenuated. This is what makes the sun redden as it approaches the horizon.',
          'vec3 sourceIntensityWithExtinction( vec3 lightDirection, float EE ){',
            'float cosZ = dot( up, lightDirection );',
            'float E = sourceIntensity( cosZ, EE );',
            'if( E <= 0.0 ) return vec3(0.0);',
            'float am = airMass( cosZ );',
            'vec3 Fex = exp( -( betaR * rayleighZenithLength + betaM * mieZenithLength ) * am );',
            'return E * Fex;',
          '}',

          'vec3 convertRhoThetaToXYZ(vec2 altitudeAzimuth){',
            'vec3 outPosition;',
            'outPosition.x = -sin(altitudeAzimuth.x) * sin(altitudeAzimuth.y);',
            'outPosition.z = -sin(altitudeAzimuth.x) * cos(altitudeAzimuth.y);',
            'outPosition.y = cos(altitudeAzimuth.x);',
            'return normalize(outPosition);',
          '}',

          'float solarEclipseLightingModifier(vec3 sunPosition, vec3 moonPosition){',
            'float distanceBetweenSunAndMoon = distance(sunPosition, moonPosition);',
            'float lightingModifier = 1.0;',
            'if(distanceBetweenSunAndMoon <= (2.0 * sqrtOf2 * max(sunRadius, moonRadius))){',
              'float sunRadiusSquared = sunRadius * sunRadius;',
              'float moonRadiusSquared = moonRadius * moonRadius;',
              'float x = (sunRadiusSquared - moonRadiusSquared + distanceBetweenSunAndMoon * distanceBetweenSunAndMoon)/(2.0 * distanceBetweenSunAndMoon);',
              'float z = x * x;',
              'float y = sqrt(sunRadiusSquared - z);',

              'float ecclipsedArea = 0.0;',
              'if (distanceBetweenSunAndMoon < abs(moonRadius - sunRadius)) {',
                'ecclipsedArea = pi * min(sunRadiusSquared, moonRadiusSquared);',
              '}',
              'else{',
                'ecclipsedArea = sunRadiusSquared * asin(y / sunRadius) + moonRadiusSquared * asin(y / moonRadius) - y * (x + sqrt(z + moonRadiusSquared - sunRadiusSquared));',
              '}',
              'float surfaceAreaOfSun = pi * sunRadiusSquared;',
              'lightingModifier = clamp((surfaceAreaOfSun - ecclipsedArea) / surfaceAreaOfSun, 0.0, 1.0);',
            '}',
            'return lightingModifier;',
          '}',

          'vec3 lunarEclipseLightingModifier(vec3 sunPosition, vec3 moonPosition){',
            'float distanceBetweenMoonAndAntiSun = distance(-sunPosition, moonPosition);',
            'vec3 lightingColor = vec3(1.0, 0.5, 0.1);',
            'if(distanceBetweenMoonAndAntiSun <= (2.0 * sqrtOf2 * max(sunRadius, moonRadius))){',
              'float moonRadiusSquared = moonRadius * moonRadius;',
              'float distanceToEarthsShadowSquared = distanceBetweenMoonAndAntiSun * distanceBetweenMoonAndAntiSun;',

              '//Determine the color of the moonlight used for atmospheric scattering',
              'float colorIntensity = clamp(distanceToEarthsShadowSquared / moonRadiusSquared, 0.0, 1.0);',
              'float lightIntensity = clamp(distanceToEarthsShadowSquared / moonRadiusSquared, 0.0, 0.8);',
              'lightingColor = clamp(lightingColor + (vec3(1.0) - lightingColor) * colorIntensity, vec3(0.0), vec3(1.0));',
              'lightingColor *= lightIntensity + 0.2;',
            '}',
            'return lightingColor;',
          '}',
        '#endif',
      '#endif',
    '#endif',
    ];

    let updatedLines = [];
    let rayBet = JSON.parse(JSON.stringify(atmosphericParameters.rayleighBeta));
    rayBet.red *= 0.001;
    rayBet.green *= 0.001;
    rayBet.blue *= 0.001;
    const rayleighBeta = `vec3(${rayBet.red.toFixed(16)}, ${rayBet.green.toFixed(16)}, ${rayBet.blue.toFixed(16)})`;
    let mieBet = JSON.parse(JSON.stringify(atmosphericParameters.mieBeta));
    mieBet.red *= 0.001;
    mieBet.green *= 0.001;
    mieBet.blue *= 0.001;
    const mieBeta = `vec3(${mieBet.red.toFixed(16)}, ${mieBet.green.toFixed(16)}, ${mieBet.blue.toFixed(16)})`;
    const mieCoefficient = atmosphericParameters.mieBeta.red;
    const mieScaleHeight = atmosphericParameters.mieScaleHeight * 1000.0;
    const rayleighScaleHeight = atmosphericParameters.rayleighScaleHeight * 1000.0;
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i].replace(/\$turbidty/g, turbidty.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$rayleighScaleHeight/g, rayleighScaleHeight.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$rayleighBeta/g, rayleighBeta);
      updatedGLSL = updatedGLSL.replace(/\$mieBeta/g, mieBeta);
      updatedGLSL = updatedGLSL.replace(/\$rayleigh/g, rayleigh.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$mieCoefficient/g, mieCoefficient.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$groundFexDistanceMultiplier/g, groundDistanceMultp.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$solarRadius/g, solarRadius.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$lunarRadius/g, lunarRadius.toFixed(5));
      updatedGLSL = updatedGLSL.replace(/\$mieScaleHeight/g, mieScaleHeight.toFixed(5));

      if(useAdvancedAtmospehericPerspective){
        updatedGLSL = updatedGLSL.replace(/\$useAdvancedAtmospehericPerspective/g, '1');
      }
      else{
        updatedGLSL = updatedGLSL.replace(/\$useAdvancedAtmospehericPerspective/g, '0');
      }

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  }
};

StarrySky.Materials.Fog.fogMaterial = {
  fragmentShader: function(useAdvancedAtmospehericPerspective){
    let originalGLSL = [
    "//Oh... Well isn't this fun. Turns out that old code isn't dead after all...",
    '//All the way back from version 0.3!',
    '#ifdef USE_FOG',
      '#ifdef FOG_EXP2',
        'float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );',
        'gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor);',
      '#else',
        '#if($useAdvancedAtmospehericPerspective)',
          'if(fogFar <= 0.0){',
            'vec3 fogOutData = max(atmosphericFogMethod(), 0.0);',
            'vec3 groundColor = fogsRGBToLinear(vec4(gl_FragColor.rgb, 1.0)).rgb;',
            'float distToGround = length(vFogWorldPosition - cameraPosition) * groundFexDistanceMultiplier;',
            'vec3 Fex_ground = clamp(exp( -betaExt * distToGround ), 0.0, 1.0);',
            'gl_FragColor.rgb = fogLinearTosRGB(vec4(fogSkyToneMap(fogOutData + groundColor * Fex_ground), 1.0)).rgb;',
          '}',
          'else if(fogNear < 0.0){',
            '//$$OCEAN_SHADER_SHADER_FRAGMENT_RESERVATION$$',
          '}',
          'else{',
            'float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );',
            'gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );',
          '}',
        '#else',
          'float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );',
          'gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );',
        '#endif',
      '#endif',
    '#endif',
    ];

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i];
      if(useAdvancedAtmospehericPerspective){
        updatedGLSL = updatedGLSL.replace(/\$useAdvancedAtmospehericPerspective/g, '1');
      }
      else{
        updatedGLSL = updatedGLSL.replace(/\$useAdvancedAtmospehericPerspective/g, '0');
      }

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  },
  vertexShader: function(useAdvancedAtmospehericPerspective){
    let originalGLSL = [
    '#ifdef USE_FOG',
      'vFogDepth = - mvPosition.z;',
      '#ifndef FOG_EXP2',
        '#if($useAdvancedAtmospehericPerspective)',
          '//Use the sign bit on fog near to decide whether to keep the original behavior',
          '//or use the advanced fog lighting method - that way we destroy nothing...',
          '//Although if advanced fog is disabled, none of this should happen at all.',
          'if(fogFar <= 0.0){',
          '	vFogWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;',

            '//',
            '//Sun values',
            '//',
            'vec2 sunAltitudeAzimuth = fogColor.xy;',
            'vec3 sunPosition = convertRhoThetaToXYZ(sunAltitudeAzimuth);',
            'vec2 moonAltitudeAzimuth = vec2(fogColor.z, fogNear); //Swap the sign bit on fogNear',
            'vec3 moonPosition = convertRhoThetaToXYZ(moonAltitudeAzimuth);',
            'vSunDirection = normalize(sunPosition);',
            'vSunE = sourceIntensityWithExtinction( vSunDirection, 1300.0 ); //Sun EE constant; Kasten-Young air mass x beta extinction reddens at low altitudes',
            'vSunE *= solarEclipseLightingModifier(sunPosition, moonPosition);',

            '//',
            '//Moon',
            '//',
            "float moonEE = -fogFar; //the uniform's true value",
            'vMoonDirection = normalize(moonPosition);',
            'vMoonE = sourceIntensityWithExtinction( vMoonDirection, moonEE );',
            'vMoonLightColor = lunarEclipseLightingModifier(sunPosition, moonPosition);',
          '}',
          'else if(fogNear < 0.0){',
            '//$$OCEAN_SHADER_SHADER_VERTEX_RESERVATION$$',
          '}',
          'else{',
            'vFogDepth = - mvPosition.z;',
          '}',
        '#else',
          'vFogDepth = - mvPosition.z;',
        '#endif',
      '#endif',
    '#endif',
    ];

    let updatedLines = [];
    for(let i = 0, numLines = originalGLSL.length; i < numLines; ++i){
      let updatedGLSL = originalGLSL[i];
      if(useAdvancedAtmospehericPerspective){
        updatedGLSL = updatedGLSL.replace(/\$useAdvancedAtmospehericPerspective/g, '1');
      }
      else{
        updatedGLSL = updatedGLSL.replace(/\$useAdvancedAtmospehericPerspective/g, '0');
      }

      updatedLines.push(updatedGLSL);
    }

    return updatedLines.join('\n');
  }
};

//The sky's lighting of the world beneath it (see starry-world-lighting-pars.glsl).
//WorldLightingRenderer installs it as THREE.ShaderChunk.starry_world_lighting_pars,
//so any shader can #include it once the sky is up.
StarrySky.Materials.WorldLighting.worldLightingPars = {
  partialFragmentShader: [
    "//The sky's lighting of the world beneath it, for any shader that draws that world:",
    "//a-faraway-land's terrain and objects, a-water's ocean, and three's own lit",
    '//materials (WorldLightingRenderer patches those). One copy, so the shadows on the',
    '//land, on the sea and on everything standing on them always belong to the clouds',
    '//in the sky, and always agree with each other.',
    '//',
    "//Everything here is in three's world frame, in meters. The sky works in its own",
    '//frame (x south, y up, z west, observer at the origin); starryWorldToSky carries a',
    '//world position into it. The uniforms are shared BY REFERENCE from',
    '//StarrySky.worldLighting.uniforms -- splice them in, never clone them, or they',
    '//freeze on the frame they were copied.',
    '//',
    '//Guarded, so a shader that pulls this in twice (say through lights_pars_begin and',
    '//directly) still compiles.',
    '#ifndef STARRY_WORLD_LIGHTING_PARS',
    '#define STARRY_WORLD_LIGHTING_PARS',

    'precision highp sampler2DArray;',

    'uniform sampler2DArray starryCloudShadowMap;  //Two cascades, see cloud-ground-shadow-map.glsl',
    'uniform vec4 starryCloudShadowCascades[2];    //xy the observer in the cloud field, meters; z extent meters; w texel meters',
    'uniform vec2 starryCloudShadowCentre;         //Centre of both windows, sky frame meters from the observer',
    'uniform float starryCloudShadowPlaneHeight;   //Meters above the observer',
    "uniform vec2 starryCloudShadowFade;           //Meters above the observer: the clouds' real base, and the top of the decks",
    'uniform float starryCloudShadowOn;            //0 when there are no clouds to cast anything',
    'uniform float starryCloudObserverRadius;      //Meters from the planet centre to the observer',
    'uniform vec3 starrySkyCameraPosition;         //World position of the observer the sky was drawn for',
    'uniform vec3 starrySunDirection;              //Unit, sky frame',
    'uniform vec3 starryMoonDirection;             //Unit, sky frame',
    "uniform vec3 starryLightDirectionWorld;       //Unit, world frame, towards the sky's directional light",
    "uniform float starryDominantLightIsMoon;      //1 while the sky's directional light is the moon",
    'uniform sampler2D starryCloudSkyMap;          //The clouds from the observer, see cloud-march.glsl',
    'uniform float starryCloudSkyOn;               //0 when there is no cloud map',
    "uniform float starryCloudSkyLightTinted;      //1 while the hemisphere lights carry the clouds' tint",

    "//The light's own blur on a shadow: the half angle of the sun's disk. The moon's is",
    '//within a few percent of it.',
    'const float STARRY_LIGHT_ANGULAR_RADIUS = 0.00465;',
    '//How much the ambient sky light drops in the shade of an overcast deck, against the',
    '//direct beam. Cloud bases are lit from above and scatter much of it back down, so',
    '//shade from the sky is always softer than shade from the sun.',
    'const float STARRY_CLOUD_SKY_OCCLUSION = 0.5;',
    '//Bounds on the sky light under one patch of cloud against the mean of the whole',
    '//deck, for sky light that already carries the clouds on average (a captured dome).',
    'const vec2 STARRY_CLOUD_SKY_CONTRAST_RANGE = vec2(0.5, 1.5);',
    "//The sky term is the beam's own transmittance averaged over the deck, which stands in",
    '//for the cloud overhead only while the light is high. Low down it is a slant path',
    '//through every cloud for tens of kilometres, and where it is read slides away along',
    '//the light at kilometres a second under a fast clock: at <sky-speed> 800, sun 6',
    "//degrees up, the sky light on the whole terrain went from 1.09 to 0.69 of the deck's",
    '//mean in one second, then 1.27, then back (measured 2026-11-09). So the term fades to',
    "//the deck's mean between these cosines of the light's zenith angle, 26 and 9 degrees",
    "//up: a cloud's depth over its spacing, where a ray stops crossing one cloud and starts",
    '//crossing several.',
    'const vec2 STARRY_CLOUD_SKY_LIGHT_HEIGHTS = vec2(0.15, 0.45);',
    "//And under the moon it only comes in as twilight ends. Until then the sky's light is",
    "//still the sun's afterglow, which the moon's shadows have no say over, and the sky",
    '//term jumped the frame the directional light changed hands. Sun heights, 10 and 3',
    '//degrees down.',
    'const vec2 STARRY_CLOUD_MOON_SKY_LIGHT_SUN_HEIGHTS = vec2(-0.17, -0.05);',
    '//The lowest a light is taken to stand, as the cosine of its zenith angle. Must match',
    '//CLOUD_GROUND_SHADOW_MIN_COS_LIGHT in cloud-ground-shadow-map.glsl, which marches the',
    '//ray this looks up.',
    'const float STARRY_CLOUD_SHADOW_MIN_COS_LIGHT = 0.02;',
    '//Where the fine cascade hands over to the wide one, as a fraction of its half width.',
    'const float STARRY_CASCADE_BLEND_START = 0.8;',
    '//Must match CLOUD_MAP_K in cloud-march.glsl.',
    'const float STARRY_CLOUD_MAP_K = 1.0723687100246826;',

    'vec3 starryWorldToSky(vec3 worldPosition){',
      'vec3 d = worldPosition - starrySkyCameraPosition;',
      'return vec3(-d.z, d.y, -d.x);',
    '}',

    '//Height above the observer, written so the planet radius cancels exactly (see',
    '//cloudHeight in cloud-density.glsl).',
    'float starryCloudHeight(vec3 q){',
      'float s = 2.0 * starryCloudObserverRadius * q.y + dot(q, q);',
      'return s / (sqrt(starryCloudObserverRadius * starryCloudObserverRadius + s) + starryCloudObserverRadius);',
    '}',

    'vec3 starryCloudLocalUp(vec3 q){',
      'return normalize(vec3(q.x, q.y + starryCloudObserverRadius, q.z));',
    '}',

    '//One cascade, along one light: x the beam (direct plus what the clouds scatter',
    "//forward along it, blurred by the light's own penumbra), y the same averaged over",
    '//the deck overhead, for the sky light.',
    'vec2 starryCloudShadowCascade(int cascade, vec2 xz, float reach, float drop, bool isMoon){',
      '//Toroidal in the cloud field (see cloud-ground-shadow-map.glsl); the texture',
      '//repeats, so the mips filter straight across the wrap.',
      'vec4 c = starryCloudShadowCascades[cascade];',
      'vec3 uvw = vec3(fract((xz + c.xy) / c.z), float(cascade));',
      'float lodDirect = log2(max(2.0 * reach * STARRY_LIGHT_ANGULAR_RADIUS / c.w, 1.0));',
      'float lodDiffuse = log2(max(2.0 * drop / c.w, 1.0));',
      'vec4 sharp = textureLod(starryCloudShadowMap, uvw, lodDirect);',
      'vec4 diffuse = textureLod(starryCloudShadowMap, uvw, lodDiffuse);',
      'vec4 wide = textureLod(starryCloudShadowMap, uvw, lodDiffuse + 3.0);',
      'return isMoon ? vec2(sharp.b + diffuse.a, wide.b + wide.a) : vec2(sharp.r + diffuse.g, wide.r + wide.g);',
    '}',

    '//Cloud transmittance at a world position along one light (sky frame, unit): x the',
    '//beam, y the sky light, z the sky light averaged over the whole wide cascade. 1',
    '//where nothing shades it.',
    'vec3 starryCloudShadowAlong(vec3 worldPosition, vec3 light, bool isMoon){',
      'if(starryCloudShadowOn < 0.5){',
        'return vec3(1.0);',
      '}',
      'vec3 q = starryWorldToSky(worldPosition);',
      'float h = starryCloudHeight(q);',
      'float drop = max(starryCloudShadowPlaneHeight - h, 0.0);',
      'float lightHeight = dot(light, starryCloudLocalUp(q));',
      'float cosLight = max(lightHeight, STARRY_CLOUD_SHADOW_MIN_COS_LIGHT);',
      '//Along the light to the plane: up to it from below, and back DOWN to it from above,',
      '//so the ray from that point of the plane to the light passes through this one. The',
      '//plane is the lowest base any cloud CAN have (stratus); the real bases mostly sit far',
      '//above it, and everything between -- a hill, the air under a cumulus -- is still in',
      "//that cloud's shadow.",
      'float reach = (starryCloudShadowPlaneHeight - h) / cosLight;',
      'vec2 xz = q.xz + light.xz * reach;',
      'reach = abs(reach);',

      '//The wide cascade everywhere, faded to its own mean past its edge...',
      'vec4 wideCascade = starryCloudShadowCascades[1];',
      'vec2 wideEdge = abs(xz - starryCloudShadowCentre) / (0.5 * wideCascade.z);',
      'vec2 result = starryCloudShadowCascade(1, xz, reach, drop, isMoon);',
      'vec4 farMean = textureLod(starryCloudShadowMap, vec3(0.5, 0.5, 1.0), 16.0);',
      'float meanLight = isMoon ? farMean.b + farMean.a : farMean.r + farMean.g;',
      'result = mix(result, vec2(meanLight), smoothstep(0.6, 1.0, max(wideEdge.x, wideEdge.y)));',

      '//...and the fine one wherever it reaches, blended across the seam.',
      'vec4 fineCascade = starryCloudShadowCascades[0];',
      'vec2 fineEdge = abs(xz - starryCloudShadowCentre) / (0.5 * fineCascade.z);',
      'float fine = 1.0 - smoothstep(STARRY_CASCADE_BLEND_START, 1.0, max(fineEdge.x, fineEdge.y));',
      'if(fine > 0.0){',
        'result = mix(result, starryCloudShadowCascade(0, xz, reach, drop, isMoon), fine);',
      '}',

      '//The sky term, only as far as this light can speak for the sky overhead.',
      'float skyLightWeight = smoothstep(STARRY_CLOUD_SKY_LIGHT_HEIGHTS.x, STARRY_CLOUD_SKY_LIGHT_HEIGHTS.y, lightHeight);',
      'if(isMoon){',
        'skyLightWeight *= 1.0 - smoothstep(STARRY_CLOUD_MOON_SKY_LIGHT_SUN_HEIGHTS.x, STARRY_CLOUD_MOON_SKY_LIGHT_SUN_HEIGHTS.y, starrySunDirection.y);',
      '}',
      'result.y = mix(meanLight, result.y, skyLightWeight);',

      '//Inside the decks the plane says less and less about this point, and above them',
      '//nothing: it is fully lit by the top.',
      'float aboveBase = smoothstep(starryCloudShadowFade.x, starryCloudShadowFade.y, h);',
      'return mix(clamp(vec3(result, meanLight), 0.0, 1.0), vec3(1.0), aboveBase);',
    '}',

    '//Both lights at once: x sun beam, y moon beam, z sun sky light, w moon sky light.',
    'vec4 starryCloudShadow(vec3 worldPosition){',
      'vec3 sun = starryCloudShadowAlong(worldPosition, starrySunDirection, false);',
      'vec3 moon = starryCloudShadowAlong(worldPosition, starryMoonDirection, true);',
      'return vec4(sun.x, moon.x, sun.y, moon.y);',
    '}',

    "//The sky's one directional light, which is the sun by day and the moon by night:",
    "//x the beam, y the sky light, z the deck's mean sky light. Call this once and hand",
    '//it to the helpers below, where a shader wants more than one of them.',
    'vec3 starryCloudDominantShadow(vec3 worldPosition){',
      'bool isMoon = starryDominantLightIsMoon > 0.5;',
      'return starryCloudShadowAlong(worldPosition, isMoon ? starryMoonDirection : starrySunDirection, isMoon);',
    '}',

    'float starryCloudLightVisibility(vec3 worldPosition){',
      'return starryCloudDominantShadow(worldPosition).x;',
    '}',

    "//For three's hemisphere and ambient lights. The sky fills them from its clear sky",
    "//tables and then tints them with the clouds' mean (LightingManager), so they need",
    '//only this spot against the deck as a whole. Untinted, they take the dimming whole:',
    '//the sky dims under a deck, but never as deeply as the beam does.',
    'float starryCloudSkyContrastFrom(vec3 dominantShadow);',
    'float starryCloudSkyVisibilityFrom(vec3 dominantShadow){',
      'if(starryCloudSkyLightTinted > 0.5){',
        'return starryCloudSkyContrastFrom(dominantShadow);',
      '}',
      'return mix(1.0, dominantShadow.y, STARRY_CLOUD_SKY_OCCLUSION);',
    '}',

    'float starryCloudSkyVisibility(vec3 worldPosition){',
      'return starryCloudSkyVisibilityFrom(starryCloudDominantShadow(worldPosition));',
    '}',

    '//For sky light that already carries the clouds on average, like an environment map',
    '//captured from the dome: only this spot against the deck as a whole, darker under',
    '//a cloud and brighter in a gap, so an even overcast is not counted twice.',
    'float starryCloudSkyContrastFrom(vec3 dominantShadow){',
      'float ratio = dominantShadow.y / max(dominantShadow.z, 0.02);',
      'return clamp(mix(1.0, ratio, STARRY_CLOUD_SKY_OCCLUSION), STARRY_CLOUD_SKY_CONTRAST_RANGE.x, STARRY_CLOUD_SKY_CONTRAST_RANGE.y);',
    '}',

    '//The clouds along a world direction as the observer sees them, premultiplied: rgb',
    "//their light, a their opacity, in the sky's own radiance units (the units of its",
    '//atmosphere tables). A direction below the horizon reads the horizon, which is what',
    '//a reflection off a wave tilted toward the viewer would see. No clouds, vec4(0).',
    'vec4 starryCloudSkyAt(vec3 worldDirection){',
      'if(starryCloudSkyOn < 0.5){',
        'return vec4(0.0);',
      '}',
      'vec3 d = vec3(-worldDirection.z, max(worldDirection.y, 0.0), -worldDirection.x);',
      'float len = length(d);',
      'if(len < 1e-6){',
        'return vec4(0.0);',
      '}',
      'd /= len;',
      'vec2 uv = 0.5 + 0.5 * d.xz / ((1.0 + d.y) * STARRY_CLOUD_MAP_K);',
      'return textureLod(starryCloudSkyMap, uv, 0.0);',
    '}',

    '//The same, averaged over a cone of directions angularRadius (radians) across: the',
    '//clouds in a glossy reflection, where the facets under one pixel each mirror a',
    '//different patch of sky. The map has no mips, so a small disk of taps; the',
    '//stereographic map is conformal, so a cone of directions is a circle on it, its',
    '//radius scaled by how the projection stretches toward the horizon.',
    'const int STARRY_CLOUD_BLUR_TAPS = 8;',
    'vec4 starryCloudSkyAtBlurred(vec3 worldDirection, float angularRadius){',
      'if(starryCloudSkyOn < 0.5){',
        'return vec4(0.0);',
      '}',
      'vec3 d = vec3(-worldDirection.z, max(worldDirection.y, 0.0), -worldDirection.x);',
      'float len = length(d);',
      'if(len < 1e-6){',
        'return vec4(0.0);',
      '}',
      'd /= len;',
      'vec2 p = d.xz / (1.0 + d.y);',
      'vec2 uv = 0.5 + 0.5 * p / STARRY_CLOUD_MAP_K;',
      'float uvRadius = angularRadius * 0.25 * (1.0 + dot(p, p)) / STARRY_CLOUD_MAP_K;',
      'float texel = 1.0 / float(textureSize(starryCloudSkyMap, 0).x);',
      'if(uvRadius < texel){',
        'return textureLod(starryCloudSkyMap, uv, 0.0);',
      '}',
      '//A Vogel disk: even coverage for any tap count.',
      'vec4 sum = vec4(0.0);',
      'for(int i = 0; i < STARRY_CLOUD_BLUR_TAPS; ++i){',
        'float r = sqrt((float(i) + 0.5) / float(STARRY_CLOUD_BLUR_TAPS));',
        'float phi = float(i) * 2.39996323;',
        'sum += textureLod(starryCloudSkyMap, uv + uvRadius * r * vec2(cos(phi), sin(phi)), 0.0);',
      '}',
      'return sum / float(STARRY_CLOUD_BLUR_TAPS);',
    '}',

    '//A clear sky radiance along a world direction, with the clouds composited over it',
    "//exactly as the dome does it. clearSky must be in the sky's own units, as from the",
    '//atmosphere tables -- not a tonemapped or sRGB sky. The blurred one takes the clouds',
    '//over a cone angularRadius across (starryCloudSkyAtBlurred).',
    'vec3 starryCloudySkyRadiance(vec3 worldDirection, vec3 clearSky){',
      'vec4 cloud = starryCloudSkyAt(worldDirection);',
      'return clearSky * (1.0 - cloud.a) + cloud.rgb;',
    '}',

    'vec3 starryCloudySkyRadianceBlurred(vec3 worldDirection, vec3 clearSky, float angularRadius){',
      'vec4 cloud = starryCloudSkyAtBlurred(worldDirection, angularRadius);',
      'return clearSky * (1.0 - cloud.a) + cloud.rgb;',
    '}',

    "//For a shader that only has view space light directions, like three's own lighting",
    "//loop: 1 for any light that is not the sky's.",
    'float starryCloudVisibilityForViewLight(vec3 lightDirectionView, vec3 worldPosition){',
      'vec3 skyLightView = normalize((viewMatrix * vec4(starryLightDirectionWorld, 0.0)).xyz);',
      'if(dot(lightDirectionView, skyLightView) < 0.9999){',
        'return 1.0;',
      '}',
      'return starryCloudLightVisibility(worldPosition);',
    '}',

    '#endif',
  ].join('\n')
};

//A collection of utilities for creating our custom HTML tags
StarrySky.HTMLTagUtils = {};

StarrySky.HTMLTagUtils.clampAndWarn = function(inValue, minValue, maxValue, tagName){
  const result = Math.min(Math.max(inValue, minValue), maxValue);
  if(inValue > maxValue){
    console.warn(`The tag, ${tagName}, with a value of ${inValue} is outside of it's range and was clamped. It has a max value of ${maxValue} and a minimum value of ${minValue}.`);
  }
  else if(inValue < minValue){
    console.warn(`The tag, ${tagName}, with a value of ${inValue} is outside of it's range and was clamped. It has a minmum value of ${minValue} and a minimum value of ${minValue}.`);
  }
  return result;
};

//Parse a sky tag once the document can be read, whether the script and the tag
//arrived before DOMContentLoaded or long after it.
StarrySky.HTMLTagUtils.parseWhenReady = function(tag, parse){
  const run = function(){
    //A tag moved in the DOM connects again, but is only read once
    if(!tag.skyDataLoaded && tag.isConnected){
      parse();
    }
  };
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', run, {once: true});
  }
  else{
    //Still wait a tick, so children appended right after the tag are there
    setTimeout(run, 0);
  }
};

//Child classes
window.customElements.define('sky-moon-diffuse-map', class extends HTMLElement{});
window.customElements.define('sky-moon-normal-map', class extends HTMLElement{});
window.customElements.define('sky-moon-roughness-map', class extends HTMLElement{});
window.customElements.define('sky-moon-aperture-size-map', class extends HTMLElement{});
window.customElements.define('sky-moon-aperture-orientation-map', class extends HTMLElement{});
window.customElements.define('sky-star-cubemap-maps', class extends HTMLElement{});
window.customElements.define('sky-dim-star-maps', class extends HTMLElement{});
window.customElements.define('sky-med-star-maps', class extends HTMLElement{});
window.customElements.define('sky-bright-star-maps', class extends HTMLElement{});
window.customElements.define('sky-star-color-map', class extends HTMLElement{});
window.customElements.define('sky-blue-noise-maps', class extends HTMLElement{});
window.customElements.define('sky-solar-eclipse-map', class extends HTMLElement{});
window.customElements.define('sky-eclipse-shadow-lut', class extends HTMLElement{});
window.customElements.define('sky-aurora-maps', class extends HTMLElement{});
window.customElements.define('sky-milky-way-emission-map', class extends HTMLElement{});
window.customElements.define('sky-milky-way-absorption-map', class extends HTMLElement{});
window.customElements.define('sky-halo-atlas', class extends HTMLElement{});

StarrySky.DefaultData.fileNames = {
  moonDiffuseMap: 'lunar-diffuse-map.webp',
  moonNormalMap: 'lunar-normal-map.webp',
  moonRoughnessMap: 'lunar-roughness-map.webp',
  moonApertureSizeMap: 'lunar-aperture-size-map.webp',
  moonApertureOrientationMap: 'lunar-aperture-orientation-map.webp',
  starHashCubemap: [
    'star-dictionary-cubemap-px.png',
    'star-dictionary-cubemap-nx.png',
    'star-dictionary-cubemap-py.png',
    'star-dictionary-cubemap-ny.png',
    'star-dictionary-cubemap-pz.png',
    'star-dictionary-cubemap-nz.png',
  ],
  dimStarDataMaps: [
    'dim-star-data-r-channel.png',
    'dim-star-data-g-channel.png',
    'dim-star-data-b-channel.png',
    'dim-star-data-a-channel.png'
  ],
  medStarDataMaps: [
    'med-star-data-r-channel.png',
    'med-star-data-g-channel.png',
    'med-star-data-b-channel.png',
    'med-star-data-a-channel.png'
  ],
  brightStarDataMaps:[
    'bright-star-data-r-channel.png', //We choose to use PNG for the bright star data as webp is actually twice as big
    'bright-star-data-g-channel.png',
    'bright-star-data-b-channel.png',
    'bright-star-data-a-channel.png'
  ],
  starColorMap: 'star-color-map.png',
  blueNoiseMaps:[
    'blue-noise-0.bmp',
    'blue-noise-1.bmp',
    'blue-noise-2.bmp',
    'blue-noise-3.bmp',
    'blue-noise-4.bmp'
  ],
  solarEclipseMap: 'solar-eclipse-map.webp',
  eclipseShadowLUT: 'eclipse-shadow-lut.webp',
  auroraMaps: [
    'aurora-map.webp'
  ],
  milkyWayEmissionMap: 'milky-way-emission-map.webp',
  milkyWayAbsorptionMap: 'milky-way-absorption-map.webp',
  haloAtlas: 'halo-atlas.webp'
};

StarrySky.DefaultData.assetPaths = {
  moonDiffuseMap: './assets/moon/' + StarrySky.DefaultData.fileNames.moonDiffuseMap,
  moonNormalMap: './assets/moon/' + StarrySky.DefaultData.fileNames.moonNormalMap,
  moonRoughnessMap: './assets/moon/' + StarrySky.DefaultData.fileNames.moonRoughnessMap,
  moonApertureSizeMap: './assets/moon/' + StarrySky.DefaultData.fileNames.moonApertureSizeMap,
  moonApertureOrientationMap: './assets/moon/' + StarrySky.DefaultData.fileNames.moonApertureOrientationMap,
  solarEclipseMap: './assets/solar_eclipse/' + StarrySky.DefaultData.fileNames.solarEclipseMap,
  eclipseShadowLUT: './assets/lunar_eclipse/' + StarrySky.DefaultData.fileNames.eclipseShadowLUT,
  starHashCubemap: StarrySky.DefaultData.fileNames.starHashCubemap.map(x => './assets/star_data/' + x),
  dimStarDataMaps: StarrySky.DefaultData.fileNames.dimStarDataMaps.map(x => './assets/star_data/' + x),
  medStarDataMaps: StarrySky.DefaultData.fileNames.medStarDataMaps.map(x => './assets/star_data/' + x),
  brightStarDataMaps: StarrySky.DefaultData.fileNames.brightStarDataMaps.map(x => './assets/star_data/' + x),
  starColorMap: './assets/star_data/' + StarrySky.DefaultData.fileNames.starColorMap,
  blueNoiseMaps: StarrySky.DefaultData.fileNames.blueNoiseMaps.map(x => './assets/blue_noise/' + x),
  auroraMaps: StarrySky.DefaultData.fileNames.auroraMaps.map(x => './assets/aurora_maps/' + x),
  milkyWayEmissionMap: './assets/milky_way/' + StarrySky.DefaultData.fileNames.milkyWayEmissionMap,
  milkyWayAbsorptionMap: './assets/milky_way/' + StarrySky.DefaultData.fileNames.milkyWayAbsorptionMap,
  haloAtlas: './assets/halos/' + StarrySky.DefaultData.fileNames.haloAtlas,
};

//Clone the above, in the event that any paths are found to differ, we will
//replace them.
StarrySky.assetPaths = JSON.parse(JSON.stringify(StarrySky.DefaultData.assetPaths));

//Parent class
class SkyAssetsDir extends HTMLElement {
  constructor(){
    super();

    //Check if there are any child elements. Otherwise set them to the default.
    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.assetPaths;
    this.isRoot = false;
  }

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    const self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      //Check this this has a parent sky-assets-dir
      self.isRoot = self.parentElement.nodeName.toLowerCase() !== 'sky-assets-dir';
      let path = 'dir' in self.attributes ? self.attributes.dir.value : '/';
      let parentTag = self.parentElement;

      //If this isn't root, we should recursively travel up the tree until we have constructed
      //our path.
      let i = 0;
      while(parentTag.nodeName.toLowerCase() === 'sky-assets-dir'){
        let parentDir;
        if('dir' in parentTag.attributes){
          parentDir = parentTag.attributes.dir.value;
        }
        else{
          parentDir = '';
        }
        if(parentDir.length > 0){
          //We add the trailing / back in if we are going another level deeper
          parentDir = parentDir.endsWith('/') ? parentDir : parentDir + '/';

          //Remove the trailing and ending /s for appropriate path construction
          path = path.startsWith('/') ? path.slice(1) : path;
          path = path.endsWith('/') ? path.slice(0, -1) : path;
          path = parentDir + path;
        }
        else{
          path = parentDir + path;
        }
        parentTag = parentTag.parentElement;
        i++;
        if(i > 100){
          console.error("Why do you need a hundred of these?! You should be able to use like... 2. Maybe 3? I'm breaking to avoid freezing your machine.");
          return; //Oh, no, you don't just get to break, we're shutting down the entire function
        }
      }

      //Mapping from child tag name to the asset path key it overrides.
      const childTagToAssetKey = {
        'sky-moon-diffuse-map': 'moonDiffuseMap',
        'sky-moon-normal-map': 'moonNormalMap',
        'sky-moon-roughness-map': 'moonRoughnessMap',
        'sky-moon-aperture-size-map': 'moonApertureSizeMap',
        'sky-moon-aperture-orientation-map': 'moonApertureOrientationMap',
        'sky-star-cubemap-maps': 'starHashCubemap',
        'sky-dim-star-maps': 'dimStarDataMaps',
        'sky-med-star-maps': 'medStarDataMaps',
        'sky-bright-star-maps': 'brightStarDataMaps',
        'sky-star-color-map': 'starColorMap',
        'sky-blue-noise-maps': 'blueNoiseMaps',
        'sky-solar-eclipse-map': 'solarEclipseMap',
        'sky-eclipse-shadow-lut': 'eclipseShadowLUT',
        'sky-aurora-maps': 'auroraMaps',
        'sky-milky-way-emission-map': 'milkyWayEmissionMap',
        'sky-milky-way-absorption-map': 'milkyWayAbsorptionMap',
        'sky-halo-atlas': 'haloAtlas'
      };

      if(self.hasAttribute('texture-path') && self.getAttribute('texture-path').toLowerCase() !== 'false'){
        const singleTextureKeys = ['moonDiffuseMap', 'moonNormalMap', 'moonRoughnessMap',
        'moonApertureSizeMap', 'moonApertureOrientationMap', 'starColorMap', 'solarEclipseMap',
        'eclipseShadowLUT', 'milkyWayEmissionMap', 'milkyWayAbsorptionMap', 'haloAtlas'];
        const multiTextureKeys = ['starHashCubemap', 'dimStarDataMaps', 'medStarDataMaps', 'brightStarDataMaps',
        'blueNoiseMaps', 'auroraMaps'];

        //Process single texture keys
        for(let i = 0; i < singleTextureKeys.length; ++i){
          const textureKey = singleTextureKeys[i];
          StarrySky.assetPaths[textureKey] = `${path}/${StarrySky.DefaultData.fileNames[textureKey]}`;
        }

        //Process multi texture keys
        for(let i = 0; i < multiTextureKeys.length; ++i){
          const multiTextureKey = multiTextureKeys[i];
          const fileNameArray = StarrySky.DefaultData.fileNames[multiTextureKey];
          const assetPathArray = StarrySky.assetPaths[multiTextureKey];
          for(let j = 0; j < fileNameArray.length; ++j){
            assetPathArray[j] = `${path}/${fileNameArray[j]}`;
          }
        }
      }
      else if(self.hasAttribute('moon-path') && self.getAttribute('moon-path').toLowerCase() !== 'false'){
        const moonTextureKeys = ['moonDiffuseMap', 'moonNormalMap', 'moonRoughnessMap',
        'moonApertureSizeMap', 'moonApertureOrientationMap'];
        for(let i = 0; i < moonTextureKeys.length; ++i){
          const moonTextureKey = moonTextureKeys[i];
          StarrySky.assetPaths[moonTextureKey] = `${path}/${StarrySky.DefaultData.fileNames[moonTextureKey]}`;
        }
      }
      else if(self.hasAttribute('star-path') && self.getAttribute('star-path').toLowerCase() !== 'false'){
        const starTextureKeys = ['starHashCubemap', 'dimStarDataMaps', 'medStarDataMaps', 'brightStarDataMaps'];
        for(let i = 0; i < starTextureKeys.length; ++i){
          const starMapFileNames =  StarrySky.DefaultData.fileNames[starTextureKeys[i]];
          const starTextureKey = starTextureKeys[i];
          const starAssetPathArray = StarrySky.assetPaths[starTextureKey];
          for(let j = 0; j < starMapFileNames.length; ++j){
            starAssetPathArray[j] = `${path}/${starMapFileNames[j]}`;
          }
        }

        StarrySky.assetPaths['starColorMap'] = `${path}/${StarrySky.DefaultData.fileNames['starColorMap']}`;
      }
      else if(self.hasAttribute('blue-noise-path') && self.getAttribute('blue-noise-path').toLowerCase() !== 'false'){
        const blueNoiseAssetPath = StarrySky.assetPaths['blueNoiseMaps'];
        const blueNoiseFileNameStrings = StarrySky.DefaultData.fileNames['blueNoiseMaps'];
        for(let i = 0; i < 5; ++i){
          blueNoiseAssetPath[i] = `${path}/${blueNoiseFileNameStrings[i]}`;
        }
      }
      else if(self.hasAttribute('solar-eclipse-path') && self.getAttribute('solar-eclipse-path').toLowerCase() !== 'false'){
        StarrySky.assetPaths['solarEclipseMap'] = `${path}/${StarrySky.DefaultData.fileNames['solarEclipseMap']}`;
      }
      else if(self.hasAttribute('lunar-eclipse-path') && self.getAttribute('lunar-eclipse-path').toLowerCase() !== 'false'){
        StarrySky.assetPaths['eclipseShadowLUT'] = `${path}/${StarrySky.DefaultData.fileNames['eclipseShadowLUT']}`;
      }
      else if(self.hasAttribute('aurora-map-path') && self.getAttribute('aurora-map-path').toLowerCase() !== 'false'){
        const auroraMapPaths = StarrySky.assetPaths['auroraMaps'];
        for(let i = 0; i < 1; ++i){
          auroraMapPaths[i] = `${path}/${StarrySky.DefaultData.fileNames['auroraMaps'][i]}`;
        }
      }
      else if(self.hasAttribute('milky-way-path') && self.getAttribute('milky-way-path').toLowerCase() !== 'false'){
        StarrySky.assetPaths['milkyWayEmissionMap'] = `${path}/${StarrySky.DefaultData.fileNames['milkyWayEmissionMap']}`;
        StarrySky.assetPaths['milkyWayAbsorptionMap'] = `${path}/${StarrySky.DefaultData.fileNames['milkyWayAbsorptionMap']}`;
      }
      else if(self.hasAttribute('halo-path') && self.getAttribute('halo-path').toLowerCase() !== 'false'){
        StarrySky.assetPaths['haloAtlas'] = `${path}/${StarrySky.DefaultData.fileNames['haloAtlas']}`;
      }
      else{
        //No category attribute - look for individual asset child tags and apply
        //this directory to each one. This is the form documented in the README,
        //e.g. <sky-assets-dir dir="lunar_eclipse"><sky-eclipse-shadow-lut/></sky-assets-dir>.
        for(const child of self.children){
          const assetKey = childTagToAssetKey[child.nodeName.toLowerCase()];
          if(!assetKey) continue;
          const fileNames = StarrySky.DefaultData.fileNames[assetKey];
          if(Array.isArray(fileNames)){
            const assetPathArray = StarrySky.assetPaths[assetKey];
            for(let i = 0; i < fileNames.length; ++i){
              assetPathArray[i] = `${path}/${fileNames[i]}`;
            }
          }
          else{
            StarrySky.assetPaths[assetKey] = `${path}/${fileNames}`;
          }
        }
      }

      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });

    this.loaded = true;
  };
}
window.customElements.define('sky-assets-dir', SkyAssetsDir);

//Child tags
window.customElements.define('sky-ground-color', class extends HTMLElement{});
window.customElements.define('sky-ground-color-red', class extends HTMLElement{});
window.customElements.define('sky-ground-color-green', class extends HTMLElement{});
window.customElements.define('sky-ground-color-blue', class extends HTMLElement{});
window.customElements.define('sky-sun-intensity', class extends HTMLElement{});
window.customElements.define('sky-moon-intensity', class extends HTMLElement{});
window.customElements.define('sky-ambient-intensity', class extends HTMLElement{});
window.customElements.define('sky-minimum-ambient-lighting', class extends HTMLElement{});
window.customElements.define('sky-maximum-ambient-lighting', class extends HTMLElement{});
window.customElements.define('sky-atmospheric-perspective-density', class extends HTMLElement{});
window.customElements.define('sky-atmospheric-perspective-type', class extends HTMLElement{});
window.customElements.define('sky-atmospheric-perspective-distance-multiplier', class extends HTMLElement{});
window.customElements.define('sky-shadow-camera-size', class extends HTMLElement{});
window.customElements.define('sky-shadow-camera-resolution', class extends HTMLElement{});
window.customElements.define('sky-moon-bloom', class extends HTMLElement{});
window.customElements.define('sky-sun-bloom', class extends HTMLElement{});
window.customElements.define('sky-bloom-enabled', class extends HTMLElement{});
window.customElements.define('sky-bloom-exposure', class extends HTMLElement{});
window.customElements.define('sky-bloom-threshold', class extends HTMLElement{});
window.customElements.define('sky-bloom-strength', class extends HTMLElement{});

StarrySky.DefaultData.lighting = {
  groundColor: {
    red: 66,
    green: 44,
    blue: 2
  },
  sunBloom: {
    bloomEnabled: true,
    exposure: 1.0,
    threshold: 4.0,
    strength: 0.05,
    radius: 0.0
  },
  moonBloom: {
    bloomEnabled: true,
    exposure: 1.0,
    threshold: 1.5,
    strength: 0.9,
    radius: 1.4
  },
  sunIntensity: 1.0,
  moonIntensity: 1.0,
  ambientIntensity: 1.0,
  minimumAmbientLighting: 0.01,
  maximumAmbientLighting: Infinity,
  atmosphericPerspectiveDensity: 0.007,
  atmosphericPerspectiveDistanceMultiplier: 2.0,
  atmosphericPerspectiveType: 'normal',
  shadowCameraSize: 32.0,
  shadowCameraResolution: 2048
};

//Parent tag
class SkyLighting extends HTMLElement {
  constructor(){
    super();

    //Check if there are any child elements. Otherwise set them to the default.
    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.lighting;
  }

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    const self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      const dataRef = self.data;

      //Get child tags and acquire their values.
      const groundColorTags = self.getElementsByTagName('sky-ground-color');
      const sunIntensityTags = self.getElementsByTagName('sky-sun-intensity');
      const moonIntensityTags = self.getElementsByTagName('sky-moon-intensity');
      const ambientIntensityTags = self.getElementsByTagName('sky-ambient-intensity');
      const minimumAmbientLightingTags = self.getElementsByTagName('sky-minimum-ambient-lighting');
      const maximumAmbientLightingTags = self.getElementsByTagName('sky-maximum-ambient-lighting');
      const atmosphericPerspectiveTypeTags = self.getElementsByTagName('sky-atmospheric-perspective-type');
      const atmosphericPerspectiveDensityTags = self.getElementsByTagName('sky-atmospheric-perspective-density');
      const atmosphericPerspectiveDistanceMultiplierTags = self.getElementsByTagName('sky-atmospheric-perspective-distance-multiplier');
      const shadowCameraSizeTags = self.getElementsByTagName('sky-shadow-camera-size');
      const shadowCameraResolutionTags = self.getElementsByTagName('sky-shadow-camera-resolution');
      const sunBloomtags = self.getElementsByTagName('sky-sun-bloom');
      const moonBloomtags = self.getElementsByTagName('sky-moon-bloom');

      [groundColorTags, sunIntensityTags, moonIntensityTags, ambientIntensityTags,
      minimumAmbientLightingTags, maximumAmbientLightingTags, atmosphericPerspectiveTypeTags,
      atmosphericPerspectiveDensityTags, atmosphericPerspectiveDistanceMultiplierTags,
      shadowCameraSizeTags, shadowCameraResolutionTags, sunBloomtags, moonBloomtags].forEach(function(tags){
        if(tags.length > 1){
          console.error(`The <sky-lighting-parameters> tag can only contain 1 tag of type <${tags[0].tagName}>. ${tags.length} found.`);
        }
      });

      //And make sure they only have one of their respective child elements
      //then set their values if they exist...
      [sunBloomtags, moonBloomtags].forEach(function(tags){
        const tag = tags.length > 0 ? tags[0] : false;
        if(tag){
          const bloomEnabledTags = tag.getElementsByTagName('sky-bloom-enabled');
          const exposureTags = tag.getElementsByTagName('sky-bloom-exposure');
          const thresholdTags = tag.getElementsByTagName('sky-bloom-threshold');
          const strengthTags = tag.getElementsByTagName('sky-bloom-strength');
          const radiusTags = tag.getElementsByTagName('sky-bloom-radius');
          let bloomEnabled = true;
          if(bloomEnabledTags.length > 0 && bloomEnabledTags[0].innerHTML.trim().toLowerCase() !== 'true'){
            bloomEnabled = false;
          }
          if(bloomEnabled){
            [bloomEnabledTags, exposureTags, thresholdTags, strengthTags, radiusTags].forEach(function(childTags){
              if(childTags.length > 1){
                console.error(`The <${tag.tagName}> tag must contain 1 and only 1 tag of type <${childTags[0].tagName}>. ${childTags.length} found.`);
              }
            });
          }
          else{
            [exposureTags, thresholdTags, strengthTags, radiusTags].forEach(function(childTags){
              if(childTags.length !== 0){
                console.warn(`The <${tag.tagName}> cannot contain any tags of type <${childTags[0].tagName}>. It won't break, it just won't do anything.`);
              }
            });
          }
        }
      });

      //With special subcases for our ground color tags
      [groundColorTags].forEach(function(tags){
        if(tags.length === 1){
          //Check that it only contains one of each of the following child tags
          const redTags = tags[0].getElementsByTagName('sky-ground-color-red');
          const greenTags = tags[0].getElementsByTagName('sky-ground-color-green');
          const blueTags = tags[0].getElementsByTagName('sky-ground-color-blue');
          [redTags, greenTags, blueTags].forEach(function(colorTags){
            if(tags.length !== 1){
              console.error(`The <${tags[0].tagName}> tag must contain 1 and only 1 tag of type <${colorTags[0].tagName}>. ${colorTags.length} found.`);
            }
          });
        }
      });

      //Parse the values in our tags
      dataRef.atmosphericPerspectiveType = 'none';
      const hasAtmosphericPerspecitiveDensityTags = atmosphericPerspectiveDensityTags.length > 0;
      const hasAtmosphericPerspecitiveDistanceMultiplierTags = atmosphericPerspectiveDistanceMultiplierTags.length > 0;
      let hasAtmosphericPerspectiveTypeNamed = false;
      if(atmosphericPerspectiveDensityTags.length > 0 &&
      atmosphericPerspectiveDistanceMultiplierTags.length > 0){
        console.warn("Having both the <sky-atmospheric-perspective-density> and " +
        "<sky-atmospheric-perspective-distance-multiplier> tags are unnecessary. " +
        "Please choose one based on the atmospheric perspective model of your choice. " +
        "<sky-atmospheric-perspective-density> for normal and <sky-atmospheric-perspective-distance-multiplier> " +
        "for advanced, respectively.");
      }
      if(atmosphericPerspectiveTypeTags.length > 0){
        const atmType = atmosphericPerspectiveTypeTags[0].innerHTML.trim();
        const lcAtmType = atmType.trim().toLowerCase();
        if(['none', 'normal', 'advanced'].includes(lcAtmType)){
          hasAtmosphericPerspectiveTypeNamed = true;
          dataRef.atmosphericPerspectiveType = lcAtmType;
        }
        else{
          console.error(`The value ${atmType} is not a valid value of the <sky-atmospheric-perspective-type> tag. Please use the values none, normal or advanced.`);
        }
      }
      if(hasAtmosphericPerspectiveTypeNamed){
        if(dataRef.atmosphericPerspectiveType == 'normal'){
          dataRef.atmosphericPerspectiveDensity = atmosphericPerspectiveDensityTags.length > 0 ? parseFloat(atmosphericPerspectiveDensityTags[0].innerHTML.trim()) : dataRef.atmosphericPerspectiveDensity;
        }
        else if(dataRef.atmosphericPerspectiveType == 'advanced'){
          dataRef.atmosphericPerspectiveDistanceMultiplier = atmosphericPerspectiveDistanceMultiplierTags.length > 0 ? parseFloat(atmosphericPerspectiveDistanceMultiplierTags[0].innerHTML.trim()) : dataRef.atmosphericPerspectiveDistanceMultiplier;
        }
      }
      else{
        if(hasAtmosphericPerspecitiveDensityTags){
          console.warn('Atmospheric perspective type not explicitly named in a <sky-atmospheric-perspective> tag '+
          'defaulting to normal because of the presense of an <sky-atmospheric-perspective-density> tag.');
          dataRef.atmosphericPerspectiveType = 'normal';
          dataRef.atmosphericPerspectiveDensity = atmosphericPerspectiveDensityTags.length > 0 ? parseFloat(atmosphericPerspectiveDensityTags[0].innerHTML.trim()) : dataRef.atmosphericPerspectiveDensity;
        }
        else if(hasAtmosphericPerspecitiveDistanceMultiplierTags){
          dataRef.atmosphericPerspectiveType = 'advanced';
          dataRef.atmosphericPerspectiveDistanceMultiplier = atmosphericPerspectiveDistanceMultiplierTags.length > 0 ? parseFloat(atmosphericPerspectiveDistanceMultiplierTags[0].innerHTML.trim()) : dataRef.atmosphericPerspectiveDistanceMultiplier;
          console.warn('Atmospheric perspective type not explicitly named in a <sky-atmospheric-perspective> tag '+
          'defaulting to advanced because of the presense of an <sky-atmospheric-perspective-distance-multiplier> tag.');
        }
      }

      dataRef.sunIntensity = sunIntensityTags.length > 0 ? parseFloat(sunIntensityTags[0].innerHTML.trim()) : dataRef.sunIntensity;
      dataRef.moonIntensity = moonIntensityTags.length > 0 ? parseFloat(moonIntensityTags[0].innerHTML.trim()) : dataRef.moonIntensity;
      dataRef.ambientIntensity = ambientIntensityTags.length > 0 ? parseFloat(ambientIntensityTags[0].innerHTML.trim()) : dataRef.ambientIntensity;
      const minimumAmbientLighting = minimumAmbientLightingTags.length > 0 ? parseFloat(minimumAmbientLightingTags[0].innerHTML.trim()) : dataRef.minimumAmbientLighting;
      const maximumAmbientLighting = maximumAmbientLightingTags.length > 0 ? parseFloat(maximumAmbientLightingTags[0].innerHTML.trim()) : dataRef.maximumAmbientLighting;
      if(minimumAmbientLighting <= maximumAmbientLighting){
        dataRef.minimumAmbientLighting = minimumAmbientLighting;
        dataRef.maximumAmbientLighting = maximumAmbientLighting;
      }
      else{
        console.error("Cannot set the minimum ambient lighting greater than the maximum ambient lighting. Setting to defaults.");
      }
      dataRef.shadowCameraSize = shadowCameraSizeTags.length > 0 ? parseFloat(shadowCameraSizeTags[0].innerHTML.trim()) : dataRef.shadowCameraSize;
      dataRef.shadowCameraResolution = shadowCameraResolutionTags.length > 0 ? parseFloat(shadowCameraResolutionTags[0].innerHTML.trim()) : dataRef.shadowCameraResolution;

      //Clamp the values in our tags
      const clampAndWarn = StarrySky.HTMLTagUtils.clampAndWarn;
      dataRef.sunIntensity = clampAndWarn(dataRef.sunIntensity, 0.0, Infinity, '<sky-sun-intensity>');
      dataRef.moonIntensity = clampAndWarn(dataRef.moonIntensity, 0.0, Infinity, '<sky-moon-intensity>');
      dataRef.ambientIntensity = clampAndWarn(dataRef.ambientIntensity, 0.0, Infinity, '<sky-ambient-intensity>');
      dataRef.minimumAmbientLighting = clampAndWarn(dataRef.minimumAmbientLighting, 0.0, Infinity, '<sky-minimum-ambient-lighting>');
      dataRef.maximumAmbientLighting = clampAndWarn(dataRef.maximumAmbientLighting, 0.0, Infinity, '<sky-maximum-ambient-lighting>');
      dataRef.atmosphericPerspectiveDensity = clampAndWarn(dataRef.atmosphericPerspectiveDensity, 0.0, Infinity, '<sky-atmospheric-perspective-density>');
      dataRef.atmosphericPerspectiveDistanceMultiplier = clampAndWarn(dataRef.atmosphericPerspectiveDistanceMultiplier, 0.0, Infinity, '<sky-atmospheric-perspective-distance-multiplier>');
      dataRef.shadowCameraSize = clampAndWarn(dataRef.shadowCameraSize, 0.0, Infinity, '<sky-shadow-camera-size>');
      dataRef.shadowCameraResolution = clampAndWarn(dataRef.shadowCameraResolution, 32, 15360, '<sky-shadow-camera-resolution>');

      //Parse our sky sun bloom data
      if(sunBloomtags.length === 1){
        const tagGroup = sunBloomtags[0];
        const bloomDataRef = dataRef.sunBloom;
        const bloomEnabledTags = tagGroup.getElementsByTagName('sky-bloom-enabled');
        let bloomEnabled = true;
        if(bloomEnabledTags.length > 0 && bloomEnabledTags[0].innerHTML.trim().toLowerCase() !== 'true'){
          bloomEnabled = false;
        }
        if(bloomEnabled){
          if(tagGroup.getElementsByTagName('sky-bloom-exposure').length > 0){
            bloomDataRef.exposure = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-bloom-exposure')[0].innerHTML.trim()), 0.0, 2.0, 'sky-bloom-exposure');
          }
          if(tagGroup.getElementsByTagName('sky-bloom-threshold').length > 0){
            bloomDataRef.threshold = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-bloom-threshold')[0].innerHTML.trim()), 0.0, 10.0, 'sky-bloom-threshold');
          }
          if(tagGroup.getElementsByTagName('sky-bloom-strength').length > 0){
            bloomDataRef.strength = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-bloom-strength')[0].innerHTML.trim()), 0.0, 3.0, 'sky-bloom-strength');
          }
          if(tagGroup.getElementsByTagName('sky-bloom-radius').length > 0){
            bloomDataRef.radius = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-bloom-radius')[0].innerHTML.trim()), 0.0, 1.0, 'sky-bloom-radius');
          }
          bloomDataRef.bloomEnabled = true;
        }
        else{
          bloomDataRef.bloomEnabled = false;
        }
      }

      //Parse our sky moon bloom data
      if(moonBloomtags.length === 1){
        const tagGroup = moonBloomtags[0];
        const bloomDataRef = dataRef.moonBloom;
        const bloomEnabledTags = tagGroup.getElementsByTagName('sky-bloom-enabled');
        let bloomEnabled = true;
        if(bloomEnabledTags.length > 0 && bloomEnabledTags[0].innerHTML.trim().toLowerCase() !== 'true'){
          bloomEnabled = false;
        }
        if(bloomEnabled){
          if(tagGroup.getElementsByTagName('sky-bloom-exposure').length > 0){
            bloomDataRef.exposure = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-bloom-exposure')[0].innerHTML.trim()), 0.0, 2.0, 'sky-bloom-exposure');
          }
          if(tagGroup.getElementsByTagName('sky-bloom-threshold').length > 0){
            bloomDataRef.threshold = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-bloom-threshold')[0].innerHTML.trim()), 0.0, 10.0, 'sky-bloom-threshold');
          }
          if(tagGroup.getElementsByTagName('sky-bloom-strength').length > 0){
            bloomDataRef.strength = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-bloom-strength')[0].innerHTML.trim()), 0.0, 3.0, 'sky-bloom-strength');
          }
          if(tagGroup.getElementsByTagName('sky-bloom-radius').length > 0){
            bloomDataRef.radius = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-bloom-radius')[0].innerHTML.trim()), 0.0, 1.0, 'sky-bloom-radius');
          }
          bloomDataRef.bloomEnabled = true;
        }
        else{
          bloomDataRef.bloomEnabled = false;
        }
      }

      //Parse our ground color
      if(groundColorTags.length === 1){
        const firstGroundColorTagGroup = groundColorTags[0];
        if(firstGroundColorTagGroup.getElementsByTagName('sky-ground-color-red').length > 0){
          dataRef.groundColor.red = clampAndWarn(parseInt(firstGroundColorTagGroup.getElementsByTagName('sky-ground-color-red')[0].innerHTML.trim()), 0, 255, 'sky-ground-color-red');
        }
        if(firstGroundColorTagGroup.getElementsByTagName('sky-ground-color-green').length > 0){
          dataRef.groundColor.green = clampAndWarn(parseInt(firstGroundColorTagGroup.getElementsByTagName('sky-ground-color-green')[0].innerHTML.trim()), 0, 255, 'sky-ground-color-green');
        }
        if(firstGroundColorTagGroup.getElementsByTagName('sky-ground-color-blue').length > 0){
          dataRef.groundColor.blue = clampAndWarn(parseInt(firstGroundColorTagGroup.getElementsByTagName('sky-ground-color-blue')[0].innerHTML.trim()), 0, 255, 'sky-ground-color-blue');
        }
      }

      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });
  };
}
window.customElements.define('sky-lighting', SkyLighting);

//Child tags
window.customElements.define('sky-parameters-color-red', class extends HTMLElement{});
window.customElements.define('sky-parameters-color-green', class extends HTMLElement{});
window.customElements.define('sky-parameters-color-blue', class extends HTMLElement{});
window.customElements.define('sky-mie-beta', class extends HTMLElement{});
window.customElements.define('sky-rayleigh-beta', class extends HTMLElement{});
window.customElements.define('sky-ozone-beta', class extends HTMLElement{});
window.customElements.define('sky-number-of-atmospheric-lut-ray-steps', class extends HTMLElement{});
window.customElements.define('sky-number-of-atmospheric-lut-gathering-steps', class extends HTMLElement{});
window.customElements.define('sky-number-of-scattering-orders', class extends HTMLElement{});
window.customElements.define('sky-camera-height', class extends HTMLElement{});
window.customElements.define('sky-atmosphere-height', class extends HTMLElement{});
window.customElements.define('sky-radius-of-earth', class extends HTMLElement{});
window.customElements.define('sky-rayleigh-scale-height', class extends HTMLElement{});
window.customElements.define('sky-mie-scale-height', class extends HTMLElement{});
window.customElements.define('sky-ozone-percent-of-rayleigh', class extends HTMLElement{});
window.customElements.define('sky-mie-directional-g', class extends HTMLElement{});
window.customElements.define('sky-sun-angular-diameter', class extends HTMLElement{});
window.customElements.define('sky-moon-angular-diameter', class extends HTMLElement{});

//These are defined in sky lighting and serve about the same purpose
// window.customElements.define('sun-intensity', class extends HTMLElement{});
// window.customElements.define('moon-intensity', class extends HTMLElement{});

StarrySky.DefaultData.skyAtmosphericParameters = {
  solarIntensity: 1367.0,
  lunarMaxIntensity: 29,
  mieBeta: {
    red: 4.44E-3,
    green: 4.44E-3,
    blue: 4.44E-3
  },
  rayleighBeta: {
    red: 5.8e-3,
    green: 1.35e-2,
    blue: 3.31e-2
  },
  ozoneBeta: {
    red: 413.470734338,
    green: 413.470734338,
    blue: 2.1112886E-13
  },
  mieScaleHeight: 1.25,
  rayleighScaleHeight: 8.4,
  atmosphereHeight: 80.0,
  cameraHeight: 0.0,
  radiusOfEarth: 6366.7,
  ozonePercentOfRayleigh: 6e-7,
  mieDirectionalG: 0.8,
  numberOfRaySteps: 60,
  numberOfGatheringSteps: 32,
  numberOfScatteringOrders: 4,
  sunAngularDiameter: 3.38,
  moonAngularDiameter: 3.15,
};

//Parent tag
class SkyAtmosphericParameters extends HTMLElement {
  constructor(){
    super();

    //Check if there are any child elements. Otherwise set them to the default.
    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.skyAtmosphericParameters;
  }

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    const self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      //Data Ref
      const dataRef = self.data;

      //Get child tags and acquire their values.
      const mieDirectionalGTags = self.getElementsByTagName('sky-mie-directional-g');
      const sunAngularDiameterTags = self.getElementsByTagName('sky-sun-angular-diameter');
      const moonAngularDiameterTags = self.getElementsByTagName('sky-moon-angular-diameter');
      const skyMieBetaTags = self.getElementsByTagName('sky-mie-beta');
      const skyRayleighBetaTags = self.getElementsByTagName('sky-rayleigh-beta');
      const mieScaleHeightTags = self.getElementsByTagName('sky-mie-scale-height');
      const rayleighScaleHeightTags = self.getElementsByTagName('sky-rayleigh-scale-height');
      const skyOzoneBetaTags = self.getElementsByTagName('sky-ozone-beta');
      const numberOfRayStepTags = self.getElementsByTagName('sky-number-of-atmospheric-lut-ray-steps');
      const numberOfLUTGatheringStepsTags = self.getElementsByTagName('sky-number-of-atmospheric-lut-gathering-steps');
      const numberOfScatteringOrderTags = self.getElementsByTagName('sky-number-of-scattering-orders');
      const cameraHeightTags = self.getElementsByTagName('sky-camera-height');
      const ozonePercentOfRayleighTags = self.getElementsByTagName('sky-ozone-percent-of-rayleigh');
      const radiusOfEarthTags = self.getElementsByTagName('sky-radius-of-earth');
      const atmosphereHeightTags = self.getElementsByTagName('sky-atmosphere-height');
      const sunIntensityTags = self.getElementsByTagName('sky-sun-intensity');
      const moonIntensityTags = self.getElementsByTagName('sky-moon-intensity');

      [mieDirectionalGTags, sunAngularDiameterTags, moonAngularDiameterTags,
      mieScaleHeightTags, rayleighScaleHeightTags, numberOfRayStepTags, numberOfScatteringOrderTags,
      numberOfLUTGatheringStepsTags, cameraHeightTags, ozonePercentOfRayleighTags,
      radiusOfEarthTags, atmosphereHeightTags, sunIntensityTags, moonIntensityTags].forEach(function(tags){
        if(tags.length > 1){
          console.error(`The <sky-parameters> tag can only contain 1 tag of type <${tags[0].tagName}>. ${tags.length} found.`);
        }
      });

      //With special subcases for our color tags
      [skyMieBetaTags, skyRayleighBetaTags, skyOzoneBetaTags].forEach(function(tags){
        if(tags.length === 1){
          //Check that it only contains one of each of the following child tags
          const redTags = tags[0].getElementsByTagName('sky-parameters-color-red');
          const greenTags = tags[0].getElementsByTagName('sky-parameters-color-green');
          const blueTags = tags[0].getElementsByTagName('sky-parameters-color-blue');
          [redTags, greenTags, blueTags].forEach(function(colorTags){
            if(colorTags.length > 1){
              console.error(`The <${tags[0].tagName}> tag can only contain 1 tag of type <${colorTags[0].tagName}>. ${colorTags.length} found.`);
            }
          });
        }
      });

      //Set the params to appropriate values or default
      dataRef.mieDirectionalG = mieDirectionalGTags.length > 0 ? parseFloat(mieDirectionalGTags[0].innerHTML) : dataRef.mieDirectionalG;
      dataRef.sunAngularDiameter = sunAngularDiameterTags.length > 0 ? parseFloat(sunAngularDiameterTags[0].innerHTML) : dataRef.sunAngularDiameter;
      dataRef.moonAngularDiameter = moonAngularDiameterTags.length > 0 ? parseFloat(moonAngularDiameterTags[0].innerHTML) : dataRef.moonAngularDiameter;
      dataRef.numberOfRaySteps = numberOfRayStepTags.length > 0 ? parseInt(numberOfRayStepTags[0].innerHTML) : dataRef.numberOfRaySteps;
      dataRef.numberOfGatheringSteps = numberOfLUTGatheringStepsTags.length > 0 ? parseInt(numberOfLUTGatheringStepsTags[0].innerHTML) : dataRef.numberOfGatheringSteps;
      dataRef.numberOfScatteringOrders = numberOfScatteringOrderTags.length > 0 ? parseInt(numberOfScatteringOrderTags[0].innerHTML) : dataRef.numberOfScatteringOrders;
      dataRef.mieScaleHeight = mieScaleHeightTags.length > 0 ? parseFloat(parseFloat(mieScaleHeightTags[0].innerHTML)) : dataRef.mieScaleHeight;
      dataRef.rayleighScaleHeight = rayleighScaleHeightTags.length > 0 ? parseFloat(parseFloat(rayleighScaleHeightTags[0].innerHTML)) : dataRef.rayleighScaleHeight;
      dataRef.cameraHeight = cameraHeightTags.length > 0 ? parseFloat(cameraHeightTags[0].innerHTML) : dataRef.cameraHeight;
      dataRef.ozonePercentOfRayleigh = ozonePercentOfRayleighTags.length > 0 ? parseFloat(ozonePercentOfRayleighTags[0].innerHTML) : dataRef.ozonePercentOfRayleigh;
      dataRef.radiusOfEarth = radiusOfEarthTags.length > 0 ? parseFloat(radiusOfEarthTags[0].innerHTML) : dataRef.radiusOfEarth;
      dataRef.atmosphereHeight = atmosphereHeightTags.length > 0 ? parseFloat(atmosphereHeightTags[0].innerHTML) : dataRef.atmosphereHeight;
      dataRef.solarIntensity = sunIntensityTags.length > 0 ? parseFloat(sunIntensityTags[0].innerHTML) : dataRef.solarIntensity;
      dataRef.lunarMaxIntensity = moonIntensityTags.length > 0 ? parseFloat(moonIntensityTags[0].innerHTML) : dataRef.lunarMaxIntensity;

      //Clamp and warn our values
      const clampAndWarn = StarrySky.HTMLTagUtils.clampAndWarn;
      dataRef.mieDirectionalG = clampAndWarn(dataRef.mieDirectionalG, -1.0, 1.0, '<sky-mie-directional-g>');
      dataRef.sunAngularDiameter = clampAndWarn(dataRef.sunAngularDiameter, 0.0, 90.0, '<sky-sun-angular-diameter>');
      dataRef.moonAngularDiameter = clampAndWarn(dataRef.moonAngularDiameter, 0.0, 90.0, '<sky-moon-angular-diameter>');
      dataRef.numberOfRaySteps = clampAndWarn(dataRef.numberOfRaySteps, 4, 128, '<sky-number-of-atmospheric-lut-ray-steps>');
      dataRef.numberOfGatheringSteps = clampAndWarn(dataRef.numberOfGatheringSteps, 4, 128, '<sky-number-of-atmospheric-lut-gathering-steps>');
      dataRef.numberOfScatteringOrders = clampAndWarn(dataRef.numberOfScatteringOrders, 1, 64, '<sky-number-of-scattering-orders>');
      dataRef.mieScaleHeight = clampAndWarn(dataRef.mieScaleHeight, 0.0, Infinity, '<sky-mie-scale-height>');
      dataRef.rayleighScaleHeight = clampAndWarn(dataRef.rayleighScaleHeight, 0.0, Infinity, '<sky-rayleigh-scale-height>');
      dataRef.cameraHeight = clampAndWarn(dataRef.cameraHeight, 0.0, Infinity, '<sky-camera-height>');
      dataRef.ozonePercentOfRayleigh = clampAndWarn(dataRef.ozonePercentOfRayleigh, 0.0, 1.0, '<sky-ozone-percent-of-rayleigh>');
      dataRef.radiusOfEarth = clampAndWarn(dataRef.radiusOfEarth, 0.1, Infinity, '<sky-radius-of-earth>');
      dataRef.atmosphereHeight = clampAndWarn(dataRef.atmosphereHeight, 0.1, Infinity, '<sky-atmosphere-height>');
      dataRef.solarIntensity = clampAndWarn(dataRef.solarIntensity, 0.0, Infinity, '<sky-sun-intensity>');
      dataRef.lunarMaxIntensity = clampAndWarn(dataRef.lunarMaxIntensity, 0.0, Infinity, '<sky-moon-intensity>');

      //Parse our mie beta color
      if(skyMieBetaTags.length === 1){
        const tagGroup = skyMieBetaTags[0];
        const colorRef = dataRef.mieBeta;
        if(tagGroup.getElementsByTagName('sky-parameters-color-red').length > 0){
          colorRef.red = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-parameters-color-red')[0].innerHTML), 0.0, Infinity, 'sky-parameters-color-red');
        }
        if(tagGroup.getElementsByTagName('sky-parameters-color-green').length > 0){
          colorRef.green = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-parameters-color-green')[0].innerHTML), 0.0, Infinity, 'sky-parameters-color-green');
        }
        if(tagGroup.getElementsByTagName('sky-parameters-color-blue').length > 0){
          colorRef.blue = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-parameters-color-blue')[0].innerHTML), 0.0, Infinity, 'sky-parameters-color-blue');
        }
      }

      //Parse our rayleigh beta color
      if(skyRayleighBetaTags.length === 1){
        const tagGroup = skyRayleighBetaTags[0];
        const colorRef = dataRef.rayleighBeta;
        if(tagGroup.getElementsByTagName('sky-parameters-color-red').length > 0){
          colorRef.red = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-parameters-color-red')[0].innerHTML), 0.0, Infinity, 'sky-parameters-color-red');
        }
        if(tagGroup.getElementsByTagName('sky-parameters-color-green').length > 0){
          colorRef.green = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-parameters-color-green')[0].innerHTML), 0.0, Infinity, 'sky-parameters-color-green');
        }
        if(tagGroup.getElementsByTagName('sky-parameters-color-blue').length > 0){
          colorRef.blue = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-parameters-color-blue')[0].innerHTML), 0.0, Infinity, 'sky-parameters-color-blue');
        }
      }

      //Parse our rayleigh beta color
      if(skyOzoneBetaTags.length === 1){
        const tagGroup = skyOzoneBetaTags[0];
        const colorRef = dataRef.ozoneBeta;
        if(tagGroup.getElementsByTagName('sky-parameters-color-red').length > 0){
          colorRef.red = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-parameters-color-red')[0].innerHTML), 0.0, Infinity, 'sky-parameters-color-red');
        }
        if(tagGroup.getElementsByTagName('sky-parameters-color-green').length > 0){
          colorRef.green = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-parameters-color-green')[0].innerHTML), 0.0, Infinity, 'sky-parameters-color-green');
        }
        if(tagGroup.getElementsByTagName('sky-parameters-color-blue').length > 0){
          colorRef.blue = clampAndWarn(parseFloat(tagGroup.getElementsByTagName('sky-parameters-color-blue')[0].innerHTML), 0.0, Infinity, 'sky-parameters-color-blue');
        }
      }

      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });
  };
}
window.customElements.define('sky-atmospheric-parameters', SkyAtmosphericParameters);

//child tags
window.customElements.define('sky-latitude', class extends HTMLElement{});
window.customElements.define('sky-longitude', class extends HTMLElement{});

StarrySky.DefaultData.location = {
  latitude: 38,
  longitude: -122
};

//Parent method
class SkyLocation extends HTMLElement {
  constructor(){
    super();

    //Get the child values and make sure both are present or default to San Francisco
    //And throw a console warning
    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.location;
  }

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    const self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      //Data ref
      const dataRef = self.data;

      //Get child tags and acquire their values.
      const latitudeTags = self.getElementsByTagName('sky-latitude');
      const longitudeTags = self.getElementsByTagName('sky-longitude');

      [latitudeTags, longitudeTags].forEach(function(tags){
        if(tags.length > 1){
          console.error(`The <sky-location> tag can only contain 1 tag of type <${tags[0].tagName}>. ${tags.length} found.`);
        }
      });

      //Logical XOR ( a || b ) && !( a && b )
      const conditionA = latitudeTags.length === 1;
      const conditionB = longitudeTags.length === 1;
      if((conditionA || conditionB) && !(conditionA && conditionB)){
        if(conditionA){
          console.error('The <sky-location> tag must contain both a <sky-latitude> and <sky-longitude> tag. Only a <sky-latitude> tag was found.');
        }
        else{
          console.error('The <sky-location> tag must contain both a <sky-latitude> and <sky-longitude> tag. Only a <sky-longitude> tag was found.');
        }
      }

      //Set the params to appropriate values or default
      dataRef.latitude = latitudeTags.length > 0 ? parseFloat(latitudeTags[0].innerHTML) : dataRef.latitude;
      dataRef.longitude = longitudeTags.length > 0 ? parseFloat(longitudeTags[0].innerHTML) : dataRef.longitude;

      //By some horrible situation. The maximum and minimum offset for UTC timze is 26 hours apart.
      const clampAndWarn = StarrySky.HTMLTagUtils.clampAndWarn;
      dataRef.latitude = dataRef.latitude != null ? clampAndWarn(dataRef.latitude, -90.0, 90.0, '<sky-latitude>') : null;
      dataRef.longitude = dataRef.longitude != null ? clampAndWarn(dataRef.longitude, -180.0, 180.0, '<sky-longitude>') : null;
      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });
  };
}
window.customElements.define('sky-location', SkyLocation);

//Child tags
window.customElements.define('sky-date', class extends HTMLElement{});
window.customElements.define('sky-speed', class extends HTMLElement{});
window.customElements.define('sky-utc-offset', class extends HTMLElement{});

let hideStarrySkyTemplate = document.createElement('template');
hideStarrySkyTemplate.innerHTML = `<style display="none;">{ ... }</style>`;

StarrySky.DefaultData.time;
(function setupAStarrySkyDefaultTimeData(){
  //Using https://stackoverflow.com/questions/10632346/how-to-format-a-date-in-mm-dd-yyyy-hhmmss-format-in-javascript
  const now = new Date();
  StarrySky.DefaultData.time = {
    date: [now.getMonth()+1,
               now.getDate(),
               now.getFullYear()].join('/')+' '+
              [now.getHours(),
               now.getMinutes(),
               now.getSeconds()].join(':'),
    utcOffset: null, //Derived from the longitude in AssetManager
    speed: 1.0
  };
})();

//Parent tag
class SkyTime extends HTMLElement {
  constructor(){
    super();

    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.time;
  };

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    let self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      //Get child tags and acquire their values.
      let skyDateTags = self.getElementsByTagName('sky-date');
      let speedTags = self.getElementsByTagName('sky-speed');
      let utcOffsetTags = self.getElementsByTagName('sky-utc-offset');

      [skyDateTags, utcOffsetTags, speedTags].forEach(function(tags){
        if(tags.length > 1){
          console.error(`The <sky-time> tag can only contain 1 tag of type <${tags[0].tagName}>. ${tags.length} found.`);
        }
      });

      //Set the params to appropriate values or default
      self.data.date = skyDateTags.length > 0 ? skyDateTags[0].innerHTML : self.data.date;
      self.data.utcOffset = utcOffsetTags.length > 0 ? -parseFloat(utcOffsetTags[0].innerHTML) : self.data.utcOffset;
      self.data.speed = speedTags.length > 0 ? parseFloat(speedTags[0].innerHTML) : self.data.speed;

      //By some horrible situation. The maximum and minimum offset for UTC timze is 26 hours apart.
      const clampAndWarn = StarrySky.HTMLTagUtils.clampAndWarn;
      self.data.utcOffset = self.data.utcOffset != null ? clampAndWarn(self.data.utcOffset, -14.0, 12.0, '<sky-utc-offset>') : null;
      self.data.speed = self.data.speed != null ? clampAndWarn(self.data.speed, 0.0, 10000.0, '<sky-speed>') : null;
      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });
  };
}
window.customElements.define('sky-time', SkyTime);

//Child tags
window.customElements.define('sky-nitrogen-color', class extends HTMLElement{});
window.customElements.define('sky-nitrogen-cutoff', class extends HTMLElement{});
window.customElements.define('sky-nitrogen-intensity', class extends HTMLElement{});
window.customElements.define('sky-molecular-oxygen-color', class extends HTMLElement{});
window.customElements.define('sky-molecular-oxygen-cutoff', class extends HTMLElement{});
window.customElements.define('sky-molecular-oxygen-intensity', class extends HTMLElement{});
window.customElements.define('sky-atomic-oxygen-color', class extends HTMLElement{});
window.customElements.define('sky-atomic-oxygen-cutoff', class extends HTMLElement{});
window.customElements.define('sky-atomic-oxygen-intensity', class extends HTMLElement{});
window.customElements.define('sky-aurora-raymarch-steps', class extends HTMLElement{});
window.customElements.define('sky-aurora-activity', class extends HTMLElement{});
window.customElements.define('sky-aurora-cutoff-distance', class extends HTMLElement{});
window.customElements.define('sky-aurora-color-red', class extends HTMLElement{});
window.customElements.define('sky-aurora-color-green', class extends HTMLElement{});
window.customElements.define('sky-aurora-color-blue', class extends HTMLElement{});

StarrySky.DefaultData.skyAurora = {
  nitrogenColor: {
    red: 189,
    green: 98,
    blue: 255
  },
  molecularOxygenColor: {
    red: 81,
    green: 255,
    blue: 143
  },
  atomicOxygenColor: {
    red: 255,
    green: 0,
    blue: 37
  },
  nitrogenCutOff: 0.12,
  nitrogenIntensity: 4.0,
  molecularOxygenCutOff: 0.02,
  molecularOxygenIntensity: 2.0,
  atomicOxygenCutOff: 0.12,
  atomicOxygenIntensity: 0.3,
  //Set when a page gives its own emitter colour; otherwise AuroraRenderer uses the
  //colour of the real emission lines.
  nitrogenColorSet: false,
  molecularOxygenColorSet: false,
  atomicOxygenColorSet: false,
  //Geomagnetic activity, the planetary Kp index: 0 quiet to 9 an extreme storm, and
  //any value between. It brightens, speeds up, spreads and reddens the display
  //overhead. AuroraRenderer reads it every frame, so it
  //can be changed while the sky runs.
  activity: 5.0,
  //Substorms: every few minutes an arc brightens, breaks up into racing rays and
  //fades into pulsating patches (AuroraRenderer). No tag; set this to false from
  //script to hold the display steady.
  substorms: true,
  raymarchSteps: 32,
  cutoffDistance: 1500,
  auroraEnabled: false
};

class SkyAurora extends HTMLElement {
  constructor(){
    super();

    //Check if there are any child elements. Otherwise set them to the default.
    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.skyAurora;
  }

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    const self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      //Data Ref
      const dataRef = self.data;

      //The mere presence of this tag enables aurora
      dataRef.auroraEnabled = true;
      const nitrogenColorTags = self.getElementsByTagName('sky-nitrogen-color');
      const nitrogenCutoffTags = self.getElementsByTagName('sky-nitrogen-cutoff');
      const nitrogenIntensityTags = self.getElementsByTagName('sky-nitrogen-intensity');
      const molecularOxygenColorTags = self.getElementsByTagName('sky-molecular-oxygen-color');
      const molecularOxygenCutoffTags = self.getElementsByTagName('sky-molecular-oxygen-cutoff');
      const molecularOxygenIntensityTags = self.getElementsByTagName('sky-molecular-oxygen-intensity');
      const atomicOxygenColorTags = self.getElementsByTagName('sky-atomic-oxygen-color');
      const atomicOxygenCutoffTags = self.getElementsByTagName('sky-atomic-oxygen-cutoff');
      const atomicOxygenIntensityTags = self.getElementsByTagName('sky-atomic-oxygen-intensity');
      const raymarchStepsTags = self.getElementsByTagName('sky-aurora-raymarch-steps');
      const raymarchCutoffDistanceTags = self.getElementsByTagName('sky-aurora-cutoff-distance');
      const activityTags = self.getElementsByTagName('sky-aurora-activity');

      [nitrogenColorTags, nitrogenCutoffTags, nitrogenIntensityTags, molecularOxygenColorTags, molecularOxygenCutoffTags, molecularOxygenIntensityTags,
      atomicOxygenColorTags, atomicOxygenCutoffTags, atomicOxygenIntensityTags, raymarchStepsTags,
      raymarchCutoffDistanceTags, activityTags].forEach(function(tags){
        if(tags.length > 1){
          console.error(`The <sky-aurora> tag can only contain 1 tag of type <${tags[0].tagName}>. ${tags.length} found.`);
        }
      });

      //With special subcases for our aurora color tags
      [nitrogenColorTags, molecularOxygenColorTags, atomicOxygenColorTags].forEach(function(tags){
        if(tags.length === 1){
          //Check that it only contains one of each of the following child tags
          const redTags = tags[0].getElementsByTagName('sky-aurora-color-red');
          const greenTags = tags[0].getElementsByTagName('sky-aurora-color-green');
          const blueTags = tags[0].getElementsByTagName('sky-aurora-color-blue');
          [redTags, greenTags, blueTags].forEach(function(colorTags){
            if(tags.length !== 1){
              console.error(`The <${tags[0].tagName}> tag must contain 1 and only 1 tag of type <${colorTags[0].tagName}>. ${colorTags.length} found.`);
            }
          });
        }
      });

      //Parse the values in our tags
      dataRef.nitrogenCutOff = nitrogenCutoffTags.length > 0 ? parseFloat(nitrogenCutoffTags[0].innerHTML) : dataRef.nitrogenCutOff;
      dataRef.nitrogenIntensity = nitrogenIntensityTags.length > 0 ? parseFloat(nitrogenIntensityTags[0].innerHTML) : dataRef.nitrogenIntensity;
      dataRef.molecularOxygenCutOff = molecularOxygenCutoffTags.length > 0 ? parseFloat(molecularOxygenCutoffTags[0].innerHTML) : dataRef.molecularOxygenCutOff;
      dataRef.molecularOxygenIntensity = molecularOxygenIntensityTags.length > 0 ? parseFloat(molecularOxygenIntensityTags[0].innerHTML) : dataRef.molecularOxygenIntensity;
      dataRef.atomicOxygenCutOff = atomicOxygenCutoffTags.length > 0 ? parseFloat(atomicOxygenCutoffTags[0].innerHTML) : dataRef.atomicOxygenCutOff;
      dataRef.atomicOxygenIntensity = atomicOxygenIntensityTags.length > 0 ? parseFloat(atomicOxygenIntensityTags[0].innerHTML) : dataRef.atomicOxygenIntensity;
      dataRef.raymarchSteps = raymarchStepsTags.length > 0 ? parseInt(raymarchStepsTags[0].innerHTML) : dataRef.raymarchSteps;
      dataRef.cutoffDistance = raymarchCutoffDistanceTags.length > 0 ? parseInt(raymarchCutoffDistanceTags[0].innerHTML) : dataRef.cutoffDistance;
      dataRef.activity = activityTags.length > 0 ? parseFloat(activityTags[0].innerHTML) : dataRef.activity;

      //Clamp the values in our tags
      const clampAndWarn = StarrySky.HTMLTagUtils.clampAndWarn;
      dataRef.nitrogenCutOff = clampAndWarn(dataRef.nitrogenCutOff, 0.0, 1.0, '<sky-nitrogen-cutoff>');
      dataRef.molecularOxygenCutOff = clampAndWarn(dataRef.molecularOxygenCutOff, 0.0, 1.0, '<sky-molecular-oxygen-cutoff>');
      dataRef.atomicOxygenCutOff = clampAndWarn(dataRef.atomicOxygenCutOff, 0.0, 1.0, '<sky-atomic-oxygen-cutoff>');

      dataRef.nitrogenIntensity = clampAndWarn(dataRef.nitrogenIntensity, 0.0, Infinity, '<sky-nitrogen-intensity>');
      dataRef.molecularOxygenIntensity = clampAndWarn(dataRef.molecularOxygenIntensity, 0.0, Infinity, '<sky-molecular-oxygen-intensity>');
      dataRef.atomicOxygenIntensity = clampAndWarn(dataRef.atomicOxygenIntensity, 0.0, Infinity, '<sky-atomic-oxygen-intensity>');

      dataRef.raymarchSteps = clampAndWarn(dataRef.raymarchSteps, 4, Infinity, '<sky-aurora-raymarch-steps>');
      dataRef.cutoffDistance = clampAndWarn(dataRef.cutoffDistance, 1, 10000, '<sky-aurora-cutoff-distance>');
      dataRef.activity = clampAndWarn(dataRef.activity, 0.0, 9.0, '<sky-aurora-activity>');

      //Parse our nitrogen color
      if(nitrogenColorTags.length === 1){
        dataRef.nitrogenColorSet = true;
        const firstNitrogenColorTagGroup = nitrogenColorTags[0];
        const nitrogenColor = dataRef.nitrogenColor;
        if(firstNitrogenColorTagGroup.getElementsByTagName('sky-aurora-color-red').length > 0){
          nitrogenColor.red = clampAndWarn(parseInt(firstNitrogenColorTagGroup.getElementsByTagName('sky-aurora-color-red')[0].innerHTML), 0, 255, 'sky-aurora-color-red');
        }
        if(firstNitrogenColorTagGroup.getElementsByTagName('sky-aurora-color-green').length > 0){
          nitrogenColor.green = clampAndWarn(parseInt(firstNitrogenColorTagGroup.getElementsByTagName('sky-aurora-color-green')[0].innerHTML), 0, 255, 'sky-aurora-color-green');
        }
        if(firstNitrogenColorTagGroup.getElementsByTagName('sky-aurora-color-blue').length > 0){
          nitrogenColor.blue = clampAndWarn(parseInt(firstNitrogenColorTagGroup.getElementsByTagName('sky-aurora-color-blue')[0].innerHTML), 0, 255, 'sky-aurora-color-blue');
        }
      }

      //Parse our molecular oxygen color
      if(molecularOxygenColorTags.length === 1){
        dataRef.molecularOxygenColorSet = true;
        const firstMolecularOxygenColorTagGroup = molecularOxygenColorTags[0];
        const molecularOxygenColor = dataRef.molecularOxygenColor;
        if(firstMolecularOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-red').length > 0){
          molecularOxygenColor.red = clampAndWarn(parseInt(firstMolecularOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-red')[0].innerHTML), 0, 255, 'sky-aurora-color-red');
        }
        if(firstMolecularOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-green').length > 0){
          molecularOxygenColor.green = clampAndWarn(parseInt(firstMolecularOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-green')[0].innerHTML), 0, 255, 'sky-aurora-color-green');
        }
        if(firstMolecularOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-blue').length > 0){
          molecularOxygenColor.blue = clampAndWarn(parseInt(firstMolecularOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-blue')[0].innerHTML), 0, 255, 'sky-aurora-color-blue');
        }
      }

      //Parse our atomic oxygen color
      if(atomicOxygenColorTags.length === 1){
        dataRef.atomicOxygenColorSet = true;
        const firstAtomicOxygenColorTagGroup = atomicOxygenColorTags[0];
        const atomicOxygenColor = dataRef.atomicOxygenColor;
        if(firstAtomicOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-red').length > 0){
          atomicOxygenColor.red = clampAndWarn(parseInt(firstAtomicOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-red')[0].innerHTML), 0, 255, 'sky-aurora-color-red');
        }
        if(firstAtomicOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-green').length > 0){
          atomicOxygenColor.green = clampAndWarn(parseInt(firstAtomicOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-green')[0].innerHTML), 0, 255, 'sky-aurora-color-green');
        }
        if(firstAtomicOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-blue').length > 0){
          atomicOxygenColor.blue = clampAndWarn(parseInt(firstAtomicOxygenColorTagGroup.getElementsByTagName('sky-aurora-color-blue')[0].innerHTML), 0, 255, 'sky-aurora-color-blue');
        }
      }

      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });
  }
};
window.customElements.define('sky-aurora', SkyAurora);

//child tags
window.customElements.define('sky-cloud-coverage', class extends HTMLElement{});
window.customElements.define('sky-cloud-type', class extends HTMLElement{});
window.customElements.define('sky-cloud-start-height', class extends HTMLElement{});
window.customElements.define('sky-cloud-end-height', class extends HTMLElement{});
window.customElements.define('sky-cloud-fade-out-start-percent', class extends HTMLElement{});
window.customElements.define('sky-cloud-fade-in-end-percent', class extends HTMLElement{});
window.customElements.define('sky-cloud-velocity-x', class extends HTMLElement{});
window.customElements.define('sky-cloud-velocity-y', class extends HTMLElement{});
window.customElements.define('sky-cloud-start-seed', class extends HTMLElement{});
window.customElements.define('sky-cloud-raymarch-steps', class extends HTMLElement{});
window.customElements.define('sky-cloud-cutoff-distance', class extends HTMLElement{});
window.customElements.define('sky-mid-cloud-coverage', class extends HTMLElement{});
window.customElements.define('sky-mid-cloud-type', class extends HTMLElement{});
window.customElements.define('sky-mid-cloud-height', class extends HTMLElement{});
window.customElements.define('sky-cloud-resolution', class extends HTMLElement{});
window.customElements.define('sky-cloud-shadow-resolution', class extends HTMLElement{});

StarrySky.DefaultData.skyCloud = {
  coverage: 70.0,
  //0 stratus, 0.25 stratocumulus, 0.5 cumulus, 0.75 congestus, 1 cumulonimbus --
  //the same scale as the-cloud-factory's low deck.
  type: 0.5,
  //The condensation level, where cumulus bases sit; each species' own base and
  //depth come from the meteorology relative to it (cloud-density.glsl).
  startHeight: 1000.0,
  //A cap on how high anything builds -- by default the tropopause, so cumulonimbus
  //can reach their 11km tops.
  endHeight: 12000.0,
  fadeOutStartPercent: 90.0,
  fadeInEndPercent: 10.0,
  velocity: new THREE.Vector2(40.0, 40.0),
  startSeed: Date.now() % (86400 * 365),
  numberOfRayMarchSteps: 32.0,
  //Clouds now follow the curve of the Earth down to the horizon, which from the
  //ground is ~110km away for a 1km cloud base. They thin out over the last 40% of
  //this distance rather than stopping dead.
  cutoffDistance: 160000.0,
  //A multiplier on the resolution of the cloud map (see SkyDirector). The march cost
  //goes with its square: 2 is about four times the march time of 1.
  resolution: 1.0,
  //A multiplier, like `resolution`, on the clouds' shadow map on the ground (two cascades,
  //8km and 90km; 1 = 768 texels a side). The bake goes with its square: 0.67 is under half
  //the cost, 1.33 sharper shadow edges for nearly twice it.
  shadowResolution: 1.0,
  //A second deck above the first: 0 altocumulus .. 1 altostratus, off by default.
  midCoverage: 0.0,
  midType: 0.0,
  //Its base, in meters above the observer. Mid level clouds live 2 to 7km up.
  midHeight: 4000.0,
  cloudsEnabled: false
};

//Parent method
class SkyClouds extends HTMLElement {
  constructor(){
    super();

    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.skyCloud;
  }

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    const self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      //Data Ref
      const dataRef = self.data;

      //The mere presence of this tag enables clouds
      dataRef.cloudsEnabled = true;
      const cloudCoverageTags = self.getElementsByTagName('sky-cloud-coverage');
      const cloudTypeTags = self.getElementsByTagName('sky-cloud-type');
      const startHeightTags = self.getElementsByTagName('sky-cloud-start-height');
      const endHeightTags = self.getElementsByTagName('sky-cloud-end-height');
      const fadeOutStartPercentTags = self.getElementsByTagName('sky-cloud-fade-out-start-percent');
      const fadeInEndPercentTags = self.getElementsByTagName('sky-cloud-fade-in-end-percent');
      const cloudVelocityXTags = self.getElementsByTagName('sky-cloud-velocity-x');
      const cloudVelocityYTags = self.getElementsByTagName('sky-cloud-velocity-y');
      const startSeedTags = self.getElementsByTagName('sky-cloud-start-seed');
      const raymarchStepsTags = self.getElementsByTagName('sky-cloud-raymarch-steps');
      const cutoffDistanceTags = self.getElementsByTagName('sky-cloud-cutoff-distance');
      const midCoverageTags = self.getElementsByTagName('sky-mid-cloud-coverage');
      const midTypeTags = self.getElementsByTagName('sky-mid-cloud-type');
      const midHeightTags = self.getElementsByTagName('sky-mid-cloud-height');
      const resolutionTags = self.getElementsByTagName('sky-cloud-resolution');
      const shadowResolutionTags = self.getElementsByTagName('sky-cloud-shadow-resolution');

      [cloudCoverageTags, cloudTypeTags, startHeightTags, endHeightTags, endHeightTags, fadeOutStartPercentTags,
      fadeInEndPercentTags, cloudVelocityXTags, cloudVelocityYTags, startSeedTags,
      raymarchStepsTags, cutoffDistanceTags, midCoverageTags, midTypeTags, midHeightTags, resolutionTags, shadowResolutionTags].forEach(function(tags){
        if(tags.length > 1){
          console.error(`The <sky-cloud-parameters> tag can only contain 1 tag of type <${tags[0].tagName}>. ${tags.length} found.`);
        }
      });

      dataRef.coverage = cloudCoverageTags.length > 0 ? parseFloat(cloudCoverageTags[0].innerHTML) : dataRef.coverage;
      dataRef.type = cloudTypeTags.length > 0 ? parseFloat(cloudTypeTags[0].innerHTML) : dataRef.type;
      dataRef.startHeight = startHeightTags.length > 0 ? parseFloat(startHeightTags[0].innerHTML) : dataRef.startHeight;
      dataRef.endHeight = endHeightTags.length > 0 ? parseFloat(endHeightTags[0].innerHTML) : dataRef.endHeight;
      dataRef.fadeOutStartPercent = fadeOutStartPercentTags.length > 0 ? parseFloat(fadeOutStartPercentTags[0].innerHTML) : dataRef.fadeOutStartPercent;
      dataRef.fadeInEndPercent = fadeInEndPercentTags.length > 0 ? parseFloat(fadeInEndPercentTags[0].innerHTML) : dataRef.fadeInEndPercent;
      dataRef.startSeed = startSeedTags.length > 0 ? parseInt(startSeedTags[0].innerHTML) : dataRef.startSeed;
      dataRef.numberOfRayMarchSteps = raymarchStepsTags.length > 0 ? parseInt(raymarchStepsTags[0].innerHTML) : dataRef.numberOfRayMarchSteps;
      dataRef.cutoffDistance = cutoffDistanceTags.length > 0 ? parseFloat(cutoffDistanceTags[0].innerHTML) : dataRef.cutoffDistance;
      dataRef.midCoverage = midCoverageTags.length > 0 ? parseFloat(midCoverageTags[0].innerHTML) : dataRef.midCoverage;
      dataRef.midType = midTypeTags.length > 0 ? parseFloat(midTypeTags[0].innerHTML) : dataRef.midType;
      dataRef.midHeight = midHeightTags.length > 0 ? parseFloat(midHeightTags[0].innerHTML) : dataRef.midHeight;
      dataRef.resolution = resolutionTags.length > 0 ? parseFloat(resolutionTags[0].innerHTML) : dataRef.resolution;
      dataRef.shadowResolution = shadowResolutionTags.length > 0 ? parseFloat(shadowResolutionTags[0].innerHTML) : dataRef.shadowResolution;

      //Handle the special case of our xy values
      let velocityDataX = cloudVelocityXTags.length > 0 ? parseFloat(cloudVelocityXTags[0].innerHTML) : dataRef.velocity.x;
      let velocityDataY = cloudVelocityYTags.length > 0 ? parseFloat(cloudVelocityYTags[0].innerHTML) : dataRef.velocity.y;

      //Clamp the values in our tags
      const clampAndWarn = StarrySky.HTMLTagUtils.clampAndWarn;
      dataRef.coverage = clampAndWarn(dataRef.coverage, 0.0, 100.0, '<sky-cloud-coverage>');
      //A plain fraction now. The old remap was a threshold tuned to the retired fBm
      //density; the new density takes coverage directly (see cloud-density.glsl).
      dataRef.coverage = dataRef.coverage / 100.0;
      dataRef.type = clampAndWarn(dataRef.type, 0.0, 1.0, '<sky-cloud-type>');
      dataRef.startHeight = clampAndWarn(dataRef.startHeight, 0.0, 100000.0, '<sky-cloud-start-height>');
      dataRef.endHeight = clampAndWarn(dataRef.endHeight, 0.1, 9999999.9, '<sky-cloud-end-height>');
      dataRef.fadeOutStartPercent = clampAndWarn(dataRef.fadeOutStartPercent, 0.01, 100.0, '<sky-cloud-fade-out-start-percent>') / 100.0;
      dataRef.fadeInEndPercent = clampAndWarn(dataRef.fadeInEndPercent, 0.0, 99.99, '<sky-cloud-fade-in-end-percent>') / 100.0;
      dataRef.startSeed = clampAndWarn(dataRef.startSeed, 0, Number.MAX_SAFE_INTEGER, '<sky-cloud-start-seed>');
      dataRef.cutoffDistance = clampAndWarn(dataRef.cutoffDistance, 0.1, 9999999.9, '<sky-cloud-cutoff-distance>');
      dataRef.midCoverage = clampAndWarn(dataRef.midCoverage, 0.0, 100.0, '<sky-mid-cloud-coverage>') / 100.0;
      dataRef.midType = clampAndWarn(dataRef.midType, 0.0, 1.0, '<sky-mid-cloud-type>');
      dataRef.midHeight = clampAndWarn(dataRef.midHeight, 0.0, 100000.0, '<sky-mid-cloud-height>');
      dataRef.resolution = clampAndWarn(dataRef.resolution, 0.5, 3.0, '<sky-cloud-resolution>');
      dataRef.shadowResolution = clampAndWarn(dataRef.shadowResolution, 0.25, 2.5, '<sky-cloud-shadow-resolution>');
      velocityDataX = clampAndWarn(velocityDataX, -9999.0, 9999.0, '<sky-cloud-velocity-x>');
      velocityDataY = clampAndWarn(velocityDataY, -9999.0, 9999.0, '<sky-cloud-velocity-y>');
      dataRef.velocity.x = velocityDataX;
      dataRef.velocity.y = velocityDataY;

      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });
  }
}
window.customElements.define('sky-clouds', SkyClouds);

//Child tags
window.customElements.define('sky-milky-way-enabled', class extends HTMLElement{});
window.customElements.define('sky-milky-way-intensity', class extends HTMLElement{});

StarrySky.DefaultData.skyMilkyWay = {
  //Unlike <sky-aurora> and <sky-clouds>, whose mere presence switches the
  //feature on, the Milky Way is on by default -- a night sky without the
  //galactic band is the unusual case. So this default is true, and
  //<sky-milky-way-enabled>false</sky-milky-way-enabled> is the opt-out.
  milkyWayEnabled: true,
  milkyWayIntensity: 0.7
};

class SkyMilkyWay extends HTMLElement {
  constructor(){
    super();

    //Check if there are any child elements. Otherwise set them to the default.
    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.skyMilkyWay;
  }

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    const self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      //Data Ref
      const dataRef = self.data;

      const enabledTags = self.getElementsByTagName('sky-milky-way-enabled');
      const intensityTags = self.getElementsByTagName('sky-milky-way-intensity');

      [enabledTags, intensityTags].forEach(function(tags){
        if(tags.length > 1){
          console.error(`The <sky-milky-way> tag can only contain 1 tag of type <${tags[0].tagName}>. ${tags.length} found.`);
        }
      });

      //Parse the values in our tags
      if(enabledTags.length > 0){
        dataRef.milkyWayEnabled = enabledTags[0].innerHTML.trim().toLowerCase() !== 'false';
      }
      dataRef.milkyWayIntensity = intensityTags.length > 0 ? parseFloat(intensityTags[0].innerHTML) : dataRef.milkyWayIntensity;

      //Clamp the values in our tags
      const clampAndWarn = StarrySky.HTMLTagUtils.clampAndWarn;
      dataRef.milkyWayIntensity = clampAndWarn(dataRef.milkyWayIntensity, 0.0, Infinity, '<sky-milky-way-intensity>');

      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });
  }
};
window.customElements.define('sky-milky-way', SkyMilkyWay);

//Child tags
window.customElements.define('sky-halo-display', class extends HTMLElement{});
window.customElements.define('sky-halo-moon-display', class extends HTMLElement{});
window.customElements.define('sky-halo-temperature', class extends HTMLElement{});
window.customElements.define('sky-halo-turbulence', class extends HTMLElement{});
window.customElements.define('sky-halo-crystal-size', class extends HTMLElement{});
window.customElements.define('sky-halo-ice-cloud', class extends HTMLElement{});
window.customElements.define('sky-halo-intensity', class extends HTMLElement{});
window.customElements.define('sky-halo-sun-intensity', class extends HTMLElement{});
window.customElements.define('sky-halo-moon-intensity', class extends HTMLElement{});
window.customElements.define('sky-halo-random-crystals', class extends HTMLElement{});
window.customElements.define('sky-halo-plate-crystals', class extends HTMLElement{});
window.customElements.define('sky-halo-column-crystals', class extends HTMLElement{});

StarrySky.DefaultData.skyHalos = {
  //How much thin, high ice cloud (cirrostratus) is up there, 0 to 1. Halos are sunlight
  //turned by ice crystals, so with no ice in the sky there is nothing to see. Every halo
  //scales with it. AtmosphereRenderer reads it every frame, so it can be changed while
  //the sky runs -- fade it up as a front approaches, which is the classic halo forecast.
  iceCloud: 0.6,
  //Overall brightness of every halo, sun and moon alike.
  intensity: 1.0,
  //The sun's halos and the moon's are set separately, on top of the overall intensity, so
  //either can be turned right down or up. Physically the moon's are the easier to see: the
  //ice turns moonlight just as it turns sunlight, but against a dark sky, to eyes that
  //have adapted to the dark, with no glare beside them -- so a night can show a clear lunar
  //halo under a veil the noon sun could not light. Neither follows the other.
  sunIntensity: 1.0,
  //Colourless and fainter by default: the eye cannot see the colour of a halo in the dark.
  moonIntensity: 0.3,

  //WHICH halos show depends on the ice: its shape, how it is oriented and how big it is.
  //These describe that ice, and StarrySky.HaloCrystals.resolve turns them into the strength
  //of the three baked crystal populations every frame, so all of them can change while the
  //sky runs. From strongest to weakest, the crystal mix comes from
  //  1. the <sky-halo-random/plate/column-crystals> tags, each for its own share
  //  2. <sky-halo-display>, a named mix:
  //       ring     the 22 degree halo, and the faint 46 degree halo
  //       sundogs  sundogs, the parhelic circle and the circumzenithal arc, over a faint ring
  //       arcs     tangent arcs and the circumscribed halo, over a faint ring
  //       mixed    all of them at once
  //  3. <sky-halo-temperature>, the temperature where the ice grew, which decides whether it
  //     grew plates or columns
  //  4. otherwise `ring`.
  display: null,
  temperature: null,
  //Ice only stays lined up in calm air. In turbulence the crystals tumble, and only the
  //rings, which need no alignment, survive. 0 is perfectly calm, 1 is a gale.
  turbulence: 0.0,
  //Diameter of the crystals in micrometres. Small crystals diffract the light into a blur
  //and are too light to stay oriented; sundogs and arcs need larger ones than rings do.
  crystalSize: 50.0,
  //The moon takes the sun's mix unless <sky-halo-moon-display> gives it a display of its own.
  moonDisplay: null,
  //Set by the crystal tags; null leaves that share to the display or the temperature.
  crystalOverrides: {random: null, plate: null, column: null},

  //Baked radiance to sky radiance: how bright the peak of a halo is against the sun's own
  //scattered light. Not a tag; it is the calibration of the bake against this sky.
  radianceScale: 0.05,
  //The layout of the baked atlas. This must match src/python/halo-baker/bake.py, which
  //checks it (`./run.sh --check-js`), and the layer order is mirrored by the HALO_*_LAYER
  //constants in halo-functions.glsl: layer 0 is the random population, then one plate
  //layer per sun elevation step, then one column layer per step.
  atlas: {
    tileWidth: 320,
    tileHeight: 128,
    columns: 5,
    thetaMaxDegrees: 100.0,
    elevationStepDegrees: 6.0,
    elevationLayers: 12
  },
  //The mere presence of <sky-halos> switches this on.
  halosEnabled: false
};

//Turns a description of the ice into the strength of each baked crystal population.
StarrySky.HaloCrystals = (function(){
  //[random, plate, column]
  const displays = {
    ring: [1.0, 0.0, 0.0],
    sundogs: [0.3, 1.0, 0.0],
    arcs: [0.3, 0.0, 1.0],
    mixed: [1.0, 0.6, 0.4]
  };

  const smoothstep = function(x, edge0, edge1){
    const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0.0), 1.0);
    return t * t * (3.0 - 2.0 * t);
  };
  const bump = function(x, center, width){
    const t = (x - center) / width;
    return Math.exp(-t * t);
  };

  //What grows where, after Nakaya's habit diagram: plates just under freezing and around
  //-15 C, columns from -4 to -10 C, and columns again -- with a few thick plates -- once it
  //is colder than about -22 C, which is where cirrus lives. Approximate on purpose: the
  //real answer also depends on how saturated the air is, which the sky does not know.
  const mixFromTemperature = function(celsius){
    const plate = Math.max(bump(celsius, -15.0, 5.5), 0.6 * bump(celsius, -1.5, 2.0), 0.25 * smoothstep(celsius, -25.0, -40.0));
    const column = Math.max(bump(celsius, -6.0, 2.5), 0.8 * smoothstep(celsius, -20.0, -32.0));
    return [1.0, plate, column];
  };

  const baseMix = function(display, data){
    if(display !== null){
      return displays[display].slice();
    }
    if(data.temperature !== null){
      return mixFromTemperature(data.temperature);
    }
    return displays.ring.slice();
  };

  return {
    displays: displays,
    mixFromTemperature: mixFromTemperature,

    //Returns {sun: [random, plate, column], moon: [random, plate, column]}, each including
    //the effect of turbulence and crystal size.
    resolve: function(data){
      const sun = baseMix(data.display, data);
      const overrides = [data.crystalOverrides.random, data.crystalOverrides.plate, data.crystalOverrides.column];
      for(let i = 0; i < 3; ++i){
        if(overrides[i] !== null){
          sun[i] = overrides[i];
        }
      }
      //The moon follows the sun, tags and all, unless it was given a display of its own.
      const moon = data.moonDisplay !== null ? displays[data.moonDisplay].slice() : sun.slice();

      //Turbulence and size only touch the ice that needs to stay lined up, and size dims
      //every halo as the crystals shrink to nothing.
      const oriented = (1.0 - data.turbulence) * smoothstep(data.crystalSize, 20.0, 45.0);
      const visible = smoothstep(data.crystalSize, 8.0, 25.0);
      const shape = function(mix){
        mix[0] *= visible;
        mix[1] *= visible * oriented;
        mix[2] *= visible * oriented;
        return mix;
      };
      return {sun: shape(sun), moon: shape(moon)};
    }
  };
})();

class SkyHalos extends HTMLElement {
  constructor(){
    super();

    //Check if there are any child elements. Otherwise set them to the default.
    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.skyHalos;
  }

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    const self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      //Data Ref
      const dataRef = self.data;

      //The mere presence of this tag enables halos
      dataRef.halosEnabled = true;
      const displayTags = self.getElementsByTagName('sky-halo-display');
      const moonDisplayTags = self.getElementsByTagName('sky-halo-moon-display');
      const temperatureTags = self.getElementsByTagName('sky-halo-temperature');
      const turbulenceTags = self.getElementsByTagName('sky-halo-turbulence');
      const crystalSizeTags = self.getElementsByTagName('sky-halo-crystal-size');
      const sunIntensityTags = self.getElementsByTagName('sky-halo-sun-intensity');
      const iceCloudTags = self.getElementsByTagName('sky-halo-ice-cloud');
      const intensityTags = self.getElementsByTagName('sky-halo-intensity');
      const randomTags = self.getElementsByTagName('sky-halo-random-crystals');
      const plateTags = self.getElementsByTagName('sky-halo-plate-crystals');
      const columnTags = self.getElementsByTagName('sky-halo-column-crystals');
      const moonIntensityTags = self.getElementsByTagName('sky-halo-moon-intensity');

      [displayTags, moonDisplayTags, temperatureTags, turbulenceTags, crystalSizeTags, sunIntensityTags,
      iceCloudTags, intensityTags, randomTags, plateTags, columnTags, moonIntensityTags].forEach(function(tags){
        if(tags.length > 1){
          console.error(`The <sky-halos> tag can only contain 1 tag of type <${tags[0].tagName}>. ${tags.length} found.`);
        }
      });

      const readDisplay = function(tags, current){
        if(tags.length === 0){
          return current;
        }
        const display = tags[0].innerHTML.trim().toLowerCase();
        if(display in StarrySky.HaloCrystals.displays){
          return display;
        }
        console.error(`<${tags[0].tagName.toLowerCase()}> must be one of ${Object.keys(StarrySky.HaloCrystals.displays).join(', ')}. "${display}" found.`);
        return current;
      };
      dataRef.display = readDisplay(displayTags, dataRef.display);
      dataRef.moonDisplay = readDisplay(moonDisplayTags, dataRef.moonDisplay);

      //Parse the values in our tags
      const readNumber = function(tags, current){
        return tags.length > 0 ? parseFloat(tags[0].innerHTML) : current;
      };
      dataRef.temperature = readNumber(temperatureTags, dataRef.temperature);
      dataRef.turbulence = readNumber(turbulenceTags, dataRef.turbulence);
      dataRef.crystalSize = readNumber(crystalSizeTags, dataRef.crystalSize);
      dataRef.iceCloud = readNumber(iceCloudTags, dataRef.iceCloud);
      dataRef.sunIntensity = readNumber(sunIntensityTags, dataRef.sunIntensity);
      dataRef.intensity = readNumber(intensityTags, dataRef.intensity);
      dataRef.moonIntensity = readNumber(moonIntensityTags, dataRef.moonIntensity);
      dataRef.crystalOverrides.random = readNumber(randomTags, dataRef.crystalOverrides.random);
      dataRef.crystalOverrides.plate = readNumber(plateTags, dataRef.crystalOverrides.plate);
      dataRef.crystalOverrides.column = readNumber(columnTags, dataRef.crystalOverrides.column);

      //Clamp the values in our tags
      const clampAndWarn = StarrySky.HTMLTagUtils.clampAndWarn;
      if(dataRef.temperature !== null){
        dataRef.temperature = clampAndWarn(dataRef.temperature, -90.0, 30.0, '<sky-halo-temperature>');
      }
      dataRef.turbulence = clampAndWarn(dataRef.turbulence, 0.0, 1.0, '<sky-halo-turbulence>');
      dataRef.crystalSize = clampAndWarn(dataRef.crystalSize, 1.0, 1000.0, '<sky-halo-crystal-size>');
      dataRef.iceCloud = clampAndWarn(dataRef.iceCloud, 0.0, 1.0, '<sky-halo-ice-cloud>');
      dataRef.sunIntensity = clampAndWarn(dataRef.sunIntensity, 0.0, Infinity, '<sky-halo-sun-intensity>');
      dataRef.intensity = clampAndWarn(dataRef.intensity, 0.0, Infinity, '<sky-halo-intensity>');
      dataRef.moonIntensity = clampAndWarn(dataRef.moonIntensity, 0.0, Infinity, '<sky-halo-moon-intensity>');
      ['random', 'plate', 'column'].forEach(function(population){
        if(dataRef.crystalOverrides[population] !== null){
          dataRef.crystalOverrides[population] = clampAndWarn(dataRef.crystalOverrides[population], 0.0, Infinity, `<sky-halo-${population}-crystals>`);
        }
      });

      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });
  }
};
window.customElements.define('sky-halos', SkyHalos);

StarrySky.LUTlibraries.AtmosphericLUTLibrary = function(data, renderer, scene){
  this.renderer = renderer;
  this.data = data;
  this.sunLUT;
  this.moonLUT;
  this.lunarEcclipseLUTs = [];
  //Create our first renderer, for transmittance
  const TRANSMITTANCE_TEXTURE_SIZE = 512;
  const SCATTERING_TEXTURE_WIDTH = 256;
  const SCATTERING_TEXTURE_HEIGHT = 1024; //32x32
  this.transmittanceTextureSize = TRANSMITTANCE_TEXTURE_SIZE;
  let transmittanceRenderer = new THREE.StarrySkyComputationRenderer(TRANSMITTANCE_TEXTURE_SIZE, TRANSMITTANCE_TEXTURE_SIZE, renderer);
  let singleScatteringRenderer = new THREE.StarrySkyComputationRenderer(SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, renderer);
  let scatteringSumRenderer = new THREE.StarrySkyComputationRenderer(SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, renderer);

  let materials = StarrySky.Materials.Atmosphere;

  //Depth texture parameters. Note that texture depth is packing width * packing height
  this.scatteringTextureWidth = 256;
  this.scatteringTextureHeight = 32;
  this.scatteringTexturePackingWidth = 1;
  this.scatteringTexturePackingHeight = 32;

  //Grab our atmospheric functions partial, we also store it in the library
  //as we use it in the final atmospheric material.
  this.atmosphereFunctionsString = materials.atmosphereFunctions.partialFragmentShader(
    this.scatteringTextureWidth,
    this.scatteringTextureHeight,
    this.scatteringTexturePackingWidth,
    this.scatteringTexturePackingHeight,
    this.data.skyAtmosphericParameters
  );
  let atmosphereFunctions = this.atmosphereFunctionsString;

  //Set up our transmittance texture
  let transmittanceTexture = transmittanceRenderer.createTexture();
  let transmittanceVar = transmittanceRenderer.addVariable('transmittanceTexture',
    materials.transmittanceMaterial.fragmentShader(this.data.skyAtmosphericParameters.numberOfRaySteps, atmosphereFunctions),
    transmittanceTexture
  );
  transmittanceRenderer.setVariableDependencies(transmittanceVar, []);
  transmittanceVar.material.uniforms = {};
  transmittanceVar.type = THREE.FloatType;
  transmittanceVar.format = THREE.RGBAFormat;
  transmittanceVar.minFilter = THREE.LinearFilter;
  transmittanceVar.magFilter = THREE.LinearFilter;
  transmittanceVar.wrapS = THREE.ClampToEdgeWrapping;
  transmittanceVar.wrapT = THREE.ClampToEdgeWrapping;
  transmittanceVar.colorSpace = THREE.LinearSRGBColorSpace;

  //Check for any errors in initialization
  let error1 = transmittanceRenderer.init();
  if(error1 !== null){
    console.error(`Transmittance Renderer: ${error1}`);
  }

  //Run the actual shader
  transmittanceRenderer.compute();
  let transmittanceRenderTarget = transmittanceRenderer.getCurrentRenderTarget(transmittanceVar);
  let transmittanceLUT = transmittanceRenderTarget.texture;
  const BYTES_PER_32_BIT_FLOAT = 4;
  this.transferrableTransmittanceBuffer = new ArrayBuffer(BYTES_PER_32_BIT_FLOAT * TRANSMITTANCE_TEXTURE_SIZE * TRANSMITTANCE_TEXTURE_SIZE * 4);
  this.transferableTransmittanceFloat32Array = new Float32Array(this.transferrableTransmittanceBuffer);
  this.renderer.readRenderTargetPixels(transmittanceRenderTarget, 0, 0, TRANSMITTANCE_TEXTURE_SIZE, TRANSMITTANCE_TEXTURE_SIZE, this.transferableTransmittanceFloat32Array);
  //Persistent main-thread copy. transferableTransmittance* gets transferred to the worker
  //during autoexposure init (postMessage transferList), which detaches the underlying buffer.
  //LightingManager's ambient LUT path needs to look up transmittance after that point.
  //Use .slice() which is guaranteed to allocate a new buffer and copy values; the
  //`new Float32Array(typedArray)` form was leaving the copy empty in r173.
  this.transmittanceFloat32ArrayCopy = this.transferableTransmittanceFloat32Array.slice();

  //
  //Set up our single scattering texture
  //
  //Mie
  let singleScatteringMieTexture = singleScatteringRenderer.createTexture();
  let singleScatteringMieVar = singleScatteringRenderer.addVariable('kthInscatteringMie',
    materials.singleScatteringMaterial.fragmentShader(
      this.scatteringTextureWidth,
      this.scatteringTextureHeight,
      this.scatteringTexturePackingWidth,
      this.scatteringTexturePackingHeight,
      false, //Is Rayleigh
      atmosphereFunctions,
      this.data.skyAtmosphericParameters
    ),
    singleScatteringMieTexture
  );
  singleScatteringRenderer.setVariableDependencies(singleScatteringMieVar, []);
  singleScatteringMieVar.material.uniforms = JSON.parse(JSON.stringify(materials.singleScatteringMaterial.uniforms));
  singleScatteringMieVar.material.uniforms.transmittanceTexture.value = transmittanceLUT;
  singleScatteringMieVar.type = THREE.FloatType;
  singleScatteringMieVar.format = THREE.RGBAFormat;
  singleScatteringMieVar.minFilter = THREE.NearestFilter;
  singleScatteringMieVar.magFilter = THREE.NearestFilter;
  singleScatteringMieVar.wrapS = THREE.ClampToEdgeWrapping;
  singleScatteringMieVar.wrapT = THREE.ClampToEdgeWrapping;
  singleScatteringMieVar.colorSpace = THREE.LinearSRGBColorSpace;

  //Rayleigh
  let singleScatteringRayleighTexture = singleScatteringRenderer.createTexture();
  let singleScatteringRayleighVar = singleScatteringRenderer.addVariable('kthInscatteringRayleigh',
    materials.singleScatteringMaterial.fragmentShader(
      this.scatteringTextureWidth,
      this.scatteringTextureHeight,
      this.scatteringTexturePackingWidth,
      this.scatteringTexturePackingHeight,
      true, //Is Rayleigh
      atmosphereFunctions,
      this.data.skyAtmosphericParameters
    ),
    singleScatteringRayleighTexture
  );
  singleScatteringRenderer.setVariableDependencies(singleScatteringRayleighVar, []);
  singleScatteringRayleighVar.material.uniforms = JSON.parse(JSON.stringify(materials.singleScatteringMaterial.uniforms));
  singleScatteringRayleighVar.material.uniforms.transmittanceTexture.value = transmittanceLUT;
  singleScatteringRayleighVar.type = THREE.FloatType;
  singleScatteringRayleighVar.format = THREE.RGBAFormat;
  singleScatteringRayleighVar.minFilter = THREE.NearestFilter;
  singleScatteringRayleighVar.magFilter = THREE.NearestFilter;
  singleScatteringRayleighVar.wrapS = THREE.ClampToEdgeWrapping;
  singleScatteringRayleighVar.wrapT = THREE.ClampToEdgeWrapping;
  singleScatteringRayleighVar.colorSpace = THREE.LinearSRGBColorSpace;

  //Check for any errors in initialization
  let error2 = singleScatteringRenderer.init();
  if(error2 !== null){
    console.error(`Single Scattering Renderer: ${error2}`);
  }

  //Run the scattering shader
  singleScatteringRenderer.compute();
  const mieSingleScatteringRenderTarget = singleScatteringRenderer.getCurrentRenderTarget(singleScatteringMieVar);
  const rayleighSingleScatteringRenderTarget = singleScatteringRenderer.getCurrentRenderTarget(singleScatteringRayleighVar);
  //Convert this to a 3-D LUT
  const singleScatteringMieFloat32Array = new Float32Array(SCATTERING_TEXTURE_WIDTH * SCATTERING_TEXTURE_HEIGHT * 4);
  renderer.readRenderTargetPixels(mieSingleScatteringRenderTarget, 0, 0, SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, singleScatteringMieFloat32Array);
  const singleScatteringMie3DLUT = new THREE.Data3DTexture(singleScatteringMieFloat32Array, SCATTERING_TEXTURE_WIDTH, this.scatteringTextureHeight, this.scatteringTexturePackingHeight);
  singleScatteringMie3DLUT.type = THREE.FloatType;
  singleScatteringMie3DLUT.format = THREE.RGBAFormat;
  singleScatteringMie3DLUT.minFilter = THREE.LinearFilter;
  singleScatteringMie3DLUT.magFilter = THREE.LinearFilter;
  singleScatteringMie3DLUT.wrapS = THREE.ClampToEdgeWrapping;
  singleScatteringMie3DLUT.wrapT = THREE.ClampToEdgeWrapping;
  singleScatteringMie3DLUT.wrapR = THREE.ClampToEdgeWrapping;
  singleScatteringMie3DLUT.colorSpace = THREE.LinearSRGBColorSpace;
  singleScatteringMie3DLUT.needsUpdate = true;

  const singleScatteringRayleighFloat32Array = new Float32Array(SCATTERING_TEXTURE_WIDTH * SCATTERING_TEXTURE_HEIGHT * 4);
  renderer.readRenderTargetPixels(rayleighSingleScatteringRenderTarget, 0, 0, SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, singleScatteringRayleighFloat32Array);
  const singleScatteringRayleigh3DLUT = new THREE.Data3DTexture(singleScatteringRayleighFloat32Array, SCATTERING_TEXTURE_WIDTH, this.scatteringTextureHeight, this.scatteringTexturePackingHeight);
  singleScatteringRayleigh3DLUT.type = THREE.FloatType;
  singleScatteringRayleigh3DLUT.format = THREE.RGBAFormat;
  singleScatteringRayleigh3DLUT.minFilter = THREE.LinearFilter;
  singleScatteringRayleigh3DLUT.magFilter = THREE.LinearFilter;
  singleScatteringRayleigh3DLUT.wrapS = THREE.ClampToEdgeWrapping;
  singleScatteringRayleigh3DLUT.wrapT = THREE.ClampToEdgeWrapping;
  singleScatteringRayleigh3DLUT.wrapR = THREE.ClampToEdgeWrapping;
  singleScatteringRayleigh3DLUT.colorSpace = THREE.LinearSRGBColorSpace;
  singleScatteringRayleigh3DLUT.needsUpdate = true;

  //Combine our two shaders together into an inscattering sum texture
  let inscatteringRayleighSumTexture = scatteringSumRenderer.createTexture();
  let inscatteringRayleighSumVar = scatteringSumRenderer.addVariable('inscatteringRayleighSumTexture',
    materials.inscatteringSumMaterial.fragmentShader, //Initializing
    inscatteringRayleighSumTexture
  );
  scatteringSumRenderer.setVariableDependencies(inscatteringRayleighSumVar, []);
  inscatteringRayleighSumVar.material.uniforms = JSON.parse(JSON.stringify(materials.inscatteringSumMaterial.uniforms));
  inscatteringRayleighSumVar.material.uniforms.isNotFirstIteration.value = 0;
  inscatteringRayleighSumVar.material.uniforms.inscatteringTexture.value = rayleighSingleScatteringRenderTarget.texture;
  inscatteringRayleighSumVar.type = THREE.FloatType;
  inscatteringRayleighSumVar.format = THREE.RGBAFormat;
  inscatteringRayleighSumVar.minFilter = THREE.NearestFilter;
  inscatteringRayleighSumVar.magFilter = THREE.NearestFilter;
  inscatteringRayleighSumVar.wrapS = THREE.ClampToEdgeWrapping;
  inscatteringRayleighSumVar.wrapT = THREE.ClampToEdgeWrapping;
  inscatteringRayleighSumVar.colorSpace = THREE.LinearSRGBColorSpace;

  let inscatteringMieSumTexture = scatteringSumRenderer.createTexture();
  let inscatteringMieSumVar = scatteringSumRenderer.addVariable('inscatteringMieSumTexture',
    materials.inscatteringSumMaterial.fragmentShader, //Initializing
    inscatteringMieSumTexture
  );
  scatteringSumRenderer.setVariableDependencies(inscatteringMieSumVar, []);
  inscatteringMieSumVar.material.uniforms = JSON.parse(JSON.stringify(materials.inscatteringSumMaterial.uniforms));
  inscatteringMieSumVar.material.uniforms.isNotFirstIteration.value = 0;
  inscatteringMieSumVar.material.uniforms.inscatteringTexture.value = mieSingleScatteringRenderTarget.texture;
  inscatteringMieSumVar.type = THREE.FloatType;
  inscatteringMieSumVar.format = THREE.RGBAFormat;
  inscatteringMieSumVar.minFilter = THREE.NearestFilter;
  inscatteringMieSumVar.magFilter = THREE.NearestFilter;
  inscatteringMieSumVar.wrapS = THREE.ClampToEdgeWrapping;
  inscatteringMieSumVar.wrapT = THREE.ClampToEdgeWrapping;
  inscatteringMieSumVar.colorSpace = THREE.LinearSRGBColorSpace;

  //Check for any errors in initialization
  let error3 = scatteringSumRenderer.init();
  if(error3 !== null){
    console.error(`Single Scattering Sum Renderer: ${error3}`);
  }
  scatteringSumRenderer.compute();

  let mieScatteringSumRenderTarget = scatteringSumRenderer.getCurrentRenderTarget(inscatteringMieSumVar);
  let mieScatteringSum = mieScatteringSumRenderTarget.texture;
  let rayleighScatteringSumRenderTarget = scatteringSumRenderer.getCurrentRenderTarget(inscatteringRayleighSumVar);
  rayleighScatteringSumRenderTarget = scatteringSumRenderer.getCurrentRenderTarget(inscatteringRayleighSumVar);
  let rayleighScatteringSum = rayleighScatteringSumRenderTarget.texture;

  //
  //Set up our multiple scattering textures
  //
  let multipleScatteringRenderer = new THREE.StarrySkyComputationRenderer(SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, renderer);

  //Mie
  let multipleScatteringMieTexture = multipleScatteringRenderer.createTexture();
  let multipleScatteringMieVar = multipleScatteringRenderer.addVariable('kthInscatteringMie',
    materials.kthInscatteringMaterial.fragmentShader(
      this.scatteringTextureWidth,
      this.scatteringTextureHeight,
      this.scatteringTexturePackingWidth,
      this.scatteringTexturePackingHeight,
      false, //Is Rayleigh
      atmosphereFunctions,
      data.skyAtmosphericParameters
    ),
    multipleScatteringMieTexture
  );
  multipleScatteringRenderer.setVariableDependencies(multipleScatteringMieVar, []);
  multipleScatteringMieVar.material.uniforms = JSON.parse(JSON.stringify(materials.kthInscatteringMaterial.uniforms));
  multipleScatteringMieVar.material.uniforms.transmittanceTexture.value = transmittanceLUT;
  multipleScatteringMieVar.material.uniforms.inscatteredLightLUT.value = singleScatteringMie3DLUT;
  multipleScatteringMieVar.type = THREE.FloatType;
  multipleScatteringMieVar.format = THREE.RGBAFormat;
  multipleScatteringMieVar.minFilter = THREE.NearestFilter;
  multipleScatteringMieVar.magFilter = THREE.NearestFilter;
  multipleScatteringMieVar.wrapS = THREE.ClampToEdgeWrapping;
  multipleScatteringMieVar.wrapT = THREE.ClampToEdgeWrapping;
  multipleScatteringMieVar.colorSpace = THREE.LinearSRGBColorSpace;

  //Rayleigh
  let multipleScatteringRayleighTexture = multipleScatteringRenderer.createTexture();
  let multipleScatteringRayleighVar = multipleScatteringRenderer.addVariable('kthInscatteringRayleigh',
    materials.kthInscatteringMaterial.fragmentShader(
      this.scatteringTextureWidth,
      this.scatteringTextureHeight,
      this.scatteringTexturePackingWidth,
      this.scatteringTexturePackingHeight,
      true, //Is Rayleigh
      atmosphereFunctions,
      data.skyAtmosphericParameters
    ),
    multipleScatteringRayleighTexture
  );
  multipleScatteringRenderer.setVariableDependencies(multipleScatteringRayleighVar, []);
  multipleScatteringRayleighVar.material.uniforms = JSON.parse(JSON.stringify(materials.kthInscatteringMaterial.uniforms));
  multipleScatteringRayleighVar.material.uniforms.transmittanceTexture.value = transmittanceLUT;
  multipleScatteringRayleighVar.material.uniforms.inscatteredLightLUT.value = singleScatteringRayleigh3DLUT;
  multipleScatteringRayleighVar.type = THREE.FloatType;
  multipleScatteringRayleighVar.format = THREE.RGBAFormat;
  multipleScatteringRayleighVar.minFilter = THREE.NearestFilter;
  multipleScatteringRayleighVar.magFilter = THREE.NearestFilter;
  multipleScatteringRayleighVar.wrapS = THREE.ClampToEdgeWrapping;
  multipleScatteringRayleighVar.wrapT = THREE.ClampToEdgeWrapping;
  multipleScatteringRayleighVar.colorSpace = THREE.LinearSRGBColorSpace;

  //Check for any errors in initialization
  let error4 = multipleScatteringRenderer.init();
  if(error4 !== null){
    console.error(`Multiple Scattering Renderer: ${error4}`);
  }

  //Run the multiple scattering shader
  multipleScatteringRenderer.compute();
  let multipleMieScatteringRenderTarget = multipleScatteringRenderer.getCurrentRenderTarget(multipleScatteringMieVar);
  let multipleRayleighScatteringRenderTarget = multipleScatteringRenderer.getCurrentRenderTarget(multipleScatteringRayleighVar);

  // //And create our 3-D Texture again...
  let multipleScatteringMieFloat32Array = new Float32Array(SCATTERING_TEXTURE_WIDTH * SCATTERING_TEXTURE_HEIGHT * 4);
  renderer.readRenderTargetPixels(multipleMieScatteringRenderTarget, 0, 0, SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, multipleScatteringMieFloat32Array);
  let multipleScatteringMie3DLUT = new THREE.Data3DTexture(multipleScatteringMieFloat32Array, SCATTERING_TEXTURE_WIDTH, this.scatteringTextureHeight, this.scatteringTexturePackingHeight);
  multipleScatteringMie3DLUT.type = THREE.FloatType;
  multipleScatteringMie3DLUT.format = THREE.RGBAFormat;
  multipleScatteringMie3DLUT.minFilter = THREE.LinearFilter;
  multipleScatteringMie3DLUT.magFilter = THREE.LinearFilter;
  multipleScatteringMie3DLUT.wrapS = THREE.ClampToEdgeWrapping;
  multipleScatteringMie3DLUT.wrapT = THREE.ClampToEdgeWrapping;
  multipleScatteringMie3DLUT.wrapR = THREE.ClampToEdgeWrapping;
  multipleScatteringMie3DLUT.colorSpace = THREE.LinearSRGBColorSpace;
  multipleScatteringMie3DLUT.needsUpdate = true;
  //
  let multipleScatteringRayleighFloat32Array = new Float32Array(SCATTERING_TEXTURE_WIDTH * SCATTERING_TEXTURE_HEIGHT * 4);
  renderer.readRenderTargetPixels(multipleRayleighScatteringRenderTarget, 0, 0, SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, multipleScatteringRayleighFloat32Array);
  let multipleScatteringRayleigh3DLUT = new THREE.Data3DTexture(multipleScatteringRayleighFloat32Array, SCATTERING_TEXTURE_WIDTH, this.scatteringTextureHeight, this.scatteringTexturePackingHeight);
  multipleScatteringRayleigh3DLUT.type = THREE.FloatType;
  multipleScatteringRayleigh3DLUT.format = THREE.RGBAFormat;
  multipleScatteringRayleigh3DLUT.minFilter = THREE.LinearFilter;
  multipleScatteringRayleigh3DLUT.magFilter = THREE.LinearFilter;
  multipleScatteringRayleigh3DLUT.wrapS = THREE.ClampToEdgeWrapping;
  multipleScatteringRayleigh3DLUT.wrapT = THREE.ClampToEdgeWrapping;
  multipleScatteringRayleigh3DLUT.wrapR = THREE.ClampToEdgeWrapping;
  multipleScatteringRayleigh3DLUT.colorSpace = THREE.LinearSRGBColorSpace;
  multipleScatteringRayleigh3DLUT.needsUpdate = true;

  //Sum
  inscatteringRayleighSumVar.material.uniforms.isNotFirstIteration.value = 1;
  inscatteringRayleighSumVar.material.uniforms.inscatteringTexture.value = multipleRayleighScatteringRenderTarget.texture;
  inscatteringRayleighSumVar.material.uniforms.previousInscatteringSum.value = rayleighScatteringSum;
  inscatteringMieSumVar.material.uniforms.isNotFirstIteration.value = 1;
  inscatteringMieSumVar.material.uniforms.inscatteringTexture.value = multipleMieScatteringRenderTarget.texture;
  inscatteringMieSumVar.material.uniforms.previousInscatteringSum.value = mieScatteringSum;
  scatteringSumRenderer.compute();
  rayleighScatteringSumRenderTarget = scatteringSumRenderer.getCurrentRenderTarget(inscatteringRayleighSumVar);
  mieScatteringSumRenderTarget = scatteringSumRenderer.getCurrentRenderTarget(inscatteringMieSumVar);
  rayleighScatteringSum = rayleighScatteringSumRenderTarget.texture;
  mieScatteringSum = mieScatteringSumRenderTarget.texture;

  // Let's just focus on the second order scattering until that looks correct, possibly giving
  // another look over the first order scattering to make sure we have that correct as well.
  for(let i = 0; i < data.skyAtmosphericParameters.numberOfScatteringOrders; ++i){
    multipleScatteringMieVar.material.uniforms.inscatteredLightLUT.value = multipleScatteringMie3DLUT;
    multipleScatteringRayleighVar.material.uniforms.inscatteredLightLUT.value = multipleScatteringRayleigh3DLUT;

    //Compute this mie and rayliegh scattering order
    multipleScatteringRenderer.compute();
    multipleMieScatteringRenderTarget = multipleScatteringRenderer.getCurrentRenderTarget(multipleScatteringMieVar);
    multipleRayleighScatteringRenderTarget = multipleScatteringRenderer.getCurrentRenderTarget(multipleScatteringRayleighVar);

    //And create our 3-D textures again...
    if(i !== (data.skyAtmosphericParameters.numberOfScatteringOrders - 1)){
      multipleScatteringMieFloat32Array = new Float32Array(SCATTERING_TEXTURE_WIDTH * SCATTERING_TEXTURE_HEIGHT * 4);
      renderer.readRenderTargetPixels(multipleMieScatteringRenderTarget, 0, 0, SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, multipleScatteringMieFloat32Array);
      multipleScatteringMie3DLUT = new THREE.Data3DTexture(multipleScatteringMieFloat32Array, SCATTERING_TEXTURE_WIDTH, this.scatteringTextureHeight, this.scatteringTexturePackingHeight);
      multipleScatteringMie3DLUT.type = THREE.FloatType;
      multipleScatteringMie3DLUT.format = THREE.RGBAFormat;
      multipleScatteringMie3DLUT.minFilter = THREE.LinearFilter;
      multipleScatteringMie3DLUT.magFilter = THREE.LinearFilter;
      multipleScatteringMie3DLUT.wrapS = THREE.ClampToEdgeWrapping;
      multipleScatteringMie3DLUT.wrapT = THREE.ClampToEdgeWrapping;
      multipleScatteringMie3DLUT.wrapR = THREE.ClampToEdgeWrapping;
      multipleScatteringMie3DLUT.colorSpace = THREE.LinearSRGBColorSpace;
      multipleScatteringMie3DLUT.needsUpdate = true;

      multipleScatteringRayleighFloat32Array = new Float32Array(SCATTERING_TEXTURE_WIDTH * SCATTERING_TEXTURE_HEIGHT * 4);
      renderer.readRenderTargetPixels(multipleRayleighScatteringRenderTarget, 0, 0, SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, multipleScatteringRayleighFloat32Array);
      multipleScatteringRayleigh3DLUT = new THREE.Data3DTexture(multipleScatteringRayleighFloat32Array, SCATTERING_TEXTURE_WIDTH, this.scatteringTextureHeight, this.scatteringTexturePackingHeight);
      multipleScatteringRayleigh3DLUT.type = THREE.FloatType;
      multipleScatteringRayleigh3DLUT.format = THREE.RGBAFormat;
      multipleScatteringRayleigh3DLUT.minFilter = THREE.LinearFilter;
      multipleScatteringRayleigh3DLUT.magFilter = THREE.LinearFilter;
      multipleScatteringRayleigh3DLUT.wrapS = THREE.ClampToEdgeWrapping;
      multipleScatteringRayleigh3DLUT.wrapT = THREE.ClampToEdgeWrapping;
      multipleScatteringRayleigh3DLUT.wrapR = THREE.ClampToEdgeWrapping;
      multipleScatteringRayleigh3DLUT.colorSpace = THREE.LinearSRGBColorSpace;
      multipleScatteringRayleigh3DLUT.needsUpdate = true;
    }

    //Sum
    inscatteringRayleighSumVar.material.uniforms.inscatteringTexture.value = multipleRayleighScatteringRenderTarget.texture;
    inscatteringRayleighSumVar.material.uniforms.previousInscatteringSum.value = rayleighScatteringSum;
    inscatteringMieSumVar.material.uniforms.inscatteringTexture.value = multipleMieScatteringRenderTarget.texture;
    inscatteringMieSumVar.material.uniforms.previousInscatteringSum.value = mieScatteringSum;
    scatteringSumRenderer.compute();
    rayleighScatteringSumRenderTarget = scatteringSumRenderer.getCurrentRenderTarget(inscatteringRayleighSumVar);
    rayleighScatteringSum = rayleighScatteringSumRenderTarget.texture;
    mieScatteringSumRenderTarget = scatteringSumRenderer.getCurrentRenderTarget(inscatteringMieSumVar);
    mieScatteringSum = mieScatteringSumRenderTarget.texture;
  }

  //And finally create a 3-D texture for our sum, which is what we really want...
  renderer.readRenderTargetPixels(mieScatteringSumRenderTarget, 0, 0, SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, multipleScatteringMieFloat32Array);
  multipleScatteringMie3DLUT = new THREE.Data3DTexture(multipleScatteringMieFloat32Array, SCATTERING_TEXTURE_WIDTH, this.scatteringTextureHeight, this.scatteringTexturePackingHeight);
  multipleScatteringMie3DLUT.type = THREE.FloatType;
  multipleScatteringMie3DLUT.format = THREE.RGBAFormat;
  multipleScatteringMie3DLUT.minFilter = THREE.LinearFilter;
  multipleScatteringMie3DLUT.magFilter = THREE.LinearFilter;
  multipleScatteringMie3DLUT.wrapS = THREE.ClampToEdgeWrapping;
  multipleScatteringMie3DLUT.wrapT = THREE.ClampToEdgeWrapping;
  multipleScatteringMie3DLUT.wrapR = THREE.ClampToEdgeWrapping;
  multipleScatteringMie3DLUT.colorSpace = THREE.LinearSRGBColorSpace;
  multipleScatteringMie3DLUT.needsUpdate = true;

  renderer.readRenderTargetPixels(rayleighScatteringSumRenderTarget, 0, 0, SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, multipleScatteringRayleighFloat32Array);
  multipleScatteringRayleigh3DLUT = new THREE.Data3DTexture(multipleScatteringRayleighFloat32Array, SCATTERING_TEXTURE_WIDTH, this.scatteringTextureHeight, this.scatteringTexturePackingHeight);
  multipleScatteringRayleigh3DLUT.type = THREE.FloatType;
  multipleScatteringRayleigh3DLUT.format = THREE.RGBAFormat;
  multipleScatteringRayleigh3DLUT.minFilter = THREE.LinearFilter;
  multipleScatteringRayleigh3DLUT.magFilter = THREE.LinearFilter;
  multipleScatteringRayleigh3DLUT.wrapS = THREE.ClampToEdgeWrapping;
  multipleScatteringRayleigh3DLUT.wrapT = THREE.ClampToEdgeWrapping;
  multipleScatteringRayleigh3DLUT.wrapR = THREE.ClampToEdgeWrapping;
  multipleScatteringRayleigh3DLUT.colorSpace = THREE.LinearSRGBColorSpace;
  multipleScatteringRayleigh3DLUT.needsUpdate = true;

  //Clean up and finishin attaching things we will need
  this.transmittance = transmittanceLUT;
  this.mieScatteringSum = multipleScatteringMie3DLUT;
  this.rayleighScatteringSum = multipleScatteringRayleigh3DLUT;
}

//The three star tiers are one family: same format, same filtering, same wrapping, and
//they differ only in size. They therefore collapse into a single sampler2DArray, taking
//the atmosphere and moon programs down by two texture units each.
//
//The tiers keep their native sizes. Each renders at its own resolution into the
//bottom-left corner of a 128x64 layer through the viewport, so the bake shader still sees
//the resolution it was written for and nothing about it has to change. The remainder of
//the smaller layers is never sampled, because the consumer reads this array with
//texelFetch and integer star indices rather than normalized UVs.
StarrySky.LUTlibraries.StellarLUTLibrary = function(data, renderer, scene){
  this.renderer = renderer;
  //Stays undefined until every tier has been baked. A half-filled array would hand the
  //sky shader zeroed star data, which decodes to magnitude zero -- a sky full of
  //impossibly bright stars for as long as the remaining tiers take to load.
  this.starDataArray = undefined;

  //Enable the OES_texture_float_linear extension
  if(!renderer.capabilities.isWebGL2 && !renderer.extensions.get("OES_texture_float_linear")){
    console.error("No linear interpolation of OES textures allowed.");
    return false;
  }

  //Enable 32 bit float textures
  if(!renderer.capabilities.isWebGL2 && !renderer.extensions.get("WEBGL_color_buffer_float")){
    console.error("No float WEBGL color buffers allowed.");
    return false;
  }
  const materials = StarrySky.Materials.Stars;

  //Layer indices, mirrored by DIM_STAR_LAYER, MED_STAR_LAYER and BRIGHT_STAR_LAYER in
  //atmosphere-pass.glsl. These two lists must not drift apart.
  const DIM_STAR_LAYER = 0;
  const MED_STAR_LAYER = 1;
  const BRIGHT_STAR_LAYER = 2;
  const NUMBER_OF_STAR_TIERS = 3;

  //The array is sized to its largest member.
  const STAR_DATA_WIDTH = 128;
  const STAR_DATA_HEIGHT = 64;

  const DIM_STAR_WIDTH = 128;
  const DIM_STAR_HEIGHT = 64;
  const MED_STAR_WIDTH = 32;
  const MED_STAR_HEIGHT = 32;
  const BRIGHT_STAR_WIDTH = 8;
  const BRIGHT_STAR_HEIGHT = 8;

  this.starDataRenderTarget = StarrySky.TextureArrayBuilder.build({
    width: STAR_DATA_WIDTH,
    height: STAR_DATA_HEIGHT,
    layers: NUMBER_OF_STAR_TIERS,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    //Matching the type the GPGPU path used to pick for us. These hold decoded galactic
    //coordinates reaching +/-17000, so the precision here is load-bearing.
    type: (/(iPad|iPhone|iPod)/g.test(navigator.userAgent)) ? THREE.HalfFloatType : THREE.FloatType,
    colorSpace: THREE.LinearSRGBColorSpace,
    generateMipmaps: false
  });

  //One material for all three tiers. renderLayer rewrites its resolution define per tier.
  const starDataMaterial = StarrySky.TextureArrayBuilder.createMaterial(
    materials.starDataMap.fragmentShader,
    JSON.parse(JSON.stringify(materials.starDataMap.uniforms))
  );

  let numberOfTiersBaked = 0;
  const self = this;

  const bakeStarTier = function(layerIndex, width, height, rImg, gImg, bImg, aImg){
    starDataMaterial.uniforms.textureRChannel.value = rImg;
    starDataMaterial.uniforms.textureGChannel.value = gImg;
    starDataMaterial.uniforms.textureBChannel.value = bImg;
    starDataMaterial.uniforms.textureAChannel.value = aImg;

    StarrySky.TextureArrayBuilder.renderLayer(renderer, self.starDataRenderTarget, layerIndex, starDataMaterial, width, height);

    starDataMaterial.uniforms.textureRChannel.value = null;
    starDataMaterial.uniforms.textureGChannel.value = null;
    starDataMaterial.uniforms.textureBChannel.value = null;
    starDataMaterial.uniforms.textureAChannel.value = null;

    numberOfTiersBaked += 1;
    if(numberOfTiersBaked === NUMBER_OF_STAR_TIERS){
      self.starDataArray = StarrySky.TextureArrayBuilder.finalize(renderer, self.starDataRenderTarget);
    }

    return self.starDataArray;
  };

  this.dimStarMapPass = function(rImg, gImg, bImg, aImg){
    return bakeStarTier(DIM_STAR_LAYER, DIM_STAR_WIDTH, DIM_STAR_HEIGHT, rImg, gImg, bImg, aImg);
  };

  this.medStarMapPass = function(rImg, gImg, bImg, aImg){
    return bakeStarTier(MED_STAR_LAYER, MED_STAR_WIDTH, MED_STAR_HEIGHT, rImg, gImg, bImg, aImg);
  };

  this.brightStarMapPass = function(rImg, gImg, bImg, aImg){
    return bakeStarTier(BRIGHT_STAR_LAYER, BRIGHT_STAR_WIDTH, BRIGHT_STAR_HEIGHT, rImg, gImg, bImg, aImg);
  };
};

//Bakes the tileable noise the clouds are built from, once, on the GPU:
//  baseNoise    128^3 RGBA8  Perlin-Worley + three Worley fBms -- the cloud mass
//  detailNoise   32^3 RGBA8  three Worley fBms -- erodes the edges
//  weatherMap   512^2 RGBA8  where clouds are, what species, and the cirrus streaks
//See cloud-noise.glsl for the channel layout and cloud-density.glsl for how they are
//combined.
//
//Every layer is rendered straight into its render target, the same way the texture
//array builder fills its arrays. The old baker read a 2048x1024 float slice sheet
//back to the CPU and reshuffled it into a Data3DTexture, which stalled the pipeline
//and cost 32MB of RGBA32F for data that is perfectly happy at 8 bits.
StarrySky.LUTlibraries.CloudLUTLibrary = function(data, renderer, scene){
  const BASE_NOISE_SIZE = 128;
  const DETAIL_NOISE_SIZE = 32;
  const WEATHER_MAP_SIZE = 512;

  const builder = StarrySky.TextureArrayBuilder;
  const noiseTemplate = StarrySky.Materials.Clouds.cloudNoiseMaterial;
  const material = builder.createMaterial(noiseTemplate.fragmentShader, noiseTemplate.uniforms());

  //No mipmaps. The base noise tiles every few kilometres, so it is never minified
  //inside the cloud cutoff, and the detail noise is faded out with distance in the
  //density function before it would alias.
  const createVolume = function(size){
    const target = new THREE.WebGL3DRenderTarget(size, size, size, {
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.RepeatWrapping,
      wrapT: THREE.RepeatWrapping,
      generateMipmaps: false,
      depthBuffer: false,
      stencilBuffer: false
    });
    target.texture.wrapS = THREE.RepeatWrapping;
    target.texture.wrapT = THREE.RepeatWrapping;
    target.texture.wrapR = THREE.RepeatWrapping;
    target.texture.generateMipmaps = false;
    target.texture.colorSpace = THREE.NoColorSpace;
    return target;
  };

  const bakeVolume = function(size, mode){
    const target = createVolume(size);
    material.uniforms.noiseMode.value = mode;
    material.uniforms.depth.value = size;
    for(let z = 0; z < size; ++z){
      material.uniforms.slice.value = z;
      builder.renderLayer(renderer, target, z, material);
    }
    return target;
  };

  const bakeStart = performance.now();
  this.baseNoiseTarget = bakeVolume(BASE_NOISE_SIZE, 0);
  this.detailNoiseTarget = bakeVolume(DETAIL_NOISE_SIZE, 1);

  this.weatherMapTarget = new THREE.WebGLRenderTarget(WEATHER_MAP_SIZE, WEATHER_MAP_SIZE, {
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    generateMipmaps: false,
    depthBuffer: false,
    stencilBuffer: false
  });
  this.weatherMapTarget.texture.colorSpace = THREE.NoColorSpace;
  material.uniforms.noiseMode.value = 2;
  material.uniforms.depth.value = 1.0;
  material.uniforms.slice.value = 0.0;
  builder.renderLayer(renderer, this.weatherMapTarget, 0, material);

  material.dispose();

  this.baseNoise = this.baseNoiseTarget.texture;
  this.detailNoise = this.detailNoiseTarget.texture;
  this.weatherMap = this.weatherMapTarget.texture;

  //The GPU work is queued, not finished, so this is a lower bound -- but it is the
  //number that shows up as a hitch on the main thread.
  console.log(`Cloud noise baked in ${(performance.now() - bakeStart).toFixed(1)}ms`);
}

StarrySky.Renderers.FogRenderer = function(skyDirector){
  this.skyDirector = skyDirector;
  const assetManager = skyDirector.assetManager;
  const atmosphericParameters = assetManager.data.skyAtmosphericParameters;
  const lightingData = assetManager.data.skyLighting;
  const skyState = skyDirector.skyState;
  const isAdvancedAtmosphericPerspective = lightingData.atmosphericPerspectiveType === 'advanced';
  this.fog = null;
  if(isAdvancedAtmosphericPerspective){
    const turbidity = 2.53;
    const rayleigh = 3.0;
    const groundDistanceMultp = lightingData.atmosphericPerspectiveDistanceMultiplier;
    // Lower than Preetham's 0.17 because the new linear single-scatter formula doesn't
    // include Preetham's pow(., 1.5) * pow(., 0.5) intensity compression. Tuned by eye.
    const exposure = 0.012;
    const DEG_2_RAD = 0.017453292519943295769236907684886;
    const sunRadius = Math.sin(atmosphericParameters.sunAngularDiameter * DEG_2_RAD * 0.5);
    const moonRadius = Math.sin(atmosphericParameters.moonAngularDiameter * DEG_2_RAD * 0.5);
    THREE.ShaderChunk.fog_pars_fragment = StarrySky.Materials.Fog.fogParsMaterial.fragmentShader(rayleigh, exposure, groundDistanceMultp, true, atmosphericParameters);
    THREE.ShaderChunk.fog_pars_vertex = StarrySky.Materials.Fog.fogParsMaterial.vertexShader(rayleigh, turbidity, groundDistanceMultp, sunRadius, moonRadius, true, atmosphericParameters);
    THREE.ShaderChunk.fog_fragment = StarrySky.Materials.Fog.fogMaterial.fragmentShader(true);
    THREE.ShaderChunk.fog_vertex = StarrySky.Materials.Fog.fogMaterial.vertexShader(true);

    this.fog = new THREE.Fog(0x000000, 0.0, 1.0);
    skyDirector.scene.fog = this.fog;
  }
  // THREE.js applies LinearToSRGB when uploading fog.color as a uniform.
  // Pre-apply the inverse (SRGBToLinear) so the correct raw radian values reach the shader.
  const toFogUniform = (v) => v < 0.04045 ? v * 0.0773993808 : Math.pow(v * 0.9478672986 + 0.0521327014, 2.4);
  const self = this;
  this.tick = function(t){
    if(isAdvancedAtmosphericPerspective){
      //Convert our sun and moon position to rho and phi.
      //sun.position is in the WASM astronomical coordinate system where the visual world-space
      //direction is (-sp.z, sp.y, -sp.x) - matching sun.quadOffset. We need atan2(z, x) here
      //(not atan2(x, z) - PI) so that convertRhoThetaToXYZ reconstructs the correct world direction.
      const sunAltitude = Math.acos(skyState.sun.position.y);
      const sunAzimuth = Math.atan2(skyState.sun.position.z, skyState.sun.position.x);
      const moonAltitude = Math.acos(skyState.moon.position.y);
      const moonAzimuth = Math.atan2(skyState.moon.position.z, skyState.moon.position.x);
      const moonIntensity = Math.pow(skyState.moon.horizonFade , 3.0) * skyState.moon.intensity;

      //Inject the intensity for the moon. Pre-apply SRGBToLinear so Three.js's
      //LinearToSRGB conversion in getRGB() cancels out, preserving the raw radian values.
      this.fog.color.fromArray([toFogUniform(sunAltitude), toFogUniform(sunAzimuth), toFogUniform(moonAltitude)]);
      this.fog.near = moonAzimuth;
      this.fog.far = -(atmosphericParameters.lunarMaxIntensity / 29.0) * (1300.0 * moonIntensity) / 20.0;
    }
  }
}

//Marches the clouds once per frame into a map of the upper hemisphere, indexed by
//direction, and publishes it as this.cloudMap. The sky dome, the sun pass and the
//moon pass all sample that one map instead of each running their own ray marcher,
//and because the map does not depend on where the camera is looking, both eyes in
//VR share it and turning the head needs no reprojection.
//
//Two passes per frame:
//  march   -- half resolution, each texel jittered by a sub texel Halton offset and
//             a blue noise start offset that walks in time (cloud-march.glsl).
//  resolve -- full resolution temporal upsample: the new march frame is blended
//             into the reprojected history, clipped to the local neighbourhood so
//             nothing ghosts (cloud-resolve.glsl). Ping-pongs between two targets.
StarrySky.Renderers.CloudRenderer = function(skyDirector){
  const renderer = skyDirector.renderer;
  const assetManager = skyDirector.assetManager;
  const atmosphereLUTLibrary = skyDirector.atmosphereLUTLibrary;
  const atmosphericParameters = assetManager.data.skyAtmosphericParameters;
  const cloudParams = assetManager.data.skyCloud;
  const skyState = skyDirector.skyState;
  const materials = StarrySky.Materials.Clouds;

  //Weight of the new frame where the march put a sample right on a map texel. The
  //resolve scales it by how much sample weight actually landed nearby
  //(CLOUD_TAA_SAMPLE_SHARPNESS in cloud-resolve.glsl), so averaged over the jitter
  //pattern a texel takes about a third of this per frame -- ~0.05, a window of
  //about 20 frames, a third of a second at 60fps. The ray march is noisy right at
  //cloud edges, and at 0.25 (a ~0.18s window) edges visibly boiled in and out. The
  //variance clip still snaps the history to real lighting changes, so a longer
  //window costs little lag.
  const CLOUD_TAA_BLEND = 0.30;

  //A gap longer than this between frames (a backgrounded tab, a debugger pause)
  //means the history no longer describes the sky, so it is thrown away.
  const CLOUD_HISTORY_MAX_GAP_MS = 1000.0;

  //The wind carries the clouds by a smoothed frame step, not by the wall clock. A frame
  //time that straddles the display's refresh lands frames at one and two refreshes at
  //random, so on the wall clock the clouds lurched by one step or two -- and the history,
  //lagging behind each lurch, smeared it into a jiggle. Nobody can tell the clouds drift
  //a few percent slow or fast; everybody can tell when they judder. Weight of the latest
  //frame in the running mean: about a third of a second to follow a real change of pace.
  const CLOUD_TIME_SMOOTHING = 0.05;

  //Sub texel jitter sequence, Halton bases 2 and 3, centred on zero.
  const HALTON_LENGTH = 16;
  const halton = function(index, base){
    let result = 0.0;
    let fraction = 1.0 / base;
    let i = index;
    while(i > 0){
      result += (i % base) * fraction;
      i = Math.floor(i / base);
      fraction /= base;
    }
    return result;
  };
  const jitterSequence = [];
  for(let i = 1; i <= HALTON_LENGTH; ++i){
    jitterSequence.push(new THREE.Vector2(halton(i, 2) - 0.5, halton(i, 3) - 0.5));
  }

  //Every cloud texture repeats, so the offset into them can wrap without a seam as
  //long as the wrap is a whole number of every tile. Must be a common multiple of
  //CLOUD_SHAPE_TILE (5km) and CLOUD_WEATHER_TILE (60km), each times any value the
  //quantized cloudShapeScale can take (6 / n), and CLOUD_DETAIL_TILE (200m), in
  //cloud-density.glsl. 360km in single precision still resolves to a few centimetres. Wrapping here, in doubles,
  //keeps the float offset on the GPU small -- the wind alone runs to thousands of
  //kilometres over a <sky-cloud-start-seed>.
  const CLOUD_NOISE_WRAP = 360000.0;
  const wrapNoiseOffset = function(x){
    return x - CLOUD_NOISE_WRAP * Math.floor(x / CLOUD_NOISE_WRAP);
  };

  //Clouds are measured from the observer; the planet centre sits this far below.
  //<sky-camera-height> is in kilometres.
  const observerRadius = (atmosphericParameters.radiusOfEarth + atmosphericParameters.cameraHeight) * 1000.0;

  //Halfway up the tag species, which is where most of the visible cloud is, for the
  //temporal reprojection. The bases (as fractions of the start height, the
  //condensation level) and depths must match CLOUD_STRATUS ... CLOUD_CUMULONIMBUS in
  //cloud-density.glsl.
  const SPECIES_BASE_FRACTIONS = [0.4, 0.8, 1.0, 1.0, 1.0];
  const SPECIES_DEPTHS = [400.0, 700.0, 1500.0, 5000.0, 10000.0];
  //The mid deck's depths, altocumulus and altostratus: MID_CLOUD_DEPTH in cloud-density.glsl.
  const MID_CLOUD_DEPTHS = [250.0, 1500.0];
  const cloudSpeciesMidHeight = function(type){
    const s = Math.min(Math.max(type, 0.0), 1.0) * 4.0;
    const i = Math.min(Math.floor(s), 3);
    const f = s - i;
    const base = cloudParams.startHeight * (SPECIES_BASE_FRACTIONS[i] + f * (SPECIES_BASE_FRACTIONS[i + 1] - SPECIES_BASE_FRACTIONS[i]));
    const top = Math.min(base + SPECIES_DEPTHS[i] + f * (SPECIES_DEPTHS[i + 1] - SPECIES_DEPTHS[i]), cloudParams.endHeight);
    return 0.5 * (base + Math.max(top, base));
  };

  //Checkerboard march: each frame marches half of the march map's texels, alternating,
  //and the resolve fills in the rest from the neighbours and the history. Lighting is
  //nearly all of the cloud cost, so this about halves it, for an effective history
  //twice as long. The parity walks against the jitter: plain alternation, with an
  //even jitter sequence, would pair each jitter offset with the same half forever,
  //and some sample positions would never be visited.
  const CLOUD_CHECKERBOARD = true;
  const checkerboardParity = function(frame){
    return (frame ^ Math.floor(frame / HALTON_LENGTH)) & 1;
  };

  const RESOLVE_SIZE = skyDirector.cloudMapSize;
  const MARCH_SIZE = RESOLVE_SIZE / 2;
  const createTarget = function(size, count = 1){
    const target = new THREE.WebGLRenderTarget(size, size, {
      count: count,
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      generateMipmaps: false,
      depthBuffer: false,
      stencilBuffer: false
    });
    target.textures.forEach(function(texture){
      texture.colorSpace = THREE.NoColorSpace;
    });
    return target;
  };
  //The march writes two maps: the clouds, and how far away they are, for the resolve
  //to reproject by. Nearest filtering on the depth: blending a cloud's depth with the
  //0 of the clear sky beside it would put its edge anywhere in between.
  const marchTarget = createTarget(MARCH_SIZE, 2);
  if(CLOUD_CHECKERBOARD){
    marchTarget.setSize(MARCH_SIZE / 2, MARCH_SIZE);
  }
  marchTarget.textures[1].minFilter = THREE.NearestFilter;
  marchTarget.textures[1].magFilter = THREE.NearestFilter;

  //Amortized march (cloudAmortizeSide in cloud-march.glsl): the march map persists, so it is
  //full size and ping-pongs between two targets, the one being written never bound as a
  //texture. `side` is the on-screen block (1 / side^2 of those texels marched a frame) and
  //`offscreenSide` the block for directions out of view; set `cloudRenderer.amortize = null`
  //for the plain checkerboard. Live: the targets are made the first time they are used.
  //Changing what the clouds ARE (coverage, species) or jumping the clock should call
  //invalidateHistory(), which marches every texel on the next frame.
  this.amortize = {side: 4, offscreenSide: 8, marginDegrees: 15.0};
  let amortizeTargets = null;
  let amortizeIndex = 0;
  let amortizeReset = true;
  this.invalidateHistory = function(){ amortizeReset = true; };
  const getAmortizeTargets = function(){
    if(!amortizeTargets){
      amortizeTargets = [createTarget(MARCH_SIZE, 2), createTarget(MARCH_SIZE, 2)];
      amortizeTargets.forEach(function(target){
        target.textures[1].minFilter = THREE.NearestFilter;
        target.textures[1].magFilter = THREE.NearestFilter;
      });
    }
    return amortizeTargets;
  };
  let packedTarget = null;
  const getPackedTarget = function(side){
    const size = MARCH_SIZE / side;
    if(!packedTarget || packedTarget.width !== size){
      if(packedTarget){
        packedTarget.dispose();
      }
      packedTarget = createTarget(size, 2);
      packedTarget.textures[1].minFilter = THREE.NearestFilter;
      packedTarget.textures[1].magFilter = THREE.NearestFilter;
    }
    return packedTarget;
  };
  //Where in its block the texel of rank r sits, the inverse of an ordered dither (Bayer)
  //matrix: the rank's most significant base 4 digit is the position's lowest bit, so
  //consecutive frames march texels as far apart in the block as they can be.
  const bayerOffset = function(rank, side, out){
    const bits = Math.round(Math.log2(side));
    let x = 0;
    let y = 0;
    for(let i = 0; i < bits; ++i){
      const digit = (rank >> (2 * (bits - 1 - i))) & 3;
      const yb = digit & 1;
      const xb = ((digit >> 1) ^ yb) & 1;
      x |= xb << i;
      y |= yb << i;
    }
    out[0] = x;
    out[1] = y;
    return out;
  };
  const viewForward = new THREE.Vector3();
  const noJitter = new THREE.Vector2(0.0, 0.0);
  //Sky light for the clouds and the ground under them (cloudMeanSkyRadiance in
  //cloud-march.glsl): three texels, the mean radiance of the clear sky, of the sky
  //with the mid deck, and of everything; and the small map of the mid deck alone that
  //the second is taken from.
  //Full float where the GPU can render to it, so the CPU can read it back (skyLightTint
  //below): half float is only readable where the driver happens to say so.
  const ambientReadable = renderer.extensions.has('EXT_color_buffer_float');
  const ambientTarget = createTarget(1);
  ambientTarget.setSize(3, 1);
  if(ambientReadable){
    ambientTarget.texture.type = THREE.FloatType;
  }
  ambientTarget.texture.minFilter = THREE.NearestFilter;
  ambientTarget.texture.magFilter = THREE.NearestFilter;

  //The colour the clouds give the sky light under them, for whatever lights the world
  //from the CLEAR sky tables (the hemisphere lights in LightingManager, a-faraway-land's
  //photometry): the mean of everything (texel 2) over the mean of the clear sky (texel 0),
  //per channel. Grey under an overcast, near 1 under fair weather cumulus, brighter than 1
  //beside sunlit cloud. Read back a few times a second without stalling where three
  //can (readRenderTargetPixelsAsync), and eased in, since the readback lags a frame or two.
  //
  //Eased EVERY FRAME towards the last readback, not once per readback. Through a fast
  //sunset the ratio moves several percent between readbacks, and stepping it there made
  //a staircase at 7.5 Hz in every light that carries the tint -- which a reader sampling
  //at its own rate (a-faraway-land rescales its captured sky at 4 Hz) saw as an uneven
  //pulse. The weight is per frame: about two thirds of the way in the eight frames
  //between readbacks.
  const SKY_LIGHT_TINT_INTERVAL = 8;
  const SKY_LIGHT_TINT_EASING = 0.12;
  const SKY_LIGHT_TINT_RANGE = [0.02, 4.0];
  //Keeps the ratio at 1 in a truly dark sky, where both means are noise.
  const SKY_LIGHT_TINT_FLOOR = 1e-6;
  this.skyLightTint = new THREE.Vector3(1.0, 1.0, 1.0);
  this.skyLightTintLive = false;
  const skyLightTintTarget = new THREE.Vector3(1.0, 1.0, 1.0);
  const ambientReadback = new Float32Array(12);
  let ambientReadPending = false;
  let ambientPBO = null;
  const applyAmbientReadback = function(){
    const tint = [0.0, 0.0, 0.0];
    for(let c = 0; c < 3; ++c){
      const clear = ambientReadback[c];
      const cloudy = ambientReadback[8 + c];
      if(!isFinite(clear) || !isFinite(cloudy)){
        return;
      }
      const ratio = (Math.max(cloudy, 0.0) + SKY_LIGHT_TINT_FLOOR) / (Math.max(clear, 0.0) + SKY_LIGHT_TINT_FLOOR);
      tint[c] = Math.min(Math.max(ratio, SKY_LIGHT_TINT_RANGE[0]), SKY_LIGHT_TINT_RANGE[1]);
    }
    skyLightTintTarget.set(tint[0], tint[1], tint[2]);
    if(!self.skyLightTintLive){
      self.skyLightTint.copy(skyLightTintTarget);
      self.skyLightTintLive = true;
    }
  };
  const readSkyLightTint = function(){
    if(!ambientReadable || ambientReadPending){
      return;
    }
    //Raw PBO + fence first. three's readRenderTargetPixelsAsync is only async AFTER it has
    //asked gl.getParameter(IMPLEMENTATION_COLOR_READ_TYPE) about a float target, and that
    //query is a synchronous round trip to the GPU process that waits out every queued pass:
    //measured at 21% of the main thread, a 100-250 ms frame every 8th frame at 4K.
    const gl = renderer.getContext();
    if(gl.fenceSync){
      ambientReadPending = true;
      if(!ambientPBO){
        ambientPBO = gl.createBuffer();
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER, ambientPBO);
        gl.bufferData(gl.PIXEL_PACK_BUFFER, ambientReadback.byteLength, gl.STREAM_READ);
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      }
      const prevTarget = renderer.getRenderTarget();
      renderer.setRenderTarget(ambientTarget);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, ambientPBO);
      gl.readPixels(0, 0, 3, 1, gl.RGBA, gl.FLOAT, 0);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      renderer.setRenderTarget(prevTarget);
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = function(){
        const status = gl.clientWaitSync(sync, 0, 0);
        if(status === gl.TIMEOUT_EXPIRED){
          setTimeout(poll, 4);
          return;
        }
        gl.deleteSync(sync);
        if(status !== gl.WAIT_FAILED){
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER, ambientPBO);
          gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, ambientReadback);
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
          applyAmbientReadback();
        }
        ambientReadPending = false;
      };
      poll();
    }
    else if(renderer.readRenderTargetPixelsAsync){
      ambientReadPending = true;
      renderer.readRenderTargetPixelsAsync(ambientTarget, 0, 0, 3, 1, ambientReadback).then(applyAmbientReadback, function(){}).then(function(){
        ambientReadPending = false;
      });
    }
    else{
      renderer.readRenderTargetPixels(ambientTarget, 0, 0, 3, 1, ambientReadback);
      applyAmbientReadback();
    }
  };
  const midSkyTarget = createTarget(32);
  const resolveTargets = [createTarget(RESOLVE_SIZE), createTarget(RESOLVE_SIZE)];
  let writeIndex = 0;

  //The map every sky pass samples. Starts as an untouched target, which WebGL
  //zero fills -- no clouds -- until the first frame has been marched.
  this.cloudMap = resolveTargets[1].texture;

  //Three builds of the march, sharing one set of uniforms: sun only, moon only, and
  //both for twilight (CLOUD_SUN_LIGHT / CLOUD_MOON_LIGHT in cloud-march.glsl). Carrying
  //the moon's lighting through the day cost a quarter of the frame even while it was
  //skipped. All three are compiled on the first tick, so switching never stalls.
  const marchUniforms = materials.cloudMarch.uniforms();
  const marchFragmentShader = materials.cloudMarch.fragmentShader(atmosphereLUTLibrary.atmosphereFunctionsString);
  const createMarchMaterial = function(defines){
    return new THREE.ShaderMaterial({
      uniforms: marchUniforms,
      defines: defines,
      vertexShader: materials.cloudMarch.vertexShader,
      fragmentShader: marchFragmentShader,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      toneMapped: false
    });
  };
  const marchMaterials = {
    sun: createMarchMaterial({CLOUD_SUN_LIGHT: ''}),
    moon: createMarchMaterial({CLOUD_MOON_LIGHT: ''}),
    both: createMarchMaterial({CLOUD_SUN_LIGHT: '', CLOUD_MOON_LIGHT: ''})
  };
  //The amortized march's merge: a program of its own, so its four maps and the march's
  //eleven never have to fit in one program's texture units together.
  const mergeMaterial = createMarchMaterial({CLOUD_AMORTIZE_MERGE: ''});
  let marchMaterial = marchMaterials.both;
  //A light reaches the clouds while its height plus the horizon dip of the highest deck
  //is above -0.1 (sunCloudFade and moonCloudFade in cloud-march.glsl); the dip is under 0.06 even for a
  //deck 7km up.
  const LIGHT_REACHES_CLOUDS_Y = -0.16;
  //With the sun above the horizon a cloud gets thousands of lux from it at the very least,
  //and a full moon gives a third of one: a millionth, invisible under any exposure that
  //shows the day. Marching the moon's light anyway was half the cloud pass on an afternoon
  //with the moon up -- measured 17 ms of 35 at 4K, since every lit step runs a light march
  //per light. Twilight keeps both, the only time the moon can matter beside the sun.
  const SUN_OUTSHINES_MOON_Y = 0.0;
  const selectMarchMaterial = function(){
    const sunLights = skyState.sun.position.y > LIGHT_REACHES_CLOUDS_Y;
    const moonLights = skyState.moon.position.y > LIGHT_REACHES_CLOUDS_Y &&
                       skyState.sun.position.y <= SUN_OUTSHINES_MOON_Y;
    if(sunLights && moonLights){
      return marchMaterials.both;
    }
    return moonLights ? marchMaterials.moon : marchMaterials.sun;
  };
  marchUniforms.mieInscatteringSum.value = atmosphereLUTLibrary.mieScatteringSum;
  marchUniforms.rayleighInscatteringSum.value = atmosphereLUTLibrary.rayleighScatteringSum;
  marchUniforms.transmittance.value = atmosphereLUTLibrary.transmittance;
  const cloudLUTLibrary = skyDirector.cloudLUTLibrary;
  marchUniforms.cloudBaseNoise.value = cloudLUTLibrary.baseNoise;
  marchUniforms.cloudDetailNoise.value = cloudLUTLibrary.detailNoise;
  marchUniforms.cloudWeatherMap.value = cloudLUTLibrary.weatherMap;
  marchUniforms.cloudObserverRadius.value = observerRadius;
  marchUniforms.cloudCoverage.value = cloudParams.coverage;
  marchUniforms.cloudType.value = cloudParams.type;
  marchUniforms.cloudStartHeight.value = cloudParams.startHeight;
  marchUniforms.cloudEndHeight.value = cloudParams.endHeight;
  marchUniforms.numberOfCloudMarchSteps.value = cloudParams.numberOfRayMarchSteps + 0.0;
  marchUniforms.cloudFadeOutStartPercent.value = cloudParams.fadeOutStartPercent;
  marchUniforms.cloudFadeInEndPercent.value = cloudParams.fadeInEndPercent;
  marchUniforms.cloudCutoffDistance.value = cloudParams.cutoffDistance;
  marchUniforms.midCloudCoverage.value = cloudParams.midCoverage;
  marchUniforms.midCloudType.value = cloudParams.midType;
  marchUniforms.midCloudHeight.value = cloudParams.midHeight;
  //The ground the clouds bounce light off is the ground the scene says it has, in the
  //same linear form LightingManager lights the scene with.
  const groundColor = assetManager.data.skyLighting.groundColor;
  marchUniforms.cloudGroundAlbedo.value.set(
    Math.pow(groundColor.red / 255.0, 2.2),
    Math.pow(groundColor.green / 255.0, 2.2),
    Math.pow(groundColor.blue / 255.0, 2.2)
  );
  //The wind in the noise frame (see cloudNoiseOffset in tick), for the mid deck's
  //rows, which line up across it. Straight along x when there is no wind.
  if(cloudParams.velocity.lengthSq() > 0.0){
    marchUniforms.cloudWindDirection.value.set(cloudParams.velocity.x, cloudParams.velocity.y).normalize();
  }
  marchUniforms.cloudMarchTexelSize.value.set(1.0 / MARCH_SIZE, 1.0 / MARCH_SIZE);

  //The mid deck's shadow on the clouds beneath it (cloud-shadow-map.glsl), baked each
  //frame into a map of the ground around the observer, and mipmapped so the march can
  //blur it by how far below the deck each sample is. Past the edge of the map, the
  //march falls back to the deck's mean.
  //
  //A low cloud looks up its light to where that light crosses the deck, which is its
  //drop below the deck over the light's elevation away: 40km and more at sunset, off
  //the edge of a fixed map. So the map spans that reach for the lowest cloud, from
  //64km (83m texels, finer than the 375m altocumulus cells) with a high light, to
  //240km at the horizon, where a grazing beam averages over many cells anyway.
  const CLOUD_SHADOW_MAP_SIZE = 768;
  const CLOUD_SHADOW_MAP_MIN_EXTENT = 64000.0;
  const CLOUD_SHADOW_MAP_MAX_EXTENT = 240000.0;
  const shadowMapDeckMiddle = cloudParams.midHeight + 0.5 * (MID_CLOUD_DEPTHS[0] + cloudParams.midType * (MID_CLOUD_DEPTHS[1] - MID_CLOUD_DEPTHS[0]));
  const shadowMapExtent = function(){
    //The lower of the lights that are up; the map serves both.
    let lightY = 1.0;
    if(skyState.sun.position.y > -0.1){
      lightY = Math.min(lightY, skyState.sun.position.y);
    }
    if(skyState.moon.position.y > -0.1){
      lightY = Math.min(lightY, skyState.moon.position.y);
    }
    const reach = 2.2 * shadowMapDeckMiddle / Math.max(lightY, 0.05);
    return Math.min(Math.max(reach, CLOUD_SHADOW_MAP_MIN_EXTENT), CLOUD_SHADOW_MAP_MAX_EXTENT);
  };
  const shadowMapTarget = new THREE.WebGLRenderTarget(CLOUD_SHADOW_MAP_SIZE, CLOUD_SHADOW_MAP_SIZE, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    generateMipmaps: true,
    depthBuffer: false,
    stencilBuffer: false
  });
  shadowMapTarget.texture.colorSpace = THREE.NoColorSpace;
  const shadowMapMaterial = new THREE.ShaderMaterial({
    uniforms: materials.cloudShadowMap.uniforms(),
    vertexShader: materials.cloudShadowMap.vertexShader,
    fragmentShader: materials.cloudShadowMap.fragmentShader(),
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
    toneMapped: false
  });
  const shadowMapUniforms = shadowMapMaterial.uniforms;
  //The same uniform objects as the march, so the shadows always belong to the clouds
  //being drawn, wind and all.
  ['cloudBaseNoise', 'cloudDetailNoise', 'cloudWeatherMap', 'cloudCoverage', 'cloudType',
  'cloudStartHeight', 'cloudEndHeight', 'cloudFadeInEndPercent', 'cloudFadeOutStartPercent',
  'cloudCutoffDistance', 'cloudObserverRadius', 'cloudNoiseOffset', 'cloudWindDirection',
  'midCloudCoverage', 'midCloudType', 'midCloudHeight'].forEach(function(name){
    shadowMapUniforms[name] = marchUniforms[name];
  });
  marchUniforms.cloudShadowMap.value = shadowMapTarget.texture;
  const bakeShadowMap = cloudParams.midCoverage > 0.0;

  //Both decks' shadow on the world beneath them (cloud-ground-shadow-map.glsl), for
  //WorldLightingRenderer to hand to the land, the sea and everything on them. Two
  //cascades in the layers of one array, so a reader spends one texture unit on it:
  //  0  fine, 8km across, ~10m texels: a cumulus shadow's edge is the sun's half
  //     degree over the kilometre or two to the cloud base, 10 to 20m.
  //  1  wide, 90km across, for the far ground and the long shadows of a low sun.
  //Both extents divide CLOUD_NOISE_WRAP, so the field wrapping back to zero lands
  //every texel on the same place in the clouds.
  //
  //The clouds never change shape, only slide with the wind, so each cascade is
  //toroidal in the cloud field and a texel stays right wherever the observer goes
  //(see the shader). That leaves only the light to follow, which moves slowly, so
  //each frame bakes one strip of rows of each: the whole of the fine cascade every
  //GROUND_SHADOW_FINE_STRIPS frames, the wide one every GROUND_SHADOW_WIDE_STRIPS.
  //Baking all of both every frame cost about as much as the cloud march itself.
  //
  //...UNLESS THE LIGHT IS MOVING FAST. A texel holds the shadow along the light as it was when
  //its strip was baked, so between bakes it goes stale by however far the light has moved; a
  //strip then slides off and snaps back when its turn comes, and neighbouring strips sit at
  //different points of that cycle. At sky-speed 1 the sun moves ~1e-6 rad a frame and nobody
  //can see it; at sky-speed 40 it was a shadow edge twitching forward and back every 8 frames
  //(measured on peaceful-island, 2026-10-06: 0.32 -> 0.47 -> snap 0.42 -> 0.58 -> snap 0.51 at
  //one fixed spot). So the number of strips baked a frame follows the light: see tickGroundShadow.
  //
  //The map's size is 768 texels times <sky-cloud-shadow-resolution> (a multiplier, default 1,
  //like <sky-cloud-resolution>). Halving it quarters the bake.
  const GROUND_SHADOW_MAP_SIZE = Math.max(64, Math.round(768 * (cloudParams.shadowResolution || 1.0)));
  const GROUND_SHADOW_FINE_EXTENT = 8000.0;
  const GROUND_SHADOW_WIDE_EXTENT = 90000.0;
  const GROUND_SHADOW_FINE_STRIPS = 8;
  const GROUND_SHADOW_WIDE_STRIPS = 16;
  //A jump further than this in one frame (a teleport) re-bakes everything at once.
  const GROUND_SHADOW_JUMP_FRACTION = 0.125;
  //How stale a texel may get from the light moving before its strip is re-baked: this fraction
  //of a texel of sideways drift, for the highest cloud the map can see.
  const GROUND_SHADOW_MAX_DRIFT_TEXELS = 0.05;
  //The plane the map lives on: the lowest base any low cloud can have (stratus, at
  //SPECIES_BASE_FRACTIONS[0] of the start height), else the mid deck's base.
  const groundShadowPlaneHeight = cloudParams.coverage > 0.0 ?
    cloudParams.startHeight * SPECIES_BASE_FRACTIONS[0] : cloudParams.midHeight;
  const bakeGroundShadowMap = cloudParams.coverage > 0.0 || cloudParams.midCoverage > 0.0;
  const groundShadowTarget = new THREE.WebGLArrayRenderTarget(GROUND_SHADOW_MAP_SIZE, GROUND_SHADOW_MAP_SIZE, 2, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    //Toroidal: the mips and the bilinear taps run straight across the wrap.
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    generateMipmaps: true,
    depthBuffer: false,
    stencilBuffer: false
  });
  groundShadowTarget.texture.colorSpace = THREE.NoColorSpace;
  const groundShadowMaterial = new THREE.ShaderMaterial({
    uniforms: materials.cloudGroundShadowMap.uniforms(),
    vertexShader: materials.cloudGroundShadowMap.vertexShader,
    fragmentShader: materials.cloudGroundShadowMap.fragmentShader(),
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
    toneMapped: false
  });
  const groundShadowUniforms = groundShadowMaterial.uniforms;
  ['cloudBaseNoise', 'cloudDetailNoise', 'cloudWeatherMap', 'cloudCoverage', 'cloudType',
  'cloudStartHeight', 'cloudEndHeight', 'cloudFadeInEndPercent', 'cloudFadeOutStartPercent',
  'cloudCutoffDistance', 'cloudObserverRadius', 'cloudNoiseOffset', 'cloudWindDirection',
  'midCloudCoverage', 'midCloudType', 'midCloudHeight'].forEach(function(name){
    groundShadowUniforms[name] = marchUniforms[name];
  });
  groundShadowUniforms.groundShadowPlaneHeight.value = groundShadowPlaneHeight;

  const groundShadowCascades = [
    {extent: GROUND_SHADOW_FINE_EXTENT, strips: GROUND_SHADOW_FINE_STRIPS},
    {extent: GROUND_SHADOW_WIDE_EXTENT, strips: GROUND_SHADOW_WIDE_STRIPS}
  ];
  const groundShadowLightsOn = function(position){
    return position.y > LIGHT_REACHES_CLOUDS_Y ? 1.0 : 0.0;
  };
  //Both windows centre where the observer's own ray to the light crosses the plane --
  //kilometres towards a low sun, and the ground around them looks its shadows up
  //there. Centred on the observer instead, a low sun sent every lookup off the fine
  //cascade into the wide one's 100m texels, and the shadows came out as squares.
  //Capped, so a grazing light still keeps the observer inside the wide window.
  const GROUND_SHADOW_MAX_CENTRE_SHIFT = 0.4 * GROUND_SHADOW_WIDE_EXTENT;
  const groundShadowCentre = new THREE.Vector2();
  const updateGroundShadowCentre = function(){
    const light = skyState.sun.position.y > LIGHT_REACHES_CLOUDS_Y ? skyState.sun.position : skyState.moon.position;
    const reach = groundShadowPlaneHeight / Math.max(light.y, 0.05);
    groundShadowCentre.set(light.x * reach, light.z * reach);
    const shift = groundShadowCentre.length();
    if(shift > GROUND_SHADOW_MAX_CENTRE_SHIFT){
      groundShadowCentre.multiplyScalar(GROUND_SHADOW_MAX_CENTRE_SHIFT / shift);
    }
  };
  let groundShadowNeedsFullBake = true;
  const previousGroundShadowOffset = new THREE.Vector2();
  let previousSunOn = -1.0;
  let previousMoonOn = -1.0;

  //Where the plane stops describing the air above it: from the real base of the low
  //deck's species (or the mid deck's base) to the top of the highest deck. Between the
  //plane and that base a point is still under the clouds, and reads the plane through
  //its own ray to the light.
  const baseFraction = (function(){
    const s = Math.min(Math.max(cloudParams.type, 0.0), 1.0) * 4.0;
    const i = Math.min(Math.floor(s), 3);
    return SPECIES_BASE_FRACTIONS[i] + (s - i) * (SPECIES_BASE_FRACTIONS[i + 1] - SPECIES_BASE_FRACTIONS[i]);
  })();
  const groundShadowFade = new THREE.Vector2(
    cloudParams.coverage > 0.0 ? cloudParams.startHeight * baseFraction : cloudParams.midHeight,
    cloudParams.midCoverage > 0.0 ? cloudParams.midHeight + MID_CLOUD_DEPTHS[1] : cloudParams.endHeight
  );
  groundShadowFade.y = Math.max(groundShadowFade.y, groundShadowFade.x + 1.0);

  //What WorldLightingRenderer publishes. The vec4s are live, updated every frame.
  this.groundShadow = {
    fade: groundShadowFade,
    enabled: bakeGroundShadowMap,
    ready: false,
    texture: groundShadowTarget.texture,
    planeHeight: groundShadowPlaneHeight,
    observerRadius: observerRadius,
    cascades: [new THREE.Vector4(), new THREE.Vector4()],
    centre: groundShadowCentre,
    //Diagnostics: how many strips of each cascade the last frame re-baked (1 = the idle rate).
    stripsPerFrame: [1, 1],
    resolution: GROUND_SHADOW_MAP_SIZE
  };
  //One cascade: all of it, or `count` strips from strip `first` on (wrapping round).
  const renderGroundShadowRows = function(index, y, rows){
    if(rows <= 0){
      return;
    }
    groundShadowTarget.scissor.set(0, y, GROUND_SHADOW_MAP_SIZE, rows);
    groundShadowTarget.scissorTest = true;
    renderer.setRenderTarget(groundShadowTarget, index);
    renderer.render(scene, camera);
  };
  const bakeGroundShadowCascade = function(index, whole, first, count){
    const cascade = groundShadowCascades[index];
    const offset = marchUniforms.cloudNoiseOffset.value;
    groundShadowUniforms.groundShadowCascade.value.set(offset.x, offset.y, cascade.extent, 0.0);
    quad.material = groundShadowMaterial;
    if(whole || count >= cascade.strips){
      groundShadowTarget.scissorTest = false;
      renderer.setRenderTarget(groundShadowTarget, index);
      renderer.render(scene, camera);
    }
    else{
      //Consecutive strips are one scissored render (two across the wrap), not one apiece:
      //every render into this target regenerates its mips.
      const rows = Math.ceil(GROUND_SHADOW_MAP_SIZE / cascade.strips);
      const head = Math.min(count, cascade.strips - first);
      renderGroundShadowRows(index, first * rows, Math.min(head * rows, GROUND_SHADOW_MAP_SIZE - first * rows));
      renderGroundShadowRows(index, 0, (count - head) * rows);
    }
    groundShadowTarget.scissorTest = false;
  };
  //How fast the shadows are sliding because the LIGHT moves: a cloud h meters above the
  //plane lands h * (light.xz / light.y) away from where it stands, so the change of that ratio
  //is the drift per meter of height. Fast attack, slow release, so a burst of motion is met at
  //once and the bake rate does not flicker frame to frame.
  const previousSunLight = new THREE.Vector3();
  const previousMoonLight = new THREE.Vector3();
  let groundShadowLightKnown = false;
  let groundShadowDriftRate = 0.0;
  const groundShadowStripCursor = [0, 0];
  const lightDrift = function(current, previous){
    const cy = Math.max(current.y, 0.05);
    const py = Math.max(previous.y, 0.05);
    return Math.hypot(current.x / cy - previous.x / py, current.z / cy - previous.z / py);
  };
  //The highest cloud above the plane: its shadow is the one that slides furthest.
  const groundShadowLever = Math.max(groundShadowFade.y - groundShadowPlaneHeight, 1.0);
  //Strips this cascade needs this frame so no texel drifts more than the allowance before its
  //strip comes round again: a full cycle of strips/k frames must stay under it.
  const groundShadowStripsNeeded = function(cascade){
    const allowance = GROUND_SHADOW_MAX_DRIFT_TEXELS * cascade.extent / GROUND_SHADOW_MAP_SIZE;
    const perFrame = groundShadowDriftRate * groundShadowLever;
    if(!(perFrame > 0.0)){
      return 1;
    }
    return Math.min(cascade.strips, Math.max(1, Math.ceil(cascade.strips * perFrame / allowance)));
  };
  const tickGroundShadow = function(){
    if(!bakeGroundShadowMap){
      return;
    }
    const offset = marchUniforms.cloudNoiseOffset.value;
    const sunOn = groundShadowLightsOn(skyState.sun.position);
    const moonOn = groundShadowLightsOn(skyState.moon.position);
    updateGroundShadowCentre();
    groundShadowUniforms.groundShadowCentre.value.copy(groundShadowCentre);
    groundShadowUniforms.groundShadowSunOn.value = sunOn;
    groundShadowUniforms.groundShadowMoonOn.value = moonOn;
    //A light coming up or going down changes every texel at once, and so does a jump.
    let jump = offset.x - previousGroundShadowOffset.x;
    jump -= CLOUD_NOISE_WRAP * Math.round(jump / CLOUD_NOISE_WRAP);
    let jumpY = offset.y - previousGroundShadowOffset.y;
    jumpY -= CLOUD_NOISE_WRAP * Math.round(jumpY / CLOUD_NOISE_WRAP);
    if(Math.max(Math.abs(jump), Math.abs(jumpY)) > GROUND_SHADOW_JUMP_FRACTION * GROUND_SHADOW_FINE_EXTENT ||
      sunOn !== previousSunOn || moonOn !== previousMoonOn){
      groundShadowNeedsFullBake = true;
    }
    let drift = 0.0;
    if(groundShadowLightKnown){
      if(sunOn > 0.5){
        drift = Math.max(drift, lightDrift(skyState.sun.position, previousSunLight));
      }
      if(moonOn > 0.5){
        drift = Math.max(drift, lightDrift(skyState.moon.position, previousMoonLight));
      }
    }
    groundShadowDriftRate = Math.max(drift, groundShadowDriftRate * 0.9);
    previousSunLight.copy(skyState.sun.position);
    previousMoonLight.copy(skyState.moon.position);
    groundShadowLightKnown = true;
    for(let i = 0; i < 2; ++i){
      const cascade = groundShadowCascades[i];
      const count = groundShadowNeedsFullBake ? cascade.strips : groundShadowStripsNeeded(cascade);
      bakeGroundShadowCascade(i, groundShadowNeedsFullBake, groundShadowStripCursor[i], count);
      groundShadowStripCursor[i] = (groundShadowStripCursor[i] + count) % cascade.strips;
      self.groundShadow.stripsPerFrame[i] = count;
    }
    groundShadowNeedsFullBake = false;
    previousGroundShadowOffset.copy(offset);
    previousSunOn = sunOn;
    previousMoonOn = moonOn;

    for(let i = 0; i < 2; ++i){
      const cascade = groundShadowCascades[i];
      self.groundShadow.cascades[i].set(offset.x, offset.y, cascade.extent, cascade.extent / GROUND_SHADOW_MAP_SIZE);
    }
    self.groundShadow.ready = true;
  };

  const resolveMaterial = new THREE.ShaderMaterial({
    uniforms: materials.cloudResolve.uniforms(),
    vertexShader: materials.cloudResolve.vertexShader,
    fragmentShader: materials.cloudResolve.fragmentShader,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
    toneMapped: false
  });
  const resolveUniforms = resolveMaterial.uniforms;
  resolveUniforms.cloudMarchMap.value = marchTarget.texture;
  resolveUniforms.cloudMarchDepth.value = marchTarget.textures[1];
  resolveUniforms.cloudMarchSize.value.set(MARCH_SIZE, MARCH_SIZE);
  resolveUniforms.cloudMarchTexelSize.value.set(1.0 / MARCH_SIZE, 1.0 / MARCH_SIZE);
  resolveUniforms.cloudResolveSize.value.set(RESOLVE_SIZE, RESOLVE_SIZE);
  resolveUniforms.cloudReprojectionHeight.value = cloudSpeciesMidHeight(cloudParams.type);
  resolveUniforms.cloudMidReprojectionHeight.value = shadowMapDeckMiddle;
  resolveUniforms.cloudMidSplitHeight.value = cloudParams.midCoverage > 0.0 ? cloudParams.midHeight : 1e9;
  resolveUniforms.cloudEarthRadius.value = observerRadius;
  resolveUniforms.cloudCutoffDistance.value = cloudParams.cutoffDistance;

  //One quad in clip space, drawn with a bare camera whose matrices are identity.
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), marchMaterial);
  quad.frustumCulled = false;
  scene.add(quad);

  const previousCameraPosition = new THREE.Vector3();
  let previousCloudTime = 0.0;
  let previousTickTime = 0.0;
  let smoothedFrameStep = 1000.0 / 60.0;
  let cloudClock = 0.0;
  let frame = 0;

  const self = this;
  let assetsNotReadyYet = true;
  this.tick = function(t){
    if(assetsNotReadyYet){
      self.firstTick(t);
      return;
    }

    //Same state juggling as the sun and moon targets: never let an offscreen pass
    //render through the XR camera or trigger a shadow map update.
    const initialRenderTarget = renderer.getRenderTarget();
    const currentXrEnabled = renderer.xr.enabled;
    const currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;
    renderer.xr.enabled = false;
    renderer.shadowMap.autoUpdate = false;

    const amortize = (self.amortize && self.amortize.side > 1) ? self.amortize : null;
    const amortizeCycle = amortize ? amortize.side * amortize.side : 1;
    //A texel is marched every amortizeCycle frames, so step the jitter one further each
    //cycle -- otherwise, with the cycle a multiple of the sequence, it lands on the same
    //sub texel offset every time and the resolve never builds detail between texels.
    const jitter = (amortize && amortize.jitter === false) ? noJitter :
      jitterSequence[(frame + Math.floor(frame / amortizeCycle)) % HALTON_LENGTH];
    const frameStep = t - previousTickTime;
    const frameStepUsable = frame > 0 && frameStep > 0.0 && frameStep < CLOUD_HISTORY_MAX_GAP_MS;
    if(frameStepUsable){
      smoothedFrameStep += (frameStep - smoothedFrameStep) * CLOUD_TIME_SMOOTHING;
      cloudClock += smoothedFrameStep;
    }
    const cloudTime = cloudParams.startSeed + cloudClock;
    const deltaTime = cloudTime - previousCloudTime;

    //The sky frame is three's world frame with x and z swapped and negated
    //(see vertex.glsl), so that is how the camera is carried into it.
    const cameraPosition = skyDirector.globalCameraPosition;
    const cameraSkyX = -cameraPosition.z;
    const cameraSkyZ = -cameraPosition.x;

    //March
    marchUniforms.sunHorizonFade.value = skyState.sun.horizonFade;
    marchUniforms.moonHorizonFade.value = skyState.moon.horizonFade;
    marchUniforms.scatteringSunIntensity.value = skyState.sun.intensity * atmosphericParameters.solarIntensity / 1367.0;
    marchUniforms.scatteringMoonIntensity.value = skyState.moon.intensity * atmosphericParameters.lunarMaxIntensity / 29.0;
    marchUniforms.cloudJitter.value.copy(jitter);
    marchUniforms.cloudFrame.value = frame % 4096;
    const parity = (CLOUD_CHECKERBOARD && !amortize) ? checkerboardParity(frame) : -1;
    //Where we are over the cloud field: the camera's own position, minus how far the
    //wind has carried the field (velocity * cloudTime / 500 meters, as it always was).
    const windScaleTotal = cloudTime / 500.0;
    marchUniforms.cloudNoiseOffset.value.set(
      wrapNoiseOffset(cameraSkyX - cloudParams.velocity.x * windScaleTotal),
      wrapNoiseOffset(cameraSkyZ - cloudParams.velocity.y * windScaleTotal)
    );

    if(bakeShadowMap){
      const extent = shadowMapExtent();
      shadowMapUniforms.cloudShadowMapExtent.value = extent;
      marchUniforms.cloudShadowMapExtent.value = extent;
      quad.material = shadowMapMaterial;
      renderer.setRenderTarget(shadowMapTarget);
      renderer.render(scene, camera);
    }
    tickGroundShadow();

    marchMaterial = selectMarchMaterial();

    //Sky light first, from the last frame's maps; then the mid deck alone, for next
    //frame's sky light; then the march itself. No pass may have its own target bound
    //as a texture, even unread -- WebGL refuses the draw as a feedback loop.
    quad.material = marchMaterial;
    marchUniforms.cloudPreviousMap.value = self.cloudMap;
    marchUniforms.cloudMidSkyMap.value = midSkyTarget.texture;
    marchUniforms.cloudAmbientMap.value = null;
    marchUniforms.cloudAmbientPass.value = true;
    renderer.setRenderTarget(ambientTarget);
    renderer.render(scene, camera);
    marchUniforms.cloudAmbientPass.value = false;
    marchUniforms.cloudAmbientMap.value = ambientTarget.texture;
    if(frame % SKY_LIGHT_TINT_INTERVAL === 0){
      readSkyLightTint();
    }
    if(self.skyLightTintLive){
      self.skyLightTint.lerp(skyLightTintTarget, SKY_LIGHT_TINT_EASING);
    }

    if(cloudParams.midCoverage > 0.0){
      marchUniforms.cloudMidSkyPass.value = true;
      marchUniforms.cloudMidSkyMap.value = null;
      renderer.setRenderTarget(midSkyTarget);
      renderer.render(scene, camera);
      marchUniforms.cloudMidSkyPass.value = false;
    }

    //A cloud now at P, relative to the camera, was at P - wind * dt in the world last
    //frame, and the camera itself moved -- so relative to last frame's camera it sat at
    //P + (camera motion) - (wind motion). The wind term mirrors the offset in the density
    //functions, velocity * cloudTime / 500. The resolve's history and the amortized
    //march's carried texels both move by it.
    const historyUsable = frameStepUsable;
    const windScale = deltaTime / 500.0;
    resolveUniforms.cloudReprojectionShift.value.set(
      (cameraSkyX - previousCameraPosition.x) - cloudParams.velocity.x * windScale,
      0.0,
      (cameraSkyZ - previousCameraPosition.z) - cloudParams.velocity.y * windScale
    );

    let marchMap = marchTarget;
    let amortizePacked = false;
    if(amortize){
      const targets = getAmortizeTargets();
      marchMap = targets[amortizeIndex];
      const full = amortizeReset || !historyUsable;
      amortizePacked = !full;
      marchUniforms.cloudAmortizeSide.value = full ? 0 : amortize.side;
      bayerOffset(frame % amortizeCycle, amortize.side, marchUniforms.cloudAmortizeOffset.value);
      marchUniforms.cloudAmortizeOffscreenSide.value = amortize.offscreenSide || amortize.side;
      marchUniforms.cloudAmortizeFrame.value = frame;
      marchUniforms.cloudAmortizeHistory.value = targets[1 - amortizeIndex].textures[0];
      marchUniforms.cloudAmortizeHistoryDepth.value = targets[1 - amortizeIndex].textures[1];
      marchUniforms.cloudAmortizeShift.value.copy(resolveUniforms.cloudReprojectionShift.value);
      marchUniforms.cloudAmortizeHeight.value = resolveUniforms.cloudReprojectionHeight.value;
      marchUniforms.cloudAmortizeMidHeight.value = resolveUniforms.cloudMidReprojectionHeight.value;
      marchUniforms.cloudAmortizeMidSplit.value = resolveUniforms.cloudMidSplitHeight.value;
      //On screen: the view cone's half diagonal plus a margin, for a turning head. The sky
      //frame is three's world frame with x and z swapped and negated.
      const viewCamera = skyDirector.camera;
      if(viewCamera && viewCamera.isPerspectiveCamera){
        viewCamera.getWorldDirection(viewForward);
        marchUniforms.cloudViewForward.value.set(-viewForward.z, viewForward.y, -viewForward.x);
        const tanHalfV = Math.tan(0.5 * viewCamera.fov * Math.PI / 180.0);
        const tanHalfH = tanHalfV * viewCamera.aspect;
        const halfDiagonal = Math.atan(Math.sqrt(tanHalfV * tanHalfV + tanHalfH * tanHalfH));
        const halfAngle = halfDiagonal + (amortize.marginDegrees || 0.0) * Math.PI / 180.0;
        marchUniforms.cloudViewCosHalfAngle.value = halfAngle >= Math.PI ? -2.0 : Math.cos(halfAngle);
      }
      else{
        marchUniforms.cloudViewCosHalfAngle.value = -2.0;   //no camera: everything is on screen
      }
      amortizeReset = false;
    }
    marchUniforms.cloudCheckerboardParity.value = parity;
    if(amortizePacked){
      //The march proper, one texel per block into the packed target; then the merge,
      //a small program of its own, writes the whole persistent map.
      const packed = getPackedTarget(amortize.side);
      renderer.setRenderTarget(packed);
      renderer.render(scene, camera);
      marchUniforms.cloudAmortizePacked.value = packed.textures[0];
      marchUniforms.cloudAmortizePackedDepth.value = packed.textures[1];
      quad.material = mergeMaterial;
      renderer.setRenderTarget(marchMap);
      renderer.render(scene, camera);
      marchUniforms.cloudAmortizePacked.value = null;
      marchUniforms.cloudAmortizePackedDepth.value = null;
    }
    else{
      renderer.setRenderTarget(marchMap);
      renderer.render(scene, camera);
    }
    marchUniforms.cloudCheckerboardParity.value = -1;
    marchUniforms.cloudAmortizeSide.value = 0;
    marchUniforms.cloudAmortizeHistory.value = null;
    marchUniforms.cloudAmortizeHistoryDepth.value = null;
    if(amortize){
      amortizeIndex = 1 - amortizeIndex;
    }
    resolveUniforms.cloudMarchMap.value = marchMap.textures[0];
    resolveUniforms.cloudMarchDepth.value = marchMap.textures[1];
    resolveUniforms.cloudJitter.value.copy(jitter);
    resolveUniforms.cloudCheckerboardParity.value = parity;
    resolveUniforms.cloudHistoryBlend.value = historyUsable ? CLOUD_TAA_BLEND : 1.0;
    resolveUniforms.cloudHistoryMap.value = resolveTargets[1 - writeIndex].texture;

    quad.material = resolveMaterial;
    renderer.setRenderTarget(resolveTargets[writeIndex]);
    renderer.render(scene, camera);

    self.cloudMap = resolveTargets[writeIndex].texture;
    writeIndex = 1 - writeIndex;

    previousCameraPosition.set(cameraSkyX, 0.0, cameraSkyZ);
    previousCloudTime = cloudTime;
    previousTickTime = t;
    ++frame;

    renderer.xr.enabled = currentXrEnabled;
    renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;
    renderer.setRenderTarget(initialRenderTarget);
  };

  this.firstTick = function(t){
    if(!assetManager.hasLoadedImages){
      return;
    }

    //These are live references into the sky state, so they only need hooking up once.
    marchUniforms.sunPosition.value = skyState.sun.position;
    marchUniforms.moonPosition.value = skyState.moon.position;
    marchUniforms.moonLightColor.value = skyState.moon.lightingModifier;
    shadowMapUniforms.sunPosition.value = skyState.sun.position;
    shadowMapUniforms.moonPosition.value = skyState.moon.position;
    groundShadowUniforms.sunPosition.value = skyState.sun.position;
    groundShadowUniforms.moonPosition.value = skyState.moon.position;

    //One fixed tile. The march walks it through time with the golden ratio itself,
    //which averages out far more evenly than hopping between random tiles.
    marchUniforms.blueNoiseTexture.value = assetManager.images.blueNoiseImages[0];

    //Compile every build of the march now, on a cheap one texel draw each, so the
    //switch at dawn and dusk does not stall a frame.
    const initialRenderTarget = renderer.getRenderTarget();
    const currentXrEnabled = renderer.xr.enabled;
    const currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;
    renderer.xr.enabled = false;
    renderer.shadowMap.autoUpdate = false;
    marchUniforms.cloudAmbientPass.value = true;
    marchUniforms.cloudAmortizeSide.value = 1;   //the merge divides by it
    [marchMaterials.sun, marchMaterials.moon, marchMaterials.both, mergeMaterial].forEach(function(material){
      quad.material = material;
      renderer.setRenderTarget(ambientTarget);
      renderer.render(scene, camera);
    });
    marchUniforms.cloudAmortizeSide.value = 0;
    marchUniforms.cloudAmbientPass.value = false;
    renderer.xr.enabled = currentXrEnabled;
    renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;
    renderer.setRenderTarget(initialRenderTarget);

    assetsNotReadyYet = false;
    self.tick(t);
  };
};

//Marches the aurora once per frame into a map of the upper hemisphere, indexed by
//direction, and publishes it as this.auroraMap. The sky dome, the moon pass and the
//metering pass all sample that one map instead of each running their own ray
//marcher. It is the same stereographic map as the clouds (see CloudRenderer.js),
//with none of their reprojection: the aurora emits but is never lit, and it hangs
//100km and more overhead, so neither the sun nor the camera moving changes it.
//
//Two passes per frame:
//  curtain -- the shape of every arc along its length, into three 4096 x 1 strips
//             with mipmaps (aurora-curtain.glsl).
//  march   -- each map texel marched through the shell the curtains hang in, at a
//             sub texel Halton offset with a blue noise step jitter that walks in
//             time, and blended into the last frame's map, which ping-pongs between
//             two targets (aurora-march.glsl). Only the aurora's own drift has to
//             get through that history, so a short window is plenty.
StarrySky.Renderers.AuroraRenderer = function(skyDirector){
  const renderer = skyDirector.renderer;
  const assetManager = skyDirector.assetManager;
  const atmosphereLUTLibrary = skyDirector.atmosphereLUTLibrary;
  const auroraParameters = assetManager.data.skyAurora;
  const locationData = assetManager.data.skyLocationData;
  const materials = StarrySky.Materials.Aurora;

  //Weight of the new frame in the history, a window of about 7 frames. The aurora
  //drifts a texel in several seconds, so nothing ghosts; the window only has to
  //swallow the march jitter.
  const AURORA_HISTORY_BLEND = 0.15;

  //A gap longer than this between frames (a backgrounded tab, a debugger pause)
  //means the history no longer describes the sky, so it is thrown away.
  const AURORA_HISTORY_MAX_GAP_MS = 1000.0;

  //Must match AURORA_MAP_K in aurora-march.glsl and atmosphere-pass.glsl, and
  //CLOUD_MAP_K in the cloud shaders: tan(94 degrees / 2).
  const AURORA_MAP_K = 1.0723687100246826;

  //Sub texel jitter sequence, Halton bases 2 and 3, centred on zero.
  const HALTON_LENGTH = 16;
  const halton = function(index, base){
    let result = 0.0;
    let fraction = 1.0 / base;
    let i = index;
    while(i > 0){
      result += (i % base) * fraction;
      i = Math.floor(i / base);
      fraction /= base;
    }
    return result;
  };
  const jitterSequence = [];
  for(let i = 1; i <= HALTON_LENGTH; ++i){
    jitterSequence.push(new THREE.Vector2(halton(i, 2) - 0.5, halton(i, 3) - 0.5));
  }

  //The map is stereographic from the nadir, so N / (2 K) texels per radian on the
  //horizon and half that at the zenith. The curtains are sheets a few km thick
  //with crisp folds, so a texel per screen pixel at the horizon.
  const AURORA_MAP_TEXELS_PER_PIXEL = 1.0;
  const AURORA_MAP_MIN_SIZE = 512;
  const AURORA_MAP_MAX_SIZE = 1024;
  const auroraMapTexels = 2.0 * AURORA_MAP_K * skyDirector.pixelsPerRadian * AURORA_MAP_TEXELS_PER_PIXEL;
  const MAP_SIZE = Math.min(Math.max(Math.ceil(auroraMapTexels / 64.0) * 64, AURORA_MAP_MIN_SIZE), AURORA_MAP_MAX_SIZE);

  const createTarget = function(){
    const target = new THREE.WebGLRenderTarget(MAP_SIZE, MAP_SIZE, {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      generateMipmaps: false,
      depthBuffer: false,
      stencilBuffer: false
    });
    target.texture.colorSpace = THREE.NoColorSpace;
    return target;
  };
  const targets = [createTarget(), createTarget()];

  //The curtains: three strips, one arc per channel, which the march reads with
  //mipmaps. Half floats hold the folds (under ~100km) to a few tens of metres.
  //Must match AURORA_CURTAIN_TEXELS in aurora-march.glsl.
  const AURORA_CURTAIN_TEXELS = 4096;
  const curtainTarget = new THREE.WebGLRenderTarget(AURORA_CURTAIN_TEXELS, 1, {
    count: 3,
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    generateMipmaps: true,
    depthBuffer: false,
    stencilBuffer: false
  });
  curtainTarget.textures.forEach(function(texture){
    texture.colorSpace = THREE.NoColorSpace;
  });
  const curtainMaterial = new THREE.ShaderMaterial({
    uniforms: materials.auroraCurtain.uniforms(),
    vertexShader: materials.auroraCurtain.vertexShader,
    fragmentShader: materials.auroraCurtain.fragmentShader,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
    toneMapped: false
  });
  const curtainUniforms = curtainMaterial.uniforms;

  //The aurora's clock is in seconds, wrapped every ~28 hours so the noise inputs
  //stay small. The wrap is a jump, but not one anybody will sit through.
  const AURORA_TIME_WRAP_SECONDS = 100000.0;

  //Pulsating patches (aurora-patch.glsl): a map of the ground around the observer,
  //mipmapped so a long march step averages the patches it jumps over. Must match
  //AURORA_PATCH_TEXELS in aurora-march.glsl.
  const AURORA_PATCH_TEXELS = 256;
  const patchTarget = new THREE.WebGLRenderTarget(AURORA_PATCH_TEXELS, AURORA_PATCH_TEXELS, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    generateMipmaps: true,
    depthBuffer: false,
    stencilBuffer: false
  });
  patchTarget.texture.colorSpace = THREE.NoColorSpace;
  const patchMaterial = new THREE.ShaderMaterial({
    uniforms: materials.auroraPatch.uniforms(),
    vertexShader: materials.auroraPatch.vertexShader,
    fragmentShader: materials.auroraPatch.fragmentShader,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
    toneMapped: false
  });
  const patchUniforms = patchMaterial.uniforms;
  let writeIndex = 0;

  //The map every sky pass samples. Starts as an untouched target, which WebGL
  //zero fills -- no aurora -- until the first frame has been marched.
  this.auroraMap = targets[1].texture;

  const marchMaterial = new THREE.ShaderMaterial({
    uniforms: materials.auroraMarch.uniforms(),
    vertexShader: materials.auroraMarch.vertexShader,
    fragmentShader: materials.auroraMarch.fragmentShader(atmosphereLUTLibrary.atmosphereFunctionsString),
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
    toneMapped: false
  });
  const uniforms = marchMaterial.uniforms;
  //What each emitter looks like: linear sRGB per kilorayleigh, in units of the
  //luminance of a real moonless sky (22 mag per square arcsecond, 1.712e-4 cd/m2).
  //From the CIE 1931 2 degree observer (colord's CIE1931-2deg-XYZ table) at
  //683 lm/W, with 1 R = 1e10 / (4 pi) photons per m2 per s per sr, taken to
  //linear sRGB and brought into gamut by clipping the negative channels and
  //rescaling to the true luminance, which keeps the lines saturated. One kR of
  //557.7nm comes to 1.93e-4 cd/m2.
  //  prompt -- N2+ 427.8nm, with 3 kR of the N2 first positive bands (654 to
  //            680nm) for each kR of it: the magenta of the lower fringe
  //  green  -- O(1S) 557.7nm
  //  red    -- O(1D) 630.0nm and 636.4nm, 3 to 1
  const PROMPT_EMISSION = new THREE.Vector3(0.46516, 0.0, 0.71160);
  const GREEN_EMISSION = new THREE.Vector3(0.29969, 1.48808, 0.0);
  const RED_EMISSION = new THREE.Vector3(1.17461, 0.0, 0.0);

  //The old per species tags still work, on top of the physics. A colour tag swaps
  //the line's colour for its own at the line's luminance; an intensity tag scales
  //the line by its ratio to the default below. These defaults must match
  //StarrySky.DefaultData.skyAurora in SkyAurora.js. The cutoff tags thresholded
  //the retired caustic texture and do nothing now.
  const DEFAULT_NITROGEN_INTENSITY = 4.0;
  const DEFAULT_MOLECULAR_OXYGEN_INTENSITY = 2.0;
  const DEFAULT_ATOMIC_OXYGEN_INTENSITY = 0.3;
  const BT709 = new THREE.Vector3(0.2126, 0.7152, 0.0722);
  const sRGBToLinear = function(c){
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const emission = function(physical, colorSet, color, intensity, defaultIntensity){
    const result = physical.clone();
    if(colorSet){
      const custom = new THREE.Vector3(sRGBToLinear(color.red / 255.0), sRGBToLinear(color.green / 255.0), sRGBToLinear(color.blue / 255.0));
      const customLuminance = custom.dot(BT709);
      result.copy(customLuminance > 0.0 ? custom.multiplyScalar(physical.dot(BT709) / customLuminance) : custom);
    }
    return result.multiplyScalar(intensity / defaultIntensity);
  };
  //The tags were named for the species as v1 understood them: nitrogen for the
  //pink fringe, molecular oxygen for the green (really atomic, O(1S)), and atomic
  //oxygen for the red.
  uniforms.auroraPromptEmission.value.copy(emission(PROMPT_EMISSION, auroraParameters.nitrogenColorSet, auroraParameters.nitrogenColor, auroraParameters.nitrogenIntensity, DEFAULT_NITROGEN_INTENSITY));
  uniforms.auroraGreenEmission.value.copy(emission(GREEN_EMISSION, auroraParameters.molecularOxygenColorSet, auroraParameters.molecularOxygenColor, auroraParameters.molecularOxygenIntensity, DEFAULT_MOLECULAR_OXYGEN_INTENSITY));
  uniforms.auroraRedEmission.value.copy(emission(RED_EMISSION, auroraParameters.atomicOxygenColorSet, auroraParameters.atomicOxygenColor, auroraParameters.atomicOxygenIntensity, DEFAULT_ATOMIC_OXYGEN_INTENSITY));

  uniforms.numberOfAuroraRaymarchingSteps.value = auroraParameters.raymarchSteps;
  uniforms.auroraMapTexelSize.value.set(1.0 / MAP_SIZE, 1.0 / MAP_SIZE);
  uniforms.auroraFoldMap.value = curtainTarget.textures[0];
  uniforms.auroraBrightnessMap.value = curtainTarget.textures[1];
  uniforms.auroraRayMap.value = curtainTarget.textures[2];
  uniforms.auroraPatchMap.value = patchTarget.texture;

  //Where the curtains hang. <sky-aurora> is a request for an aurora in THIS sky, so
  //the arcs are laid out overhead wherever the sky is, and the storm sets how
  //strong they are rather than where they are. Only their orientation comes from
  //the Earth: curtains run along magnetic east and west, so they are turned to the
  //observer's bearing to the geomagnetic pole of their hemisphere, taking the field
  //as a tilted dipole whose north pole (IGRF-13, 2025) sits here, geographic degrees.
  const GEOMAGNETIC_NORTH_POLE_LATITUDE = 80.7;
  const GEOMAGNETIC_NORTH_POLE_LONGITUDE = -72.7;
  const DEG_2_RAD = Math.PI / 180.0;

  //The arcs: spread across a band this many km wide, centred this far poleward of
  //the zenith, on an oval of this radius, hanging along a field that dips at the
  //angle typical of the auroral zone.
  const ARC_BAND_WIDTH = 600.0;
  const ARC_BAND_CENTRE = 100.0;
  const OVAL_RADIUS = 2500.0;
  const FIELD_DIP_DEGREES = 77.0;
  //Must match AURORA_ARC_FRACTION in aurora-march.glsl: the middle of the four arcs.
  const ARC_FRACTION_MIDDLE = 0.475;

  //What the storm does to the display, all smooth in Kp so that a weather system
  //can blend it. Brightness doubles every two Kp, from a faint quiet arc (a
  //curtain seen from below about 3kR of green at Kp 0) to an overhead display of
  //60kR and more at Kp 9, eleven times Kp 2; Kp 5 sits about where the curtains
  //were tuned before the storm existed. Harder electrons push the lower edge down
  //until the pink fringe shows; great storms add a high red; the arcs fold further,
  //spread wider and move faster.
  const stormBrightness = function(kp){return 0.2 * Math.pow(2.0, 0.5 * kp);};
  const stormEnergy = function(kp){return 0.2 + 0.7 * kp / 9.0;};
  const stormRed = function(kp){return 1.0 + kp * kp / 20.0;};
  const stormFolding = function(kp){return 0.6 + 0.8 * kp / 9.0;};
  const stormSpread = function(kp){return 0.8 + 0.6 * kp / 9.0;};
  const stormSpeed = function(kp){return 0.5 + kp / 6.0;};

  //Substorms. Every so often an arc brightens slowly (growth), then breaks up: in
  //half a minute it flares several times brighter, its rays race and its folds
  //deepen as it surges poleward (expansion), and over the next few minutes it fades
  //while pulsating patches come up across the sky (recovery). They come every 15
  //minutes on a quiet night down to every 6 in a great storm, each cycle a little
  //longer or shorter than the last, and not at all below Kp 1. The cycle runs on the
  //wall clock, capped per frame like the aurora's own clock. Set
  //skyAurora.substorms to false to hold the display steady, for a weather system
  //that would rather drive the storm itself.
  const SUBSTORM_PERIOD_QUIET = 900.0;
  const SUBSTORM_PERIOD_STORM = 360.0;
  const SUBSTORM_PERIOD_SPREAD = 0.5;       //Each cycle is 0.75 to 1.25 of the above
  const SUBSTORM_GROWTH_BRIGHTENING = 0.3;  //How far the arc brightens before it breaks
  const SUBSTORM_RISE = 15.0;               //Seconds from onset to peak
  const SUBSTORM_DECAY = 180.0;             //e-folding seconds of the fade
  const SUBSTORM_RECOVERY = [60.0, 240.0, 400.0]; //Patches start, peak, then e-fold
  //Peak brightening, on top of the storm's own. It has to be large: the tonemapper
  //squeezes a bright display, and at 3 (four times the light) a breakup read as a
  //mild swell.
  const SUBSTORM_BRIGHTENING = 6.0;
  const SUBSTORM_SPEEDUP = 3.0;
  const SUBSTORM_FOLDING = 1.0;
  const SUBSTORM_HARDENING = 0.25;          //Extra electron energy, for the pink fringe
  const SUBSTORM_SPREAD = 0.3;
  const SUBSTORM_POLEWARD_SURGE = 150.0;    //km the arcs surge poleward at the peak
  //Pulsating patch brightness against AURORA_COLUMN_KR: a faint background from
  //Kp 3 up, and most of it in recovery. A full patch is then a few kR of green.
  const PATCH_BACKGROUND = 0.025;
  const PATCH_RECOVERY = 0.15;
  const smoothstep = function(edge0, edge1, x){
    const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0.0), 1.0);
    return t * t * (3.0 - 2.0 * t);
  };
  const cycleHash = function(n){
    const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  const substormPeriod = function(kp, index){
    const base = SUBSTORM_PERIOD_QUIET + (SUBSTORM_PERIOD_STORM - SUBSTORM_PERIOD_QUIET) * kp / 9.0;
    return base * (1.0 - 0.5 * SUBSTORM_PERIOD_SPREAD + SUBSTORM_PERIOD_SPREAD * cycleHash(index));
  };
  let substormIndex = 0;
  let substormCyclePeriod = substormPeriod(auroraParameters.activity, 0);
  //Start most of the way through the first cycle, so the first breakup comes within
  //a couple of minutes of the page opening rather than a quarter of an hour.
  let substormTime = 0.8 * substormCyclePeriod;
  //Where the last cycle left off when this one began. Each cycle fades these out as
  //its own phases rise, so the turn from one cycle to the next never jumps: not at
  //the natural end of a cycle, nor when triggerSubstorm cuts one short mid growth,
  //mid breakup or mid recovery.
  const substormCarry = {growth: 0.0, expansion: 0.0, recovery: 0.0};
  const substormPhases = function(c, P, carry, out){
    const rise = smoothstep(0.0, SUBSTORM_RISE, c);
    out.growth = SUBSTORM_GROWTH_BRIGHTENING * smoothstep(0.6 * P, P, c) + carry.growth * (1.0 - rise);
    out.expansion = Math.max(rise * Math.exp(-Math.max(c - SUBSTORM_RISE, 0.0) / SUBSTORM_DECAY), carry.expansion * Math.exp(-c / SUBSTORM_DECAY));
    out.recovery = smoothstep(SUBSTORM_RECOVERY[0], SUBSTORM_RECOVERY[1], c) * Math.exp(-Math.max(c - SUBSTORM_RECOVERY[1], 0.0) / SUBSTORM_RECOVERY[2]) + carry.recovery * (1.0 - smoothstep(0.0, SUBSTORM_RECOVERY[0], c));
    return out;
  };
  const substormEnd = {growth: 0.0, expansion: 0.0, recovery: 0.0};
  let substormEndsAt = null; //Set by triggerSubstorm to cut the cycle short
  const turnSubstormCycle = function(kp){
    substormPhases(substormEndsAt !== null ? substormEndsAt : substormCyclePeriod, substormCyclePeriod, substormCarry, substormEnd);
    //Leaving the first, unseen cycle hands over only its growth (see updateSubstorm).
    const seen = substormIndex > 0 ? 1.0 : 0.0;
    substormCarry.growth = substormEnd.growth;
    substormCarry.expansion = seen * substormEnd.expansion;
    substormCarry.recovery = seen * substormEnd.recovery;
    substormEndsAt = null;
    ++substormIndex;
    substormCyclePeriod = substormPeriod(kp, substormIndex);
  };
  const substormNow = {growth: 0.0, expansion: 0.0, recovery: 0.0};
  const substorm = {growth: 0.0, expansion: 0.0, recovery: 0.0};
  const updateSubstorm = function(kp, stepSeconds){
    substormTime += stepSeconds;
    if(substormEndsAt !== null){
      substormTime = 0.0;
      turnSubstormCycle(kp);
    }
    while(substormTime >= substormCyclePeriod){
      substormTime -= substormCyclePeriod;
      turnSubstormCycle(kp);
    }
    substormPhases(substormTime, substormCyclePeriod, substormCarry, substormNow);
    const strength = auroraParameters.substorms === false ? 0.0 : smoothstep(1.0, 4.0, kp);
    //The first cycle starts part way through, so its breakup and recovery would
    //belong to a substorm from before the page opened: only its growth counts, and
    //the first patches follow the first breakup anybody actually sees.
    const seen = substormIndex > 0 ? 1.0 : 0.0;
    substorm.growth = strength * substormNow.growth;
    substorm.expansion = strength * seen * substormNow.expansion;
    substorm.recovery = strength * seen * substormNow.recovery;
  };

  //Break up now: the current cycle ends on the next frame and the expansion begins,
  //rising from wherever the display was. For a weather system, or for impatience:
  //StarrySky.skyDirectorRef.renderers.auroraRenderer.triggerSubstorm().
  this.triggerSubstorm = function(){
    substormEndsAt = substormTime;
  };

  //How much the aurora lights the scene, for LightingManager: 1 is a steady Kp 5
  //display, and it follows the storm and the substorms.
  this.ambientStrength = 0.0;

  //The aurora's own clock runs faster in a stronger storm. It is integrated one
  //frame at a time, so a change of pace never jumps the curtains; a frame step is
  //capped so a paused tab does not lurch them either.
  const AURORA_MAX_CLOCK_STEP_SECONDS = 0.25;
  let auroraClock = 0.0;
  let wallClock = 0.0;

  uniforms.auroraOvalRadius.value = OVAL_RADIUS;
  uniforms.auroraCotDip.value = 1.0 / Math.tan(FIELD_DIP_DEGREES * DEG_2_RAD);

  //Everything here is read afresh every frame -- the observer's position and
  //skyAurora.activity both -- so either can be changed while the sky runs.
  const updateAuroraPlacement = function(){
    const kp = Math.min(Math.max(auroraParameters.activity, 0.0), 9.0);
    const latitude = locationData.latitude * DEG_2_RAD;
    const longitude = locationData.longitude * DEG_2_RAD;
    const poleLatitude = GEOMAGNETIC_NORTH_POLE_LATITUDE * DEG_2_RAD;
    const poleLongitude = GEOMAGNETIC_NORTH_POLE_LONGITUDE * DEG_2_RAD;

    //Which hemisphere's pole: the sign of the geomagnetic latitude.
    const southern = Math.sin(latitude) * Math.sin(poleLatitude) + Math.cos(latitude) * Math.cos(poleLatitude) * Math.cos(longitude - poleLongitude) < 0.0;

    //Poleward is the initial great circle bearing to that pole, clockwise from
    //north. The sky frame has x SOUTH, y up and z west: the frame
    //SkyInterpolator.cpp rotates the sun and moon into (the north celestial pole
    //lands at x = -cos(latitude)), so north is -x and east is -z.
    const targetLatitude = southern ? -poleLatitude : poleLatitude;
    const targetLongitude = southern ? poleLongitude + Math.PI : poleLongitude;
    const deltaLongitude = targetLongitude - longitude;
    const bearing = Math.atan2(
      Math.sin(deltaLongitude) * Math.cos(targetLatitude),
      Math.cos(latitude) * Math.sin(targetLatitude) - Math.sin(latitude) * Math.cos(targetLatitude) * Math.cos(deltaLongitude)
    );
    uniforms.auroraPoleward.value.set(-Math.cos(bearing), -Math.sin(bearing));

    //The band of arcs overhead, widening with the storm about a fixed centre and
    //surging poleward in a substorm.
    const e = substorm.expansion;
    const bandWidth = ARC_BAND_WIDTH * stormSpread(kp) * (1.0 + SUBSTORM_SPREAD * e);
    uniforms.auroraOvalWidth.value = bandWidth;
    uniforms.auroraOvalOffset.value = ARC_BAND_CENTRE + SUBSTORM_POLEWARD_SURGE * e - ARC_FRACTION_MIDDLE * bandWidth;

    const brightness = stormBrightness(kp) * (1.0 + substorm.growth + SUBSTORM_BRIGHTENING * e);
    uniforms.auroraColumnScale.value = brightness;
    uniforms.auroraEnergy.value = Math.min(stormEnergy(kp) + SUBSTORM_HARDENING * e, 1.0);
    uniforms.auroraRedScale.value = stormRed(kp);
    curtainUniforms.auroraFoldScale.value = stormFolding(kp) * (1.0 + SUBSTORM_FOLDING * e);
    const patchScale = PATCH_BACKGROUND * smoothstep(3.0, 7.0, kp) + PATCH_RECOVERY * substorm.recovery;
    uniforms.auroraPatchScale.value = patchScale;

    self.ambientStrength = (brightness + patchScale) / stormBrightness(5.0);
    return kp;
  };

  //One quad in clip space, drawn with a bare camera whose matrices are identity.
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), marchMaterial);
  quad.frustumCulled = false;
  scene.add(quad);

  let previousTickTime = 0.0;
  let frame = 0;

  const self = this;
  let assetsNotReadyYet = true;
  this.tick = function(t){
    if(assetsNotReadyYet){
      self.firstTick(t);
      return;
    }

    //Same state juggling as the cloud map: never let an offscreen pass render
    //through the XR camera or trigger a shadow map update.
    const initialRenderTarget = renderer.getRenderTarget();
    const currentXrEnabled = renderer.xr.enabled;
    const currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;
    renderer.xr.enabled = false;
    renderer.shadowMap.autoUpdate = false;

    const frameStep = t - previousTickTime;
    const historyUsable = frame > 0 && frameStep > 0.0 && frameStep < AURORA_HISTORY_MAX_GAP_MS;
    const kp = Math.min(Math.max(auroraParameters.activity, 0.0), 9.0);
    const stepSeconds = frame > 0 && frameStep > 0.0 ? Math.min(frameStep * 0.001, AURORA_MAX_CLOCK_STEP_SECONDS) : 0.0;
    updateSubstorm(kp, stepSeconds);
    updateAuroraPlacement();
    auroraClock = (auroraClock + stepSeconds * stormSpeed(kp) * (1.0 + SUBSTORM_SPEEDUP * substorm.expansion)) % AURORA_TIME_WRAP_SECONDS;
    wallClock = (wallClock + stepSeconds) % AURORA_TIME_WRAP_SECONDS;

    //Curtains first; the march reads them.
    curtainUniforms.auroraTime.value = auroraClock;
    quad.material = curtainMaterial;
    renderer.setRenderTarget(curtainTarget);
    renderer.render(scene, camera);

    //Patches blink on the wall clock: pulsation does not quicken with the storm.
    if(uniforms.auroraPatchScale.value > 0.0){
      patchUniforms.auroraPatchTime.value = wallClock;
      quad.material = patchMaterial;
      renderer.setRenderTarget(patchTarget);
      renderer.render(scene, camera);
    }

    uniforms.auroraJitter.value.copy(jitterSequence[frame % HALTON_LENGTH]);
    uniforms.auroraFrame.value = frame % 4096;
    uniforms.auroraHistoryBlend.value = historyUsable ? AURORA_HISTORY_BLEND : 1.0;
    uniforms.auroraHistoryMap.value = targets[1 - writeIndex].texture;

    quad.material = marchMaterial;
    renderer.setRenderTarget(targets[writeIndex]);
    renderer.render(scene, camera);

    self.auroraMap = targets[writeIndex].texture;
    writeIndex = 1 - writeIndex;

    previousTickTime = t;
    ++frame;

    renderer.xr.enabled = currentXrEnabled;
    renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;
    renderer.setRenderTarget(initialRenderTarget);
  };

  this.firstTick = function(t){
    if(!assetManager.hasLoadedImages){
      return;
    }

    //One fixed tile, walked through time by the golden ratio in the march.
    uniforms.blueNoiseTexture.value = assetManager.images.blueNoiseImages[0];
    //A live reference into the sky state, for the sunlit tops.
    uniforms.auroraSunDirection.value = skyDirector.skyState.sun.position;

    assetsNotReadyYet = false;
    self.tick(t);
  };
};

StarrySky.Renderers.AtmosphereRenderer = function(skyDirector){
  this.skyDirector = skyDirector;
  this.geometry = new THREE.IcosahedronGeometry(5000.0, 4);

  //Create our material late
  const assetManager = skyDirector.assetManager;
  const atmosphericParameters = assetManager.data.skyAtmosphericParameters;
  const skyState = skyDirector.skyState;
  this.atmosphereMaterial = new THREE.ShaderMaterial({
    uniforms: JSON.parse(JSON.stringify(StarrySky.Materials.Atmosphere.atmosphereShader.uniforms(
      false, //sun pass
      false, //moon pass
      false, //metering pass
      assetManager.data.skyAurora.auroraEnabled,  //aurora enabled
      assetManager.data.skyCloud.cloudsEnabled,  //clouds enabled
      assetManager.data.skyMilkyWay.milkyWayEnabled,  //milky way enabled
      assetManager.data.skyHalos.halosEnabled  //halos enabled
    ))),
    side: THREE.BackSide,
    blending: THREE.NormalBlending,
    transparent: false,
    vertexShader: StarrySky.Materials.Atmosphere.atmosphereShader.vertexShader,
    fragmentShader: StarrySky.Materials.Atmosphere.atmosphereShader.fragmentShader(
      atmosphericParameters.mieDirectionalG,
      skyDirector.atmosphereLUTLibrary.scatteringTextureWidth,
      skyDirector.atmosphereLUTLibrary.scatteringTextureHeight,
      skyDirector.atmosphereLUTLibrary.scatteringTexturePackingWidth,
      skyDirector.atmosphereLUTLibrary.scatteringTexturePackingHeight,
      skyDirector.atmosphereLUTLibrary.atmosphereFunctionsString,
      false, //sun pass
      false, //moon pass
      false, //metering pass
      assetManager.data.skyAurora.auroraEnabled,  //aurora enabled
      assetManager.data.skyCloud.cloudsEnabled,  //clouds enabled
      assetManager.data.skyMilkyWay.milkyWayEnabled,  //milky way enabled
      assetManager.data.skyHalos.halosEnabled ? assetManager.data.skyHalos.atlas : false  //halo atlas layout
    )
  });
  this.atmosphereMaterial.uniforms.rayleighInscatteringSum.value = skyDirector.atmosphereLUTLibrary.rayleighScatteringSum;
  this.atmosphereMaterial.uniforms.mieInscatteringSum.value = skyDirector.atmosphereLUTLibrary.mieScatteringSum;
  this.atmosphereMaterial.uniforms.transmittance.value = skyDirector.atmosphereLUTLibrary.transmittance;

  //The uniforms went through a JSON clone above, which leaves a plain {x, y, z} where a
  //Vector3 was, so give the halo gains back real vectors to write into every frame.
  if(assetManager.data.skyHalos.halosEnabled){
    this.atmosphereMaterial.uniforms.sunHaloGains.value = new THREE.Vector3();
    this.atmosphereMaterial.uniforms.moonHaloGains.value = new THREE.Vector3();
  }

  if(assetManager.data.skyMilkyWay.milkyWayEnabled){
    this.atmosphereMaterial.uniforms.milkyWayIntensity.value = assetManager.data.skyMilkyWay.milkyWayIntensity;
  }

  if(assetManager.hasLoadedImages){
    this.atmosphereMaterial.uniforms.starColorMap.value = assetManager.images.starImages.starColorMap;

    if(assetManager.data.skyMilkyWay.milkyWayEnabled){
      this.atmosphereMaterial.uniforms.milkyWayEmissionMap.value = assetManager.images.milkyWayImages.milkyWayEmissionMap;
      this.atmosphereMaterial.uniforms.milkyWayAbsorptionMap.value = assetManager.images.milkyWayImages.milkyWayAbsorptionMap;
    }
  }

  //Attach the material to our geometry
  this.skyMesh = new THREE.Mesh(this.geometry, this.atmosphereMaterial);
  this.skyMesh.castShadow = false;
  this.skyMesh.receiveShadow = false;
  this.skyMesh.fog = false;

  const self = this;
  let assetsNotReadyYet = true;
  this.tick = function(t){
    if(assetsNotReadyYet){
      this.firstTick(t);
      return true;
    }

    const cameraPosition = skyDirector.camera.position;
    const uniforms = self.atmosphereMaterial.uniforms;
    const skyState = skyDirector.skyState;
    const skyMesh = self.skyMesh;
    skyMesh.position.copy(skyDirector.globalCameraPosition);

    //Update the uniforms so that we can see where we are on this sky.
    uniforms.sunHorizonFade.value = skyState.sun.horizonFade;
    uniforms.moonHorizonFade.value = skyState.moon.horizonFade;
    uniforms.uTime.value = t;
    uniforms.localSiderealTime.value = skyState.LSRT;
    uniforms.starsExposure.value = skyDirector.exposureVariables.starsExposure;
    uniforms.scatteringSunIntensity.value = skyState.sun.intensity * atmosphericParameters.solarIntensity / 1367.0;
    // The Schneegans Eclipse-Shadow LuT is physically calibrated: at full
    // moon the LuT returns ~(1, 1, 1), in deep umbra it returns ~(0.001, 0, 0)
    // -- already 1000x dimmer matching real lunar-eclipse photometry. So
    // moonLightColor (= the integrated LuT sample) carries the brightness
    // modulation on its own; no extra magnitude attenuation needed here.
    uniforms.scatteringMoonIntensity.value = skyState.moon.intensity * atmosphericParameters.lunarMaxIntensity / 29.0;
    uniforms.blueNoiseTexture.value = assetManager.images.blueNoiseImages[skyDirector.randomBlueNoiseTexture];

    //The halo tags can be changed while the sky runs, so the gains are rebuilt every frame.
    //The ice cloud amount scales every halo: no ice in the sky, nothing to turn the light.
    const haloData = assetManager.data.skyHalos;
    if(haloData.halosEnabled){
      const haloScale = haloData.radianceScale * haloData.intensity * haloData.iceCloud;
      const crystals = StarrySky.HaloCrystals.resolve(haloData);
      uniforms.sunHaloGains.value.set(crystals.sun[0], crystals.sun[1], crystals.sun[2]).multiplyScalar(haloScale * haloData.sunIntensity);
      uniforms.moonHaloGains.value.set(crystals.moon[0], crystals.moon[1], crystals.moon[2]).multiplyScalar(haloScale * haloData.moonIntensity);

      //The sun and moon quads re-render the sky, so they draw the halos too, or they would
      //paint a halo-less patch over the one behind them. They share this frame's values.
      const quadMaterials = [skyDirector.renderers.sunRenderer?.baseSunMaterial, skyDirector.renderers.moonRenderer?.moonMaterial];
      for(let i = 0; i < quadMaterials.length; ++i){
        const quadUniforms = quadMaterials[i]?.uniforms;
        if(quadUniforms?.haloMaps !== undefined){
          quadUniforms.haloMaps.value = uniforms.haloMaps.value;
          quadUniforms.sunHaloGains.value = uniforms.sunHaloGains.value;
          quadUniforms.moonHaloGains.value = uniforms.moonHaloGains.value;
        }
      }
    }

    //CloudRenderer and AuroraRenderer tick first and ping-pong their targets, so
    //take this frame's maps.
    if(assetManager.data.skyCloud.cloudsEnabled){
      uniforms.cloudMap.value = skyDirector.renderers.cloudRenderer.cloudMap;
    }
    if(assetManager.data.skyAurora.auroraEnabled){
      uniforms.auroraMap.value = skyDirector.renderers.auroraRenderer.auroraMap;
    }
  }

  //Upon completion, this method self destructs
  this.firstTick = function(t){
    const uniforms = self.atmosphereMaterial.uniforms;

    //Connect up our reference values
    uniforms.sunPosition.value = skyState.sun.position;
    uniforms.moonPosition.value = skyState.moon.position;

    uniforms.mercuryPosition.value = skyState.mercury.position;
    uniforms.venusPosition.value = skyState.venus.position;
    uniforms.marsPosition.value = skyState.mars.position;
    uniforms.jupiterPosition.value = skyState.jupiter.position;
    uniforms.saturnPosition.value = skyState.saturn.position;

    uniforms.mercuryBrightness.value = skyState.mercury.intensity;
    uniforms.venusBrightness.value = skyState.venus.intensity;
    uniforms.marsBrightness.value = skyState.mars.intensity;
    uniforms.jupiterBrightness.value = skyState.jupiter.intensity;
    uniforms.saturnBrightness.value = skyState.saturn.intensity;
    uniforms.moonLightColor.value = skyState.moon.lightingModifier;

    //Connect up our images once they have all finished loading
    if(assetManager.hasLoadedImages){
      uniforms.starHashCubemap.value = assetManager.images.starImages.starHashCubemap;
      uniforms.starData.value = skyDirector.stellarLUTLibrary.starDataArray;
      if(assetManager.data.skyHalos.halosEnabled){
        uniforms.haloMaps.value = assetManager.images.haloImages.haloMaps;
      }
      uniforms.latitude.value = assetManager.data.skyLocationData.latitude * (Math.PI / 180.0);
      uniforms.cameraHeight.value = assetManager.data.skyAtmosphericParameters.cameraHeight;

      assetsNotReadyYet = false;

      //Proceed with the first tick
      self.tick(t);

      skyDirector.scene.add(self.skyMesh);

      //Delete this method when done
			delete this.firstTick;
    }
  }
}

StarrySky.Renderers.SunRenderer = function(skyDirector){
	const renderer = skyDirector.renderer;
	const assetManager = skyDirector.assetManager;
	const atmosphereLUTLibrary = skyDirector.atmosphereLUTLibrary;
	const atmosphericParameters = assetManager.data.skyAtmosphericParameters;
	const skyState = skyDirector.skyState;
	//Sized by SkyDirector from the sun's angular diameter and the camera FOV, so that a
	//sun blown up to a cinematic size gets a texture to match instead of a stretched 256.
	const RENDER_TARGET_SIZE = skyDirector.sunRendererSize;
  const RADIUS_OF_SKY = 5000.0;
  const DEG_2_RAD = 0.017453292519943295769236907684886;
  const moonAngularRadiusInRadians = atmosphericParameters.moonAngularDiameter * DEG_2_RAD * 0.5;
  const baseRadiusOfTheMoon = Math.sin(moonAngularRadiusInRadians)
	this.sunAngularRadiusInRadians = atmosphericParameters.sunAngularDiameter * DEG_2_RAD * 0.5;
  const radiusOfSunPlane = RADIUS_OF_SKY * Math.sin(this.sunAngularRadiusInRadians) * 2.0;
  const diameterOfSunPlane = 4.0 * radiusOfSunPlane;

	//Setup external methods
	const self = this;
	StarrySky.Methods.getSunRadius = function(){
		return self.sunAngularRadiusInRadians;
	};

	StarrySky.Methods.getSunPosition = function(){
		return skyState.sun.position;
	};

	StarrySky.Methods.getIsDominantLightSun = function(){
		const sunRadius = Math.sin(self.sunAngularRadiusInRadians * skyState.sun.scale);
    return skyState.sun.position.y >= -sunRadius;
	};

	//All of this eventually gets drawn out to a single quad
  this.geometry = new THREE.PlaneGeometry(diameterOfSunPlane, diameterOfSunPlane, 1);

	//Prepare our scene and render target object
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	const outputRenderTarget = new THREE.WebGLRenderTarget(RENDER_TARGET_SIZE, RENDER_TARGET_SIZE);
  //The target is deliberately supersampled against the screen, so it is minified on the
  //way out and needs the mip chain and anisotropy to resolve cleanly -- the quad is
  //rolled by the parallactic angle, which is exactly the off axis case anisotropic
  //filtering exists for.
  outputRenderTarget.texture.minFilter = THREE.LinearMipmapLinearFilter;
  outputRenderTarget.texture.magFilter = THREE.LinearFilter;
  outputRenderTarget.texture.format = THREE.RGBAFormat;
  outputRenderTarget.texture.type = THREE.FloatType;
  outputRenderTarget.texture.generateMipmaps = true;
  outputRenderTarget.texture.anisotropy = 4;
  //No MSAA here -- see the note in MoonRenderer. A full target quad has no primitive
  //edges to antialias, so the samples were pure cost.
  outputRenderTarget.samples = 0;
	const composer = new THREE.EffectComposer(renderer, outputRenderTarget);
	composer.renderToScreen = false;

	const baseSunMaterial = new THREE.ShaderMaterial({
    uniforms: JSON.parse(JSON.stringify(StarrySky.Materials.Atmosphere.atmosphereShader.uniforms(
      true, //sun pass
      false, //moon pass
      false, //metering pass
      false,  //aurora enabled
      assetManager.data.skyCloud.cloudsEnabled,  //clouds enabled
      false,  //milky way enabled
      assetManager.data.skyHalos.halosEnabled  //halos enabled
    ))),
    vertexShader: StarrySky.Materials.Sun.baseSunPartial.vertexShader,
    fragmentShader: StarrySky.Materials.Atmosphere.atmosphereShader.fragmentShader(
      atmosphericParameters.mieDirectionalG,
      atmosphereLUTLibrary.scatteringTextureWidth,
      atmosphereLUTLibrary.scatteringTextureHeight,
      atmosphereLUTLibrary.scatteringTexturePackingWidth,
      atmosphereLUTLibrary.scatteringTexturePackingHeight,
      atmosphereLUTLibrary.atmosphereFunctionsString,
      StarrySky.Materials.Sun.baseSunPartial.fragmentShader(this.sunAngularRadiusInRadians),
      false, //Moon Code
      false, //Metering Code
      false, //aurora enabled
			assetManager.data.skyCloud.cloudsEnabled,  //clouds enabled
      false, //milky way enabled
      assetManager.data.skyHalos.halosEnabled ? assetManager.data.skyHalos.atlas : false  //halo atlas layout
    ),
  });
  this.baseSunMaterial = baseSunMaterial;
  baseSunMaterial.uniforms.radiusOfSunPlane.value = radiusOfSunPlane;
  baseSunMaterial.uniforms.rayleighInscatteringSum.value = atmosphereLUTLibrary.rayleighScatteringSum;
  baseSunMaterial.uniforms.mieInscatteringSum.value = atmosphereLUTLibrary.mieScatteringSum;
  baseSunMaterial.uniforms.transmittance.value = atmosphereLUTLibrary.transmittance;
	baseSunMaterial.uniforms.cameraPosition.value = new THREE.Vector3(0.0);
  baseSunMaterial.defines.resolution = 'vec2( ' + RENDER_TARGET_SIZE + ', ' + RENDER_TARGET_SIZE + " )";
	const renderBufferMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    baseSunMaterial
  );
  scene.add(renderBufferMesh);

	const renderPass = new THREE.RenderPass(scene, camera);
	composer.addPass(renderPass);
	const sunBloomDataRef = assetManager.data.skyLighting.sunBloom;
  if(sunBloomDataRef.bloomEnabled){
    this.bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(RENDER_TARGET_SIZE, RENDER_TARGET_SIZE), 1.5, 0.4, 0.85);
		this.bloomPass.exposure = sunBloomDataRef.exposure;
    this.bloomPass.threshold = sunBloomDataRef.threshold;
    this.bloomPass.strength = sunBloomDataRef.strength;
    this.bloomPass.radius = sunBloomDataRef.radius;
    //Hot-edged bloom: mip weights fall off roughly geometrically (a tight, bright
    //glow with a quickly fading halo rather than a flat haze), and the tint
    //saturates fast, going white core -> yellow -> orange -> deep orange. Each
    //wider mip is multiplied by its own tint.
    this.bloomPass.bloomFactors = [1.0, 0.55, 0.3, 0.16, 0.08];
    //Bloom is a small, constant fraction of the sun's radiance (glare). It is always there,
    //but a bright daytime sky masks it; as the sky dims (eclipse, dusk) it shows through.
    //So we keep the strength low and unclamped (maxEnergy is left off) and let the sky do the work.
    //These are the sunset (fully warm) tints; the live tints are blended from white
    //towards them each frame by how low the sun is, so the halo hugging a bright
    //midday disc doesn't read as an orange ring.
    this.warmBloomTints = [
      new THREE.Vector3(1.0, 1.0, 1.0),
      new THREE.Vector3(1.0, 0.92, 0.75),
      new THREE.Vector3(1.0, 0.76, 0.48),
      new THREE.Vector3(1.0, 0.58, 0.28),
      new THREE.Vector3(1.0, 0.45, 0.15)
    ];
    this.bloomPass.bloomTintColors = this.warmBloomTints.map(function(tint){return tint.clone();});
    composer.addPass(this.bloomPass);
  }

	//Attach the material to our geometry
	const outputMaterial = new THREE.ShaderMaterial({
    uniforms: JSON.parse(JSON.stringify(StarrySky.Materials.Postprocessing.moonAndSunOutput.uniforms)),
    vertexShader: StarrySky.Materials.Postprocessing.moonAndSunOutput.vertexShader,
    fragmentShader: StarrySky.Materials.Postprocessing.moonAndSunOutput.fragmentShader
  });
	outputMaterial.defines.resolution = 'vec2( ' + RENDER_TARGET_SIZE + ', ' + RENDER_TARGET_SIZE + " )";
	outputMaterial.defines.HDR_INPUT = '';
	outputMaterial.defines.SUN_ADDITIVE = '';
	//Add the sun's light to the sky: out = sky + src.rgb (premultiplied)
	outputMaterial.blending = THREE.CustomBlending;
	outputMaterial.blendEquation = THREE.AddEquation;
	outputMaterial.blendSrc = THREE.OneFactor;
	outputMaterial.blendDst = THREE.OneFactor;
	outputMaterial.blendSrcAlpha = THREE.OneFactor;
	outputMaterial.blendDstAlpha = THREE.OneFactor;
  this.sunMesh = new THREE.Mesh(this.geometry, outputMaterial);
  outputMaterial.castShadow = false;
  outputMaterial.fog = false;
	outputMaterial.side = THREE.FrontSide;
	outputMaterial.dithering = false;
	outputMaterial.toneMapped = false;
	outputMaterial.transparent = true;
	baseSunMaterial.uniforms.worldMatrix.value = this.sunMesh.matrixWorld;

	let assetsNotReadyYet = true;
  this.tick = function(t){
		if(assetsNotReadyYet){
			this.firstTick(t);
			return true;
		}

		//Using guidance from https://github.com/mrdoob/three.js/issues/18746#issuecomment-591441598
		const initialRenderTarget = renderer.getRenderTarget();
		const currentXrEnabled = renderer.xr.enabled;
		const currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;
		renderer.xr.enabled = false;
		renderer.shadowMap.autoUpdate = false;

    //Update the position of our mesh
    const cameraPosition = skyDirector.globalCameraPosition;
    const quadOffset = skyDirector.skyState.sun.quadOffset;
		baseSunMaterial.uniforms.cameraPosition.value.copy(cameraPosition);
    self.sunMesh.position.set(quadOffset.x, quadOffset.y, quadOffset.z).add(cameraPosition);
    self.sunMesh.lookAt(cameraPosition.x, cameraPosition.y, cameraPosition.z); //Use the basic look-at function to always have this plane face the camera.
    self.sunMesh.updateMatrix();
    self.sunMesh.updateMatrixWorld();

    //Update our shader material
		const blueNoiseTextureRef = assetManager.images.blueNoiseImages[skyDirector.randomBlueNoiseTexture];
		baseSunMaterial.uniforms.blueNoiseTexture.value = blueNoiseTextureRef;
    baseSunMaterial.uniforms.moonHorizonFade.value = skyState.moon.horizonFade;
    baseSunMaterial.uniforms.sunHorizonFade.value = skyState.sun.horizonFade;
    baseSunMaterial.uniforms.uTime.value = t;
    baseSunMaterial.uniforms.scatteringSunIntensity.value = skyState.sun.intensity * atmosphericParameters.solarIntensity / 1367.0;
    // Schneegans LuT carries the brightness modulation; no extra attenuation.
    baseSunMaterial.uniforms.scatteringMoonIntensity.value = skyState.moon.intensity * atmosphericParameters.lunarMaxIntensity / 29.0;
    baseSunMaterial.uniforms.localSiderealTime.value = skyState.LSRT;
    baseSunMaterial.uniforms.moonRadius.value = skyState.moon.scale * baseRadiusOfTheMoon;

		if(assetManager.data.skyCloud.cloudsEnabled){
      baseSunMaterial.uniforms.cloudMap.value = skyDirector.renderers.cloudRenderer.cloudMap;
    }

    //Sun bloom: lower threshold near horizon (sun dimmer due to extinction ->
    //easier to exceed -> bigger bloom at sunset). Range: half threshold at the
    //horizon, full threshold at zenith.
    if(sunBloomDataRef.bloomEnabled){
      this.bloomPass.skipRender = skyState.sun.horizonFade <= 0.0;
      const sunWarmth = 1.0 - THREE.MathUtils.smoothstep(skyState.sun.position.y, 0.05, 1.25);
      for(let i = 0; i < this.warmBloomTints.length; ++i){
        this.bloomPass.bloomTintColors[i].set(1.0, 1.0, 1.0).lerp(this.warmBloomTints[i], sunWarmth);
      }
      this.bloomPass.threshold = sunBloomDataRef.threshold * (0.5 + 0.5 * skyState.sun.horizonFade);
    }

    //Run our float shaders shaders
		composer.render();
		outputMaterial.uniforms.blueNoiseTexture.value = blueNoiseTextureRef;
	  outputMaterial.uniforms.outputImage.value = composer.readBuffer.texture;
	  outputMaterial.uniforms.uTime.value = t;

		//Clean up shadows and XR stuff
	  renderer.xr.enabled = currentXrEnabled;
	  renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;
	  renderer.setRenderTarget(initialRenderTarget);
  }

  //Upon completion, this method self destructs
  this.firstTick = function(t){
    baseSunMaterial.uniforms.sunPosition.value = skyState.sun.position;
    baseSunMaterial.uniforms.moonPosition.value = skyState.moon.position;
    baseSunMaterial.uniforms.moonLightColor.value = skyState.moon.lightingModifier;

    //Connect up our images once they have all finished loading
		if(assetManager.hasLoadedImages){
			//Update sky parameters
			const blueNoiseTextureRef = assetManager.images.blueNoiseImages[skyDirector.randomBlueNoiseTexture];
	    baseSunMaterial.uniforms.blueNoiseTexture.value = blueNoiseTextureRef;
			baseSunMaterial.uniforms.latitude.value = assetManager.data.skyLocationData.latitude * (Math.PI / 180.0);
			baseSunMaterial.uniforms.cameraHeight.value = atmosphericParameters.cameraHeight;

	    //Image of the solar corona for our solar ecclipse
	    baseSunMaterial.uniforms.solarEclipseMap.value = assetManager.images.solarEclipseImage;

			assetsNotReadyYet = false;

			//Proceed with the first tick
      self.tick(t);

			skyDirector.scene.add(self.sunMesh);

			//Delete this method when done
			delete this.firstTick;
		}
  }
}

StarrySky.Renderers.MoonRenderer = function(skyDirector){
  this.parallacticAxis = new THREE.Vector3();
  const renderer = skyDirector.renderer;
	const assetManager = skyDirector.assetManager;
	const atmosphereLUTLibrary = skyDirector.atmosphereLUTLibrary;
	const skyState = skyDirector.skyState;
  //Sized by SkyDirector from the moon's angular diameter and the camera FOV, so that a
  //moon blown up to a cinematic size gets a texture to match instead of a stretched 512.
  const RENDER_TARGET_SIZE = skyDirector.moonRendererSize;
  const RADIUS_OF_SKY = 5000.0;
  const DEG_2_RAD = 0.017453292519943295769236907684886;
  const sunAngularRadiusInRadians = assetManager.data.skyAtmosphericParameters.sunAngularDiameter * DEG_2_RAD * 0.5;
  this.moonAngularRadiusInRadians = assetManager.data.skyAtmosphericParameters.moonAngularDiameter * DEG_2_RAD * 0.5;
  const radiusOfMoonPlane = RADIUS_OF_SKY * Math.sin(this.moonAngularRadiusInRadians) * 2.0;
  const diameterOfMoonPlane = 4.0 * radiusOfMoonPlane;
  const blinkOutDistance = Math.SQRT2 * diameterOfMoonPlane;

  //All of this eventually gets drawn out to a single quad
  this.geometry = new THREE.PlaneGeometry(diameterOfMoonPlane, diameterOfMoonPlane, 1);

  //Prepare our scene and render target object
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const outputRenderTarget = new THREE.WebGLRenderTarget(RENDER_TARGET_SIZE, RENDER_TARGET_SIZE);
  //The target is deliberately supersampled against the screen, so it is minified on the
  //way out and needs the mip chain and anisotropy to resolve cleanly -- the quad is
  //rolled by the parallactic angle, which is exactly the off axis case anisotropic
  //filtering exists for.
  outputRenderTarget.texture.minFilter = THREE.LinearMipmapLinearFilter;
  outputRenderTarget.texture.magFilter = THREE.LinearFilter;
  outputRenderTarget.texture.format = THREE.RGBAFormat;
  outputRenderTarget.texture.type = THREE.FloatType;
  outputRenderTarget.texture.generateMipmaps = true;
  outputRenderTarget.texture.anisotropy = 4;
  //No MSAA here. The only thing drawn into this target is a quad that covers the target
  //exactly, so there are no primitive edges for multisampling to find -- it just multiplied
  //the cost of every texel. The moon's limb is a texture alpha edge, and resolution is what
  //sharpens that.
  outputRenderTarget.samples = 0;
  const composer = new THREE.EffectComposer(renderer, outputRenderTarget);
  composer.renderToScreen = false;

  const self = this;
	StarrySky.Methods.getMoonRadius = function(){
		return self.moonAngularRadiusInRadians;
	};

	StarrySky.Methods.getMoonPosition = function(){
		return skyState.moon.position;
	};

  const atmosphericParameters = assetManager.data.skyAtmosphericParameters;
  const moonMaterial = new THREE.ShaderMaterial({
    uniforms: JSON.parse(JSON.stringify(StarrySky.Materials.Atmosphere.atmosphereShader.uniforms(
      false,
      true,
      false,
      assetManager.data.skyAurora.auroraEnabled,
      assetManager.data.skyCloud.cloudsEnabled,
      assetManager.data.skyMilkyWay.milkyWayEnabled,
      assetManager.data.skyHalos.halosEnabled
    ))),
    vertexShader: StarrySky.Materials.Moon.baseMoonPartial.vertexShader,
    fragmentShader: StarrySky.Materials.Atmosphere.atmosphereShader.fragmentShader(
      atmosphericParameters.mieDirectionalG,
      atmosphereLUTLibrary.scatteringTextureWidth,
      atmosphereLUTLibrary.scatteringTextureHeight,
      atmosphereLUTLibrary.scatteringTexturePackingWidth,
      atmosphereLUTLibrary.scatteringTexturePackingHeight,
      atmosphereLUTLibrary.atmosphereFunctionsString,
      false, //Sun Code
      StarrySky.Materials.Moon.baseMoonPartial.fragmentShader(this.moonAngularRadiusInRadians),
      false, //Metering Code
      assetManager.data.skyAurora.auroraEnabled, //aurora enabled
      assetManager.data.skyCloud.cloudsEnabled,  //clouds enabled
      assetManager.data.skyMilkyWay.milkyWayEnabled,  //milky way enabled
      assetManager.data.skyHalos.halosEnabled ? assetManager.data.skyHalos.atlas : false  //halo atlas layout
    )
  });

  if(assetManager.data.skyMilkyWay.milkyWayEnabled){
    moonMaterial.uniforms.milkyWayIntensity.value = assetManager.data.skyMilkyWay.milkyWayIntensity;
  }

  //Attach the material to our geometry
  moonMaterial.uniforms.radiusOfMoonPlane.value = radiusOfMoonPlane;
  moonMaterial.uniforms.rayleighInscatteringSum.value = atmosphereLUTLibrary.rayleighScatteringSum;
  moonMaterial.uniforms.mieInscatteringSum.value = atmosphereLUTLibrary.mieScatteringSum;
  moonMaterial.uniforms.transmittance.value = atmosphereLUTLibrary.transmittance;
  moonMaterial.uniforms.sunRadius.value = sunAngularRadiusInRadians;
  moonMaterial.uniforms.cameraPosition.value = new THREE.Vector3();
  moonMaterial.defines.resolution = 'vec2( ' + RENDER_TARGET_SIZE + ', ' + RENDER_TARGET_SIZE + " )";
  this.moonMaterial = moonMaterial;
  const renderTargetGeometry = new THREE.PlaneGeometry(2, 2);
  THREE.BufferGeometryUtils.computeTangents(renderTargetGeometry);
  const renderBufferMesh = new THREE.Mesh(
    renderTargetGeometry,
    moonMaterial
  );
  scene.add(renderBufferMesh);

  //If our images have finished loading, update our uniforms
  if(assetManager.hasLoadedImages){
    moonMaterial.uniforms.moonMaps.value = assetManager.images.moonImages.moonMaps;

    moonMaterial.uniforms.starColorMap.value = assetManager.images.starImages.starColorMap;
    if(assetManager.images.eclipseShadowLUTImage){
      moonMaterial.uniforms.eclipseShadowLUT.value = assetManager.images.eclipseShadowLUTImage;
    }

    if(assetManager.data.skyMilkyWay.milkyWayEnabled){
      moonMaterial.uniforms.milkyWayEmissionMap.value = assetManager.images.milkyWayImages.milkyWayEmissionMap;
      moonMaterial.uniforms.milkyWayAbsorptionMap.value = assetManager.images.milkyWayImages.milkyWayAbsorptionMap;
    }
  }

  const renderPass = new THREE.RenderPass(scene, camera);
  composer.addPass(renderPass);
  const moonBloomDataRef = assetManager.data.skyLighting.moonBloom;
  if(moonBloomDataRef.bloomEnabled){
    this.bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(RENDER_TARGET_SIZE, RENDER_TARGET_SIZE), 1.5, 0.4, 0.85);
    this.bloomPass.exposure = moonBloomDataRef.exposure;
    this.bloomPass.threshold = moonBloomDataRef.threshold;
    this.bloomPass.strength = moonBloomDataRef.strength;
    this.bloomPass.radius = moonBloomDataRef.radius;
    composer.addPass(this.bloomPass);
  }

  //Attach the material to our geometry
	const outputMaterial = new THREE.ShaderMaterial({
    uniforms: JSON.parse(JSON.stringify(StarrySky.Materials.Postprocessing.moonAndSunOutput.uniforms)),
    vertexShader: StarrySky.Materials.Postprocessing.moonAndSunOutput.vertexShader,
    fragmentShader: StarrySky.Materials.Postprocessing.moonAndSunOutput.fragmentShader
  });
	outputMaterial.defines.resolution = 'vec2( ' + RENDER_TARGET_SIZE + ', ' + RENDER_TARGET_SIZE + " )";
	outputMaterial.defines.HDR_INPUT = '';
  this.moonMesh = new THREE.Mesh(this.geometry, outputMaterial);
  outputMaterial.castShadow = false;
  outputMaterial.fog = false;
	outputMaterial.side = THREE.FrontSide;
	outputMaterial.dithering = false;
	outputMaterial.toneMapped = false;
	outputMaterial.transparent = true;
	moonMaterial.uniforms.worldMatrix.value = this.moonMesh.matrixWorld;

  let assetsNotReadyYet = true;
  this.tick = function(t){
    if(assetsNotReadyYet){
      this.firstTick(t);
      return true;
    }

    //Using guidance from https://github.com/mrdoob/three.js/issues/18746#issuecomment-591441598
    const initialRenderTarget = renderer.getRenderTarget();
    const currentXrEnabled = renderer.xr.enabled;
    const currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;
    renderer.xr.enabled = false;
    renderer.shadowMap.autoUpdate = false;

    const distanceFromSunToMoon = skyState.sun.position.distanceTo(skyState.moon.position) * RADIUS_OF_SKY;
    if(distanceFromSunToMoon < blinkOutDistance && self.moonMesh.visible){
      self.moonMesh.visible = false;
    }
    else if(distanceFromSunToMoon >= blinkOutDistance && !self.moonMesh.visible){
      self.moonMesh.visible = true;
    }

    //Update the position of our mesh
    const cameraPosition = skyDirector.globalCameraPosition;
    const quadOffset = skyState.moon.quadOffset;
    moonMaterial.uniforms.cameraPosition.value.copy(cameraPosition);
    self.moonMesh.position.set(quadOffset.x, quadOffset.y, quadOffset.z).add(cameraPosition);
    self.parallacticAxis.copy(quadOffset).normalize();
    self.moonMesh.lookAt(cameraPosition); //Use the basic look-at function to always have this plane face the camera.
    self.moonMesh.rotateOnWorldAxis(self.parallacticAxis, -skyState.moon.parallacticAngle); //And rotate the mesh by the parallactic angle.
    self.moonMesh.updateMatrix();
    self.moonMesh.updateMatrixWorld(true);

    //Update our shader material
    moonMaterial.uniforms.moonHorizonFade.value = skyState.moon.horizonFade;
    moonMaterial.uniforms.sunHorizonFade.value = skyState.sun.horizonFade;
    moonMaterial.uniforms.uTime.value = t;
    moonMaterial.uniforms.localSiderealTime.value = skyDirector.skyState.LSRT;
    moonMaterial.uniforms.scatteringSunIntensity.value = skyState.sun.intensity * atmosphericParameters.solarIntensity / 1367.0;
    // Schneegans LuT carries the brightness modulation; no extra attenuation.
    moonMaterial.uniforms.scatteringMoonIntensity.value = skyState.moon.intensity * atmosphericParameters.lunarMaxIntensity / 29.0;
    moonMaterial.uniforms.starsExposure.value = skyDirector.exposureVariables.starsExposure;
    moonMaterial.uniforms.moonExposure.value = skyDirector.exposureVariables.moonExposure;
    moonMaterial.uniforms.distanceToEarthsShadowSquared.value = skyState.moon.distanceToEarthsShadowSquared;
    moonMaterial.uniforms.oneOverNormalizedLunarDiameter.value = skyState.moon.oneOverNormalizedLunarDiameter;
    moonMaterial.uniforms.earthshineIntensity.value = skyState.moon.earthshineIntensity;
    const blueNoiseTextureRef = assetManager.images.blueNoiseImages[skyDirector.randomBlueNoiseTexture];
    moonMaterial.uniforms.blueNoiseTexture.value = blueNoiseTextureRef;

    if(assetManager.data.skyCloud.cloudsEnabled){
      moonMaterial.uniforms.cloudMap.value = skyDirector.renderers.cloudRenderer.cloudMap;
    }
    if(assetManager.data.skyAurora.auroraEnabled){
      moonMaterial.uniforms.auroraMap.value = skyDirector.renderers.auroraRenderer.auroraMap;
    }

    //Update our bloom threshold so we don't bloom the moon during the day
    if(moonBloomDataRef.bloomEnabled){
      this.bloomPass.skipRender = skyState.moon.horizonFade <= 0.0;
      this.bloomPass.threshold = 1.5 - 0.65 * Math.max(skyDirector.exposureVariables.starsExposure, 0.0) / 3.4;
    }

    //Run our float shaders shaders
    composer.render();
    outputMaterial.uniforms.blueNoiseTexture.value = blueNoiseTextureRef;
    outputMaterial.uniforms.outputImage.value = composer.readBuffer.texture;
    outputMaterial.uniforms.uTime.value = t;

    //Clean up shadows and XR stuff
    renderer.xr.enabled = currentXrEnabled;
    renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;
    renderer.setRenderTarget(initialRenderTarget);
  }

  //Upon completion, this method self destructs
  this.firstTick = function(t){
    moonMaterial.uniforms.sunPosition.value = skyState.sun.position;
    moonMaterial.uniforms.moonPosition.value = skyState.moon.position;
    moonMaterial.uniforms.sunLightDirection.value = skyState.sun.quadOffset;

    moonMaterial.uniforms.mercuryPosition.value = skyState.mercury.position;
    moonMaterial.uniforms.venusPosition.value = skyState.venus.position;
    moonMaterial.uniforms.marsPosition.value = skyState.mars.position;
    moonMaterial.uniforms.jupiterPosition.value = skyState.jupiter.position;
    moonMaterial.uniforms.saturnPosition.value = skyState.saturn.position;

    moonMaterial.uniforms.mercuryBrightness.value = skyState.mercury.intensity;
    moonMaterial.uniforms.venusBrightness.value = skyState.venus.intensity;
    moonMaterial.uniforms.marsBrightness.value = skyState.mars.intensity;
    moonMaterial.uniforms.jupiterBrightness.value = skyState.jupiter.intensity;
    moonMaterial.uniforms.saturnBrightness.value = skyState.saturn.intensity;
    moonMaterial.uniforms.earthsShadowPosition.value = skyState.moon.earthsShadowPosition;
    moonMaterial.uniforms.moonLightColor.value = skyState.moon.lightingModifier;

    //Connect up our images once they have all finished loading
    if(assetManager.hasLoadedImages){
      //Moon Textures
      moonMaterial.uniforms.moonMaps.value = assetManager.images.moonImages.moonMaps;

      //Update our star data
      moonMaterial.uniforms.latitude.value = assetManager.data.skyLocationData.latitude * (Math.PI / 180.0);
      moonMaterial.uniforms.starHashCubemap.value = assetManager.images.starImages.starHashCubemap;
      moonMaterial.uniforms.starData.value = skyDirector.stellarLUTLibrary.starDataArray;

      //Update sky parameters
      moonMaterial.uniforms.cameraHeight.value = assetManager.data.skyAtmosphericParameters.cameraHeight;

      assetsNotReadyYet = false;

      //Proceed with the first tick
      self.tick(t);

      skyDirector.scene.add(self.moonMesh);

      //Delete this method when done
			delete this.firstTick;
    }
  }
}

//Renders a seperate version of our sky using a fisheye lens
//for consumption by our sky director and web worker state engine
//which produces the log histogram average intensity of our pixels
//for auto-exposure.
StarrySky.Renderers.MeteringSurveyRenderer = function(skyDirector){
  this.renderer = skyDirector.renderer;
  this.skyDirector = skyDirector;
  this.meteringSurveyTextureSize = 64;

  const assetManager = skyDirector.assetManager;
  const atmosphericParameters = assetManager.data.skyAtmosphericParameters;
  this.meteringSurveyRenderer = new THREE.StarrySkyComputationRenderer(this.meteringSurveyTextureSize, this.meteringSurveyTextureSize, this.renderer);
  this.meteringSurveyTexture = this.meteringSurveyRenderer.createTexture();
  this.meteringSurveyVar = this.meteringSurveyRenderer.addVariable(`meteringSurveyVar`,
    StarrySky.Materials.Atmosphere.atmosphereShader.fragmentShader(
      atmosphericParameters.mieDirectionalG,
      skyDirector.atmosphereLUTLibrary.scatteringTextureWidth,
      skyDirector.atmosphereLUTLibrary.scatteringTextureHeight,
      skyDirector.atmosphereLUTLibrary.scatteringTexturePackingWidth,
      skyDirector.atmosphereLUTLibrary.scatteringTexturePackingHeight,
      skyDirector.atmosphereLUTLibrary.atmosphereFunctionsString,
      false, //sun code
      false, //moon code
      true, //metering code
      //The aurora is left out of the metering: the eye's night adaptation follows
      //the dark sky and the land, not the aurora, and metering it turned the
      //exposure down as a storm grew and cancelled most of the brightening that
      //<sky-aurora-activity> asks for. (v1 never reached the meter either -- its
      //cutoff distance was never set here, so its march was zero length.)
      false,  //aurora enabled
      false
    ),
    this.meteringSurveyTexture
  );
  this.meteringSurveyRenderer.setVariableDependencies(this.meteringSurveyVar, []);
  this.meteringSurveyVar.material.vertexShader = StarrySky.Materials.Autoexposure.meteringSurvey.vertexShader;
  this.meteringSurveyVar.material.uniforms = JSON.parse(JSON.stringify(StarrySky.Materials.Atmosphere.atmosphereShader.uniforms(
    false,
    false,
    true,
    false, //aurora enabled, see above
    false)));
  this.meteringSurveyVar.material.uniforms.rayleighInscatteringSum.value = skyDirector.atmosphereLUTLibrary.rayleighScatteringSum;
  this.meteringSurveyVar.material.uniforms.mieInscatteringSum.value = skyDirector.atmosphereLUTLibrary.mieScatteringSum;
  this.meteringSurveyVar.material.uniforms.transmittance.value = skyDirector.atmosphereLUTLibrary.transmittance;
  this.meteringSurveyVar.material.uniforms.latitude.value = skyDirector.assetManager.data.skyLocationData.latitude * (Math.PI / 180.0);
  this.meteringSurveyVar.material.uniforms.moonLightColor.value = skyDirector.skyState.moon.lightingModifier;
  this.meteringSurveyVar.material.uniforms.cameraHeight.value = skyDirector.assetManager.data.skyAtmosphericParameters.cameraHeight;

  this.meteringSurveyVar.format = THREE.RGBAFormat;
  this.meteringSurveyVar.minFilter = THREE.NearestFilter;
  this.meteringSurveyVar.magFilter = THREE.NearestFilter;
  this.meteringSurveyVar.wrapS = THREE.ClampToEdgeWrapping;
  this.meteringSurveyVar.wrapT = THREE.ClampToEdgeWrapping;

  //Check for any errors in initialization
  let error1 = this.meteringSurveyRenderer.init();
  if(error1 !== null){
    console.error(`Metering Survey Renderer: ${error1}`);
  }

  this.meteringSurveyRenderer.compute();
  let test = this.meteringSurveyRenderer.getCurrentRenderTarget(this.meteringSurveyVar).texture;

  let self = this;
  this.render = function(sunPosition, moonPosition, sunFade, moonFade){
    //Update the uniforms so that we can see where we are on this sky.
    const uniforms = self.meteringSurveyVar.material.uniforms;
    const skyState = skyDirector.skyState;
    uniforms.sunPosition.value = sunPosition;
    uniforms.moonPosition.value = moonPosition;
    uniforms.sunHorizonFade.value = sunFade;
    uniforms.moonHorizonFade.value = Math.max(1.0 - sunFade, 0.0);
    uniforms.scatteringSunIntensity.value = skyState.sun.intensity * atmosphericParameters.solarIntensity / 1367.0;
    uniforms.sunLuminosity.value = skyState.sun.luminosity;
    // Schneegans LuT carries the brightness modulation; no extra attenuation.
    uniforms.scatteringMoonIntensity.value = skyState.moon.intensity * atmosphericParameters.lunarMaxIntensity / 29.0;
    uniforms.moonLuminosity.value = skyState.moon.luminosity;
    uniforms.starsExposure.value = skyDirector.exposureVariables.starsExposure;
    const blueNoiseTextureRef = skyDirector.assetManager.images.blueNoiseImages[skyDirector.randomBlueNoiseTexture];
    uniforms.blueNoiseTexture.value = blueNoiseTextureRef;
    self.meteringSurveyRenderer.compute();
    const skyRenderTarget = self.meteringSurveyRenderer.getCurrentRenderTarget(this.meteringSurveyVar);
    return skyRenderTarget;
  }
}

//The sky's lighting of the world beneath it, published for anything that draws that
//world. Today that is the clouds' shadow on the ground (CloudRenderer bakes it), the
//clouds themselves for anything that reflects the sky, and the colour they give the
//sky light; the aerial perspective volume with its god rays will join it here.
//
//The contract, for a-faraway-land, a-water and anything else:
//  StarrySky.worldLighting = {version, features, uniforms, cloudSkyTint}
//    cloudSkyTint  [r, g, b], live: the mean sky light with the clouds over the mean of
//               the clear sky. Multiply anything built from a CLEAR sky model by it (the
//               sky's own hemisphere lights already are, see LightingManager). 1 without clouds.
//    uniforms   live uniform objects. Splice them into a material BY REFERENCE
//               (material.uniforms.starryX = worldLighting.uniforms.starryX), never
//               through UniformsUtils.merge or clone, which would freeze them.
//  THREE.ShaderChunk.starry_world_lighting_pars
//               the GLSL (starry-world-lighting-pars.glsl): #include it and call
//               starryCloudDominantShadow(worldPosition) and friends, and
//               starryCloudySkyRadiance(direction, clearSky) for a reflection.
//  document event 'starry-sky-world-lighting-ready', detail.worldLighting, once the
//               first shadows are baked. StarrySky.worldLighting exists before then,
//               with the shadows switched off, so a reader may wire up early.
//
//Three's own lit materials (standard, physical, phong, lambert, toon) are patched
//here, so A-Frame primitives and loaded models take the shadows with no help. A
//material opts out with material.userData.starryWorldLighting = false. The patch
//goes into the stock chunks behind #ifdef STARRY_WORLD_LIGHTING, so a shader that
//builds its own lighting from those chunks (a-faraway-land's objects do) inherits it,
//and only shaders that carry the uniforms ever compile it.
StarrySky.Renderers.WorldLightingRenderer = function(skyDirector){
  const WORLD_LIGHTING_VERSION = 1;
  //Frames between sweeps of the scene for newly added stock materials.
  //EVERY FRAME, on purpose. The patch adds a define, which is a different program, so a
  //material the sweep has not reached yet is compiled once WITHOUT it, drawn, and compiled
  //again when the sweep gets there. At 30 frames apart that was one wasted compile for nearly
  //every material that streamed in after the first sweep (an object's whole GLB, a LOD
  //level, a clone). Sweeping each frame patches it before its first draw instead. The sweep
  //is cheap: one traversal and a WeakSet lookup per material, 0.025 ms over a 739-node
  //a-faraway-land world (headless Firefox, 2026-12-07).
  const MATERIAL_SWEEP_INTERVAL = 1;
  const PATCH_DEFINE = 'STARRY_WORLD_LIGHTING';
  const LIGHT_ANCHOR = 'getDirectionalLightInfo( directionalLight, directLight );';

  const skyState = skyDirector.skyState;
  const atmosphericParameters = skyDirector.assetManager.data.skyAtmosphericParameters;

  //Until the first bake, and whenever there are no clouds, the shadow map is a single
  //lit texel in each layer, so every reader can compile and bind it unconditionally.
  const unshadowed = new THREE.DataArrayTexture(new Uint8Array([255, 255, 255, 255, 255, 255, 255, 255]), 1, 1, 2);
  unshadowed.format = THREE.RGBAFormat;
  unshadowed.type = THREE.UnsignedByteType;
  unshadowed.colorSpace = THREE.NoColorSpace;
  unshadowed.needsUpdate = true;
  //And the cloud map, until there is one: one empty texel, no clouds.
  const cloudless = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1);
  cloudless.colorSpace = THREE.NoColorSpace;
  cloudless.needsUpdate = true;

  const uniforms = {
    starryCloudShadowMap: {value: unshadowed},
    starryCloudShadowCascades: {value: [new THREE.Vector4(0.0, 0.0, 1.0, 1.0), new THREE.Vector4(0.0, 0.0, 1.0, 1.0)]},
    starryCloudShadowCentre: {value: new THREE.Vector2()},
    starryCloudShadowPlaneHeight: {value: 0.0},
    starryCloudShadowFade: {value: new THREE.Vector2(0.0, 1.0)},
    starryCloudShadowOn: {value: 0.0},
    starryCloudObserverRadius: {value: (atmosphericParameters.radiusOfEarth + atmosphericParameters.cameraHeight) * 1000.0},
    starrySkyCameraPosition: {value: new THREE.Vector3()},
    starrySunDirection: {value: new THREE.Vector3(0.0, 1.0, 0.0)},
    starryMoonDirection: {value: new THREE.Vector3(0.0, -1.0, 0.0)},
    starryLightDirectionWorld: {value: new THREE.Vector3(0.0, 1.0, 0.0)},
    starryDominantLightIsMoon: {value: 0.0},
    //The clouds as the observer sees them, for reflections: CloudRenderer's map.
    starryCloudSkyMap: {value: cloudless},
    starryCloudSkyOn: {value: 0.0},
    //1 once the hemisphere lights carry the clouds' tint (LightingManager), so the
    //shaders only shade one spot against the deck instead of dimming them again.
    starryCloudSkyLightTinted: {value: 0.0}
  };
  const cloudSkyTint = [1.0, 1.0, 1.0];

  this.worldLighting = {
    version: WORLD_LIGHTING_VERSION,
    features: {cloudShadows: false, cloudSky: false, aerialPerspective: false},
    uniforms: uniforms,
    cloudSkyTint: cloudSkyTint,
    //Patch three's lit materials automatically. Set false to patch by hand with
    //patchMaterial, or not at all.
    autoPatchMaterials: true,
    patchMaterial: null
  };
  StarrySky.worldLighting = this.worldLighting;

  //The chunks. The light multiply goes right after the anchor, so a shader that
  //splices its own block in after the same anchor (a-faraway-land's _sunLitChunk)
  //runs its block first -- its sun magnitude, then its shadows -- and the clouds
  //multiply whatever that left.
  THREE.ShaderChunk.starry_world_lighting_pars = StarrySky.Materials.WorldLighting.worldLightingPars.partialFragmentShader;
  if(THREE.ShaderChunk.lights_pars_begin.indexOf('starry_world_lighting_pars') === -1){
    THREE.ShaderChunk.lights_pars_begin += [
      '',
      '#ifdef ' + PATCH_DEFINE,
      '#include <starry_world_lighting_pars>',
      '#endif'
    ].join('\n');
  }
  //Three's lighting, in three places:
  //  the start of lights_fragment_begin  the clouds over this fragment, sampled once,
  //                                      and the sky's light in view space
  //  right after the light anchor        the sky's directional light through them
  //  the end of lights_fragment_begin    ambient, probe and hemisphere light: the sky
  //                                      tints its hemispheres with the clouds' mean, so
  //                                      only this spot against the deck (dimmed outright
  //                                      where nothing tints them)
  //  the end of lights_fragment_maps     the environment map, which (captured from the
  //                                      dome) already has the clouds in it on average:
  //                                      only this spot against the deck as a whole
  //vViewPosition is the view space position negated; the view rotation is orthonormal,
  //so its transpose carries it back into the world.
  const lightsFragmentBegin = THREE.ShaderChunk.lights_fragment_begin;
  if(lightsFragmentBegin.indexOf('starryCloudHere') === -1){
    if(lightsFragmentBegin.indexOf(LIGHT_ANCHOR) === -1){
      console.warn('A-Starry-Sky: lights_fragment_begin does not look like the r173 chunk, so three materials will not receive cloud shadows.');
    }
    else{
      THREE.ShaderChunk.lights_fragment_begin = [
        '#ifdef ' + PATCH_DEFINE,
        'vec3 starryCloudHere = starryCloudDominantShadow(cameraPosition + transpose(mat3(viewMatrix)) * (-vViewPosition));',
        'vec3 starryLightView = normalize((viewMatrix * vec4(starryLightDirectionWorld, 0.0)).xyz);',
        '#endif',
        lightsFragmentBegin.replace(LIGHT_ANCHOR, [
          LIGHT_ANCHOR,
          '#ifdef ' + PATCH_DEFINE,
          'if(dot(directLight.direction, starryLightView) > 0.9999) directLight.color *= starryCloudHere.x;',
          '#endif'
        ].join('\n')),
        '#if defined( ' + PATCH_DEFINE + ' ) && defined( RE_IndirectDiffuse )',
        'irradiance *= starryCloudSkyVisibilityFrom(starryCloudHere);',
        '#endif'
      ].join('\n');
      THREE.ShaderChunk.lights_fragment_maps += [
        '',
        '#ifdef ' + PATCH_DEFINE,
        '#if defined( RE_IndirectDiffuse )',
        'iblIrradiance *= starryCloudSkyContrastFrom(starryCloudHere);',
        '#endif',
        '#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )',
        'radiance *= starryCloudSkyContrastFrom(starryCloudHere);',
        '#endif',
        '#endif'
      ].join('\n');
    }
  }

  const PATCHABLE = function(material){
    return material.isMeshStandardMaterial || material.isMeshPhongMaterial ||
      material.isMeshLambertMaterial || material.isMeshToonMaterial;
  };
  //Which materials carry the patch. Not a userData flag: clone() copies userData, and a
  //clone flagged as patched would be skipped while having neither the hook nor the uniforms.
  const patchedMaterials = new WeakSet();
  const patchMaterial = function(material){
    if(!material || patchedMaterials.has(material) || material.userData.starryWorldLighting === false){
      return false;
    }
    const previousOnBeforeCompile = material.onBeforeCompile;
    material.onBeforeCompile = function(shader, renderer){
      previousOnBeforeCompile.call(this, shader, renderer);
      for(const name in uniforms){
        shader.uniforms[name] = uniforms[name];
      }
    };
    //The define goes in material.defines, never into the shader text: three keys its program
    //cache on the defines whatever happens to customProgramCacheKey, which other hooks assign
    //over (a-faraway-land's ObjectMaterial does). Keyed on a custom key alone, a patched and an
    //unpatched material could share one program, and the unpatched one would draw with a
    //sampler it never bound -- three leaves it on unit 0 beside a sampler2D, and the draw fails
    //validation. clone() and copy() never carry it over, so a clone is drawn clean until the
    //next sweep patches it too.
    material.defines = material.defines || {};
    material.defines[PATCH_DEFINE] = '';
    patchedMaterials.add(material);
    material.needsUpdate = true;
    return true;
  };
  this.worldLighting.patchMaterial = patchMaterial;

  const sweepScene = function(){
    const scene = skyDirector.scene;
    if(!scene){
      return;
    }
    scene.traverse(function(object){
      if(!object.isMesh){
        return;
      }
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for(let i = 0; i < materials.length; ++i){
        if(materials[i] && PATCHABLE(materials[i])){
          patchMaterial(materials[i]);
        }
      }
    });
  };

  const self = this;
  let frame = 0;
  let announced = false;
  this.tick = function(){
    const cloudRenderer = skyDirector.renderers.cloudRenderer;
    const groundShadow = cloudRenderer ? cloudRenderer.groundShadow : null;
    const shadowsLive = !!(groundShadow && groundShadow.enabled && groundShadow.ready);
    if(shadowsLive){
      uniforms.starryCloudShadowMap.value = groundShadow.texture;
      uniforms.starryCloudShadowCascades.value[0].copy(groundShadow.cascades[0]);
      uniforms.starryCloudShadowCascades.value[1].copy(groundShadow.cascades[1]);
      uniforms.starryCloudShadowCentre.value.copy(groundShadow.centre);
      uniforms.starryCloudShadowPlaneHeight.value = groundShadow.planeHeight;
      uniforms.starryCloudShadowFade.value.copy(groundShadow.fade);
      uniforms.starryCloudObserverRadius.value = groundShadow.observerRadius;
    }
    uniforms.starryCloudShadowOn.value = shadowsLive ? 1.0 : 0.0;
    self.worldLighting.features.cloudShadows = shadowsLive;

    //The cloud map ping-pongs, so it is picked up fresh every frame.
    const cloudSkyLive = !!cloudRenderer;
    uniforms.starryCloudSkyMap.value = cloudSkyLive ? cloudRenderer.cloudMap : cloudless;
    uniforms.starryCloudSkyOn.value = cloudSkyLive ? 1.0 : 0.0;
    self.worldLighting.features.cloudSky = cloudSkyLive;
    const tintLive = !!(cloudRenderer && cloudRenderer.skyLightTintLive);
    cloudSkyTint[0] = tintLive ? cloudRenderer.skyLightTint.x : 1.0;
    cloudSkyTint[1] = tintLive ? cloudRenderer.skyLightTint.y : 1.0;
    cloudSkyTint[2] = tintLive ? cloudRenderer.skyLightTint.z : 1.0;

    //The same observer the clouds were baked around this frame.
    uniforms.starrySkyCameraPosition.value.copy(skyDirector.globalCameraPosition);
    uniforms.starrySunDirection.value.copy(skyState.sun.position);
    uniforms.starryMoonDirection.value.copy(skyState.moon.position);
    const lightingManager = skyDirector.lightingManager;
    if(lightingManager){
      uniforms.starryLightDirectionWorld.value.copy(lightingManager.dominantLightDirection);
      uniforms.starryDominantLightIsMoon.value = lightingManager.dominantLightIsSun ? 0.0 : 1.0;
      uniforms.starryCloudSkyLightTinted.value = lightingManager.cloudSkyLightTinted ? 1.0 : 0.0;
    }

    if(self.worldLighting.autoPatchMaterials && frame % MATERIAL_SWEEP_INTERVAL === 0){
      sweepScene();
    }
    ++frame;

    if(!announced && (shadowsLive || !(groundShadow && groundShadow.enabled))){
      announced = true;
      document.dispatchEvent(new CustomEvent('starry-sky-world-lighting-ready', {
        detail: {worldLighting: self.worldLighting, skyDirector: skyDirector}
      }));
    }
  };
};

//The lighting for our scene contains 3 hemispherical lights and 1 directional light
//with shadows enabled. The shadow enabled directional light is shared between the sun
//and the moon in order to reduce the rendering load.
StarrySky.LightingManager = function(skyDirector){
  const RADIUS_OF_SKY = 5000.0;
  const lightingData = skyDirector.assetManager.data.skyLighting;
  const skyState = skyDirector.skyState;
  const sunRenderer = skyDirector.renderers.sunRenderer;
  const lunarEclipseLightingModifier = skyState.moon.lightingModifier;
  const solarEclipseLightingModifier = skyState.sun.lightingModifier;
  this.sourceLight = new THREE.DirectionalLight(0xffffff, 4.0);
  const shadow = this.sourceLight.shadow;
  this.sourceLight.castShadow = true;
  shadow.mapSize.width = lightingData.shadowCameraResolution;
  shadow.mapSize.height = lightingData.shadowCameraResolution;
  shadow.camera.near = 128.0;
  shadow.camera.far = RADIUS_OF_SKY * 2.0;
  const directLightingCameraSize = lightingData.shadowCameraSize;
  shadow.camera.left = -directLightingCameraSize;
  shadow.camera.right = directLightingCameraSize;
  shadow.camera.bottom = -directLightingCameraSize;
  shadow.camera.top = directLightingCameraSize;
  //The light gets a target of its own, not the camera. three.js reads a directional light's
  //direction as position - target, so the two must move together: each tick the target is
  //put on the camera's world position and the light 5000 m from it along the light's
  //direction (placeSourceLight below). The shadow frustum still follows the camera, and
  //position - target is the exact direction wherever the camera is. Aiming at the camera
  //from an origin-centred sphere was off by up to asin(|camera| / 5000), about 36 degrees
  //at 3 km out, and it swung as the camera moved. The camera's own .position is also
  //local to its rig, so it can't stand in for a world position either.
  this.sourceLightTarget = new THREE.Object3D();
  this.sourceLightTarget.name = 'starry-sky-source-light-target';
  this.sourceLight.target = this.sourceLightTarget;
  //Unit vector, world space, pointing from the scene toward the dominant light (sun or moon).
  this.dominantLightDirection = new THREE.Vector3(0.0, 1.0, 0.0);
  //Whether that light is the sun, for WorldLightingRenderer to pick the matching
  //cloud shadow.
  this.dominantLightIsSun = true;
  const cameraWorldPosition = new THREE.Vector3();
  this.fogColorVector = new THREE.Color();
  this.xAxisHemisphericalLight = new THREE.HemisphereLight( 0x000000, 0x000000, 1.0);
  this.yAxisHemisphericalLight = new THREE.HemisphereLight( 0x000000, 0x000000, 1.0);
  this.zAxisHemisphericalLight = new THREE.HemisphereLight( 0x000000, 0x000000, 1.0);
  this.xAxisHemisphericalLight.position.set(1,0,0);
  this.yAxisHemisphericalLight.position.set(0,1,0);
  this.zAxisHemisphericalLight.position.set(0,0,1);
  const isNormalLighting = lightingData.atmosphericPerspectiveType === 'normal';
  let maxFogDensity;
  if(isNormalLighting){
    maxFogDensity = lightingData.atmosphericPerspectiveDensity;
    this.fog = new THREE.FogExp2(0xFFFFFF, maxFogDensity);
    skyDirector.scene.fog = this.fog;
  }

  const scene = skyDirector.scene;
  scene.add(this.sourceLight);
  //In the scene graph so its matrixWorld is updated for the shadow camera's lookAt.
  scene.add(this.sourceLightTarget);
  scene.add(this.xAxisHemisphericalLight);
  scene.add(this.yAxisHemisphericalLight);
  scene.add(this.zAxisHemisphericalLight);
  this.cameraRef = skyDirector.camera;
  const self = this;
  StarrySky.Methods.getDominantLightColor = function(){
    return self.sourceLight.color;
  };
  StarrySky.Methods.getDominantLightIntensity = function(){
    return self.sourceLight.intensity;
  }
  //The direction of the directional light, the same one three.js lights the scene with:
  //a unit world-space vector toward the sun by day and the moon by night. Equal to
  //normalize(sourceLight.position - sourceLight.target.position). Copies into out when given.
  StarrySky.Methods.getDominantLightDirection = function(out){
    return out ? out.copy(self.dominantLightDirection) : self.dominantLightDirection;
  };
  StarrySky.Methods.getAmbientLights = function(){
    return {
      x: self.xAxisHemisphericalLight,
      y: self.yAxisHemisphericalLight,
      z: self.zAxisHemisphericalLight
    };
  }

  // ===========================================================================
  // Ambient LUT path (replaces per-frame metering survey + worker pipeline).
  // Flip useAmbientLUT to false to fall back to the worker-driven lightingState[]
  // path (kept fully functional below).
  // ===========================================================================
  this.useAmbientLUT = true;

  const meteringSurveyRenderer = skyDirector.renderers.meteringSurveyRenderer;
  const meteringSize = meteringSurveyRenderer.meteringSurveyTextureSize;
  const numPixels = meteringSize * meteringSize;
  const renderer = skyDirector.renderer;
  const transmittanceLUT = skyDirector.atmosphereLUTLibrary.transmittanceFloat32ArrayCopy;
  const transmittanceTextureSize = skyDirector.atmosphereLUTLibrary.transmittanceTextureSize;

  // Per-pixel direction & weight setup - port of C++ initializeMeteringAndLightingDependencies.
  const pixelDirections = new Float32Array(numPixels * 3);
  const pixelWeights = new Float32Array(numPixels);
  const sumOfDirWeights = [0, 0, 0, 0, 0, 0];
  let sumOfPixelWeights = 0;
  const halfSize = meteringSize * 0.5;
  for(let i = 0; i < numPixels; ++i){
    const x = ((i % meteringSize) - halfSize) / halfSize;
    const y = (Math.floor(i / meteringSize) - halfSize) / halfSize;
    const rho2 = x*x + y*y;
    if(rho2 < 1.0){
      const rho = Math.sqrt(rho2);
      const height = Math.sqrt(1 - rho2);
      const phi = Math.PI * 0.5 - Math.atan2(height, rho);
      const theta = Math.atan2(y, x);
      let x3 = Math.sin(phi) * Math.cos(theta);
      let z3 = Math.sin(phi) * Math.sin(theta);
      let y3 = Math.cos(phi);
      const norm = 1.0 / Math.sqrt(x3*x3 + y3*y3 + z3*z3);
      x3 *= norm; y3 *= norm; z3 *= norm;
      pixelDirections[i*3]   = x3;
      pixelDirections[i*3+1] = y3;
      pixelDirections[i*3+2] = z3;
      pixelWeights[i] = 1.0;
      sumOfPixelWeights += 1;
      sumOfDirWeights[0] += Math.max(x3, 0);
      sumOfDirWeights[1] += Math.max(y3, 0);
      sumOfDirWeights[2] += Math.max(z3, 0);
      sumOfDirWeights[3] += Math.max(-x3, 0);
      sumOfDirWeights[4] += Math.max(-y3, 0);
      sumOfDirWeights[5] += Math.max(-z3, 0);
    }
  }
  const oneOverSumOfDirWeights = sumOfDirWeights.map(w => 1.0 / Math.max(w, 1e-9));
  const oneOverSumOfPixelWeights = 1.0 / Math.max(sumOfPixelWeights, 1);

  // Project a 64*64 RGBA sky buffer into 9 spherical-harmonic coefficients * RGB
  // (#24-lite - replaces the 6-hemi-direct projection with an SH9 representation
  // that interpolates more smoothly between LUT samples; at runtime we still drive
  // 3 hemi lights, but the colors come from a cosine-convolved SH evaluation at the
  // cardinal axes). Plus average sky color (3 floats, for normal-mode fog) and
  // log-luminance magnitude (1 float). 31 floats per LUT entry.
  function project(skyPixels, lutOut, lutOffset){
    // 9 SH coefs * RGB = 27 floats. Order: Y00, Y1m1, Y10, Y11, Y2m2, Y2m1, Y20, Y21, Y22.
    const sh = new Array(27).fill(0);
    let avgR = 0, avgG = 0, avgB = 0;
    let logAvg = 0;
    const logBase2Factor = 1.0 / Math.log(5.0);
    for(let i = 0; i < numPixels; ++i){
      if(pixelWeights[i] === 0) continue;
      const i4 = i * 4;
      const i3 = i * 3;
      const dx = pixelDirections[i3];
      const dy = pixelDirections[i3+1];
      const dz = pixelDirections[i3+2];
      // Survey output is sRGB-encoded RGB + linear luminance alpha.
      const r = Math.pow(Math.max(skyPixels[i4],     0), 2.2);
      const g = Math.pow(Math.max(skyPixels[i4 + 1], 0), 2.2);
      const b = Math.pow(Math.max(skyPixels[i4 + 2], 0), 2.2);
      const a = skyPixels[i4 + 3];

      // Real spherical harmonics basis values at this direction. Coefficients from
      // standard L=0..2 normalized SH (Sloan 2008 "Stupid SH Tricks", positive sign
      // convention - we use the same signs at projection and reconstruction so any
      // sign flips cancel out).
      const y00  = 0.282095;
      const y1m1 = 0.488603 * dy;
      const y10  = 0.488603 * dz;
      const y11  = 0.488603 * dx;
      const y2m2 = 1.092548 * dx * dy;
      const y2m1 = 1.092548 * dy * dz;
      const y20  = 0.315392 * (3 * dz * dz - 1);
      const y21  = 1.092548 * dx * dz;
      const y22  = 0.546274 * (dx * dx - dy * dy);

      sh[0]  += y00  * r; sh[1]  += y00  * g; sh[2]  += y00  * b;
      sh[3]  += y1m1 * r; sh[4]  += y1m1 * g; sh[5]  += y1m1 * b;
      sh[6]  += y10  * r; sh[7]  += y10  * g; sh[8]  += y10  * b;
      sh[9]  += y11  * r; sh[10] += y11  * g; sh[11] += y11  * b;
      sh[12] += y2m2 * r; sh[13] += y2m2 * g; sh[14] += y2m2 * b;
      sh[15] += y2m1 * r; sh[16] += y2m1 * g; sh[17] += y2m1 * b;
      sh[18] += y20  * r; sh[19] += y20  * g; sh[20] += y20  * b;
      sh[21] += y21  * r; sh[22] += y21  * g; sh[23] += y21  * b;
      sh[24] += y22  * r; sh[25] += y22  * g; sh[26] += y22  * b;

      avgR += r; avgG += g; avgB += b;
      logAvg += Math.log((a + 1e-9) / 0.125) * logBase2Factor;
    }
    for(let k = 0; k < 27; ++k) sh[k] *= oneOverSumOfPixelWeights;
    avgR  *= oneOverSumOfPixelWeights;
    avgG  *= oneOverSumOfPixelWeights;
    avgB  *= oneOverSumOfPixelWeights;
    logAvg *= oneOverSumOfPixelWeights;

    for(let k = 0; k < 27; ++k) lutOut[lutOffset + k] = sh[k];
    lutOut[lutOffset + 27] = avgR;
    lutOut[lutOffset + 28] = avgG;
    lutOut[lutOffset + 29] = avgB;
    lutOut[lutOffset + 30] = 0.2 * Math.pow(Math.max(logAvg, 0), 2.4);
  }

  // Evaluate cosine-convolved SH at unit vector (nx, ny, nz). Per-band weights
  // A_l from Ramamoorthi-Hanrahan 2001 (irradiance environment maps). Returns
  // RGB into outRGB. SH coefs are read from `sh` starting at `offset`.
  function evalSHHemi(sh, offset, nx, ny, nz, outRGB){
    const A0 = 3.141592653589793;
    const A1 = 2.0943951023931953;
    const A2 = 0.7853981633974483;
    const w0   = A0 * 0.282095;
    const w1m1 = A1 * 0.488603 * ny;
    const w10  = A1 * 0.488603 * nz;
    const w11  = A1 * 0.488603 * nx;
    const w2m2 = A2 * 1.092548 * nx * ny;
    const w2m1 = A2 * 1.092548 * ny * nz;
    const w20  = A2 * 0.315392 * (3 * nz * nz - 1);
    const w21  = A2 * 1.092548 * nx * nz;
    const w22  = A2 * 0.546274 * (nx * nx - ny * ny);
    const ws = [w0, w1m1, w10, w11, w2m2, w2m1, w20, w21, w22];
    let r = 0, g = 0, b = 0;
    for(let k = 0; k < 9; ++k){
      r += ws[k] * sh[offset + k*3];
      g += ws[k] * sh[offset + k*3 + 1];
      b += ws[k] * sh[offset + k*3 + 2];
    }
    outRGB[0] = Math.max(r, 0);
    outRGB[1] = Math.max(g, 0);
    outRGB[2] = Math.max(b, 0);
  }

  // ----- Bake the LUTs --------------------------------------------------------
  const N_LUT = 32;
  // 27 SH * RGB + 3 fogColor RGB + 1 magnitude = 31 floats per LUT entry.
  const STRIDE = 31;
  // cos(zenith) range: above horizon (1.0) down to ~12deg below (-0.21).
  const LUT_COSZ_MIN = -0.21;
  const LUT_COSZ_MAX =  1.0;
  const sunAmbientLUT  = new Float32Array(N_LUT * STRIDE);
  const moonAmbientLUT = new Float32Array(N_LUT * STRIDE);
  const tempBuffer = new Float32Array(numPixels * 4);

  // Snapshot uniforms we'll temporarily clobber.
  const meteringUniforms = meteringSurveyRenderer.meteringSurveyVar.material.uniforms;
  const _saved = {
    sunPosition: meteringUniforms.sunPosition.value,
    moonPosition: meteringUniforms.moonPosition.value,
    sunHorizonFade: meteringUniforms.sunHorizonFade.value,
    moonHorizonFade: meteringUniforms.moonHorizonFade.value,
    scatteringSunIntensity: meteringUniforms.scatteringSunIntensity.value,
    scatteringMoonIntensity: meteringUniforms.scatteringMoonIntensity.value,
    sunLuminosity: meteringUniforms.sunLuminosity.value,
    moonLuminosity: meteringUniforms.moonLuminosity.value,
    starsExposure: meteringUniforms.starsExposure.value,
    moonLightColor: meteringUniforms.moonLightColor.value,
  };
  // The metering shader multiplies moon scattering by moonLightColor (= the WASM's
  // skyState.moon.lightingModifier). The WASM appears to leave that at the eclipse-base
  // (1, 0.5, 0.1) outside an eclipse, which would gild the entire moon-LUT bake. Force
  // it to neutral white during bake so the LUT captures the spectral character of moon
  // scattering only, without the eclipse-formula bias.
  const neutralMoonColor = new THREE.Vector3(1, 1, 1);

  // Peak intensity values matching what the live system uses near zenith.
  const PEAK_SCAT_SUN = 10.0;
  const PEAK_SUN_LUM = 100000.0;
  const PEAK_SCAT_MOON = 0.5;
  const PEAK_MOON_LUM = 100.0;

  const sunPosScratch = new THREE.Vector3();
  const moonPosScratch = new THREE.Vector3();
  const farBelow = new THREE.Vector3(0, -1, 0);

  function horizonFade(cosZ){
    // Smooth fade - full above ~+5deg, zero below ~-3deg. Roughly matches the
    // analytic shape used by the WASM live state.
    return Math.max(0, Math.min(1, 0.5 + 6.0 * cosZ));
  }

  function bakeOne(lut, isSunLut){
    for(let i = 0; i < N_LUT; ++i){
      const t = i / (N_LUT - 1);
      const cosZ = LUT_COSZ_MIN + (LUT_COSZ_MAX - LUT_COSZ_MIN) * t;
      const sinZ = Math.sqrt(Math.max(1 - cosZ*cosZ, 0));
      const fade = horizonFade(cosZ);
      // The metering shader computes alpha as `lunarPass*(moonLum/scatMoon) + solarPass*(sunLum/scatSun)`.
      // Setting either denominator to 0 produces NaN even though the numerator is also 0,
      // so we use a tiny non-zero value for the "off" source - its contribution stays
      // negligible but the divide is well-defined.
      const TINY = 1e-9;
      if(isSunLut){
        sunPosScratch.set(sinZ, cosZ, 0).normalize();
        meteringUniforms.sunPosition.value = sunPosScratch;
        meteringUniforms.moonPosition.value = farBelow;
        meteringUniforms.sunHorizonFade.value = fade;
        meteringUniforms.moonHorizonFade.value = 0.0;
        meteringUniforms.scatteringSunIntensity.value = PEAK_SCAT_SUN;
        meteringUniforms.scatteringMoonIntensity.value = TINY;
        meteringUniforms.sunLuminosity.value = PEAK_SUN_LUM;
        meteringUniforms.moonLuminosity.value = 0.0;
      } else {
        moonPosScratch.set(sinZ, cosZ, 0).normalize();
        meteringUniforms.sunPosition.value = farBelow;
        meteringUniforms.moonPosition.value = moonPosScratch;
        meteringUniforms.sunHorizonFade.value = 0.0;
        meteringUniforms.moonHorizonFade.value = fade;
        meteringUniforms.scatteringSunIntensity.value = TINY;
        meteringUniforms.scatteringMoonIntensity.value = PEAK_SCAT_MOON;
        meteringUniforms.sunLuminosity.value = 0.0;
        meteringUniforms.moonLuminosity.value = PEAK_MOON_LUM;
      }
      meteringUniforms.starsExposure.value = 0.0;
      meteringUniforms.moonLightColor.value = neutralMoonColor;

      meteringSurveyRenderer.meteringSurveyRenderer.compute();
      const rt = meteringSurveyRenderer.meteringSurveyRenderer.getCurrentRenderTarget(meteringSurveyRenderer.meteringSurveyVar);
      renderer.readRenderTargetPixels(rt, 0, 0, meteringSize, meteringSize, tempBuffer);
      project(tempBuffer, lut, i * STRIDE);
    }
  }

  bakeOne(sunAmbientLUT, true);
  bakeOne(moonAmbientLUT, false);

  // Restore the live uniforms so the next worker-driven render isn't disturbed.
  meteringUniforms.sunPosition.value = _saved.sunPosition;
  meteringUniforms.moonPosition.value = _saved.moonPosition;
  meteringUniforms.sunHorizonFade.value = _saved.sunHorizonFade;
  meteringUniforms.moonHorizonFade.value = _saved.moonHorizonFade;
  meteringUniforms.scatteringSunIntensity.value = _saved.scatteringSunIntensity;
  meteringUniforms.scatteringMoonIntensity.value = _saved.scatteringMoonIntensity;
  meteringUniforms.sunLuminosity.value = _saved.sunLuminosity;
  meteringUniforms.moonLuminosity.value = _saved.moonLuminosity;
  meteringUniforms.starsExposure.value = _saved.starsExposure;
  meteringUniforms.moonLightColor.value = _saved.moonLightColor;

  // Pre-computed groundColor in linear space (pow 2.2). Used at runtime to bias
  // the X/Z/Y- hemis (matches what the C++ does to those four hemis).
  const groundColorRaw = lightingData.groundColor;
  const groundColorLinear = [
    Math.pow(groundColorRaw.red   / 255.0, 2.2),
    Math.pow(groundColorRaw.green / 255.0, 2.2),
    Math.pow(groundColorRaw.blue  / 255.0, 2.2),
  ];

  // Sample one LUT into 22 floats with linear interp. Out array must have >=22 slots.
  function sampleLUT(lut, cosZ, out){
    let t = (cosZ - LUT_COSZ_MIN) / (LUT_COSZ_MAX - LUT_COSZ_MIN);
    if(t <= 0){ for(let k = 0; k < STRIDE; ++k) out[k] = lut[k]; return; }
    if(t >= 1){ const off = (N_LUT - 1) * STRIDE; for(let k = 0; k < STRIDE; ++k) out[k] = lut[off + k]; return; }
    const f = t * (N_LUT - 1);
    const i0 = Math.floor(f);
    const i1 = i0 + 1;
    const a = f - i0;
    const o0 = i0 * STRIDE;
    const o1 = i1 * STRIDE;
    for(let k = 0; k < STRIDE; ++k){
      out[k] = lut[o0 + k] * (1 - a) + lut[o1 + k] * a;
    }
  }

  // Bilinear transmittance LUT lookup - used to color the dominant directional light.
  // Note: row 0 of the LUT is all zeros because transmittance.glsl's intersectsSphere
  // treats rays from exactly the earth's surface as tangent-intersecting. The atmosphere
  // shader's runtime path always adds the camera's world Y (in km) so it never lands on
  // row 0 - we need to do the same here, plus a row floor as belt-and-braces.
  function sampleTransmittance(cosZ, cameraHeight, outRGB){
    const earthR = skyDirector.assetManager.data.skyAtmosphericParameters.radiusOfEarth;
    const atmH = skyDirector.assetManager.data.skyAtmosphericParameters.atmosphereHeight;
    const cameraWorldKm = skyDirector.camera.position.y * 0.001;
    const totalHeight = Math.max(cameraHeight + cameraWorldKm, 0);
    const r = earthR + totalHeight;
    const earthR2 = earthR * earthR;
    const atmR2MinusEarthR2 = (earthR + atmH) * (earthR + atmH) - earthR2;
    const xPos = 0.5 * (1.0 + cosZ) * (transmittanceTextureSize - 1);
    let yPos = Math.sqrt(Math.max((r*r - earthR2) / atmR2MinusEarthR2, 0)) * (transmittanceTextureSize - 1);
    if(yPos < 1.0) yPos = 1.0;  // skip the zeroed row 0
    const xL = Math.max(0, Math.floor(xPos));
    const xR = Math.min(transmittanceTextureSize - 1, xL + 1);
    const yB = Math.max(0, Math.floor(yPos));
    const yT = Math.min(transmittanceTextureSize - 1, yB + 1);
    const fx = xPos - xL;
    const fy = yPos - yB;
    const w00 = (1 - fx) * (1 - fy);
    const w10 = fx * (1 - fy);
    const w01 = (1 - fx) * fy;
    const w11 = fx * fy;
    const idx = (xx, yy) => (xx + yy * transmittanceTextureSize) * 4;
    outRGB[0] = transmittanceLUT[idx(xL, yB)]   * w00 + transmittanceLUT[idx(xR, yB)]   * w10
             + transmittanceLUT[idx(xL, yT)]   * w01 + transmittanceLUT[idx(xR, yT)]   * w11;
    outRGB[1] = transmittanceLUT[idx(xL, yB)+1] * w00 + transmittanceLUT[idx(xR, yB)+1] * w10
             + transmittanceLUT[idx(xL, yT)+1] * w01 + transmittanceLUT[idx(xR, yT)+1] * w11;
    outRGB[2] = transmittanceLUT[idx(xL, yB)+2] * w00 + transmittanceLUT[idx(xR, yB)+2] * w10
             + transmittanceLUT[idx(xL, yT)+2] * w01 + transmittanceLUT[idx(xR, yT)+2] * w11;
  }

  // Scratch reused per tick.
  const sunSample = new Float32Array(STRIDE);
  const moonSample = new Float32Array(STRIDE);
  const combinedSHScratch = new Float32Array(27);
  const axisOutScratch = [0, 0, 0];
  const transmittanceScratch = [0, 0, 0];
  const cameraHeightDefault = skyDirector.assetManager.data.skyAtmosphericParameters.cameraHeight;
  const ONE_OVER_TWO_TWO = 1.0 / 2.2;

  //Sky coordinates to world: world = (-z, y, -x). Puts the target on the camera and the
  //light RADIUS_OF_SKY from it, so position - target is the light's direction.
  function placeSourceLight(skyX, skyY, skyZ){
    const dir = self.dominantLightDirection.set(-skyZ, skyY, -skyX);
    if(dir.lengthSq() > 0.0) dir.normalize(); else dir.set(0.0, 1.0, 0.0);
    //skyDirector.camera, not cameraRef: SkyDirector re-grabs the scene camera whenever
    //A-Frame swaps it, and cameraRef is the one from construction.
    skyDirector.camera.getWorldPosition(cameraWorldPosition);
    self.sourceLightTarget.position.copy(cameraWorldPosition);
    self.sourceLight.position.copy(cameraWorldPosition).addScaledVector(dir, RADIUS_OF_SKY);
  }

  //Aurora light (see the end of the LUT path in tick). The colour is the green line
  //in the same gamma encoded, max normalized form as the hemisphere colours, a little
  //softened by the red and violet that ride with it. The horizontal hemispheres see
  //the aurora from the side and take less of its tint than the one facing up.
  const AURORA_AMBIENT_COLOR = new THREE.Color(0.45, 1.0, 0.35);
  const AURORA_AMBIENT_SCALE = 0.45;
  const AURORA_AMBIENT_SATURATION = 3.0;
  const AURORA_AMBIENT_SIDE_TINT = 0.6;

  //The hemisphere lights above come from the CLEAR sky's tables. Under clouds the sky
  //light is another colour and level altogether -- grey and dim under an overcast --
  //so every one of them takes the clouds' tint (CloudRenderer.skyLightTint: the mean
  //sky light with the clouds over the mean without). The ground colours too: what the
  //ground bounces up under a deck is the deck's light. Applied to the colours, not the
  //intensity, so the ambient floor and ceiling still clamp the clear sky's level. Shaders
  //reading these lights then only shade one spot against the deck as a whole
  //(starryCloudSkyVisibilityFrom in starry-world-lighting-pars.glsl).
  this.cloudSkyLightTinted = false;
  const applyCloudSkyTint = function(){
    const cloudRenderer = skyDirector.renderers.cloudRenderer;
    self.cloudSkyLightTinted = !!(cloudRenderer && cloudRenderer.skyLightTintLive);
    if(!self.cloudSkyLightTinted){
      return;
    }
    const tint = cloudRenderer.skyLightTint;
    [self.xAxisHemisphericalLight, self.yAxisHemisphericalLight, self.zAxisHemisphericalLight].forEach(function(light){
      light.color.r *= tint.x;
      light.color.g *= tint.y;
      light.color.b *= tint.z;
      light.groundColor.r *= tint.x;
      light.groundColor.g *= tint.y;
      light.groundColor.b *= tint.z;
    });
  };

  this.tick = function(lightingState){
    const sunRadius = Math.sin(sunRenderer.sunAngularRadiusInRadians * skyState.sun.scale);
    const dominantLightIsSun = skyState.sun.position.y >= -sunRadius;
    self.dominantLightIsSun = dominantLightIsSun;

    if(self.useAmbientLUT){
      // -------- LUT-driven path --------
      const sunY  = skyState.sun.position.y;
      const moonY = skyState.moon.position.y;
      sampleLUT(sunAmbientLUT,  sunY,  sunSample);
      sampleLUT(moonAmbientLUT, moonY, moonSample);

      // Combine sun and moon contributions (linear superposition, weighted by
      // each source's current intensity scale relative to the LUT's bake-time
      // peak). Both weights are split per channel and modulated by the
      // Eclipse-Shadow LuT integrated color so the SH ambient dims AND tints
      // during a solar OR lunar eclipse -- otherwise an occluded source would
      // still illuminate the scene as if uneclipsed.
      const sunWeight0  = skyState.sun.intensity  * skyState.sun.horizonFade  / PEAK_SCAT_SUN;
      const moonWeight0 = skyState.moon.intensity * skyState.moon.horizonFade / PEAK_SCAT_MOON;
      const sunWeightR  = sunWeight0  * solarEclipseLightingModifier.x;
      const sunWeightG  = sunWeight0  * solarEclipseLightingModifier.y;
      const sunWeightB  = sunWeight0  * solarEclipseLightingModifier.z;
      const moonWeightR = moonWeight0 * lunarEclipseLightingModifier.x;
      const moonWeightG = moonWeight0 * lunarEclipseLightingModifier.y;
      const moonWeightB = moonWeight0 * lunarEclipseLightingModifier.z;
      const lunarEclipseMax = Math.max(lunarEclipseLightingModifier.x, lunarEclipseLightingModifier.y, lunarEclipseLightingModifier.z);
      const solarEclipseMax = Math.max(solarEclipseLightingModifier.x, solarEclipseLightingModifier.y, solarEclipseLightingModifier.z);
      const eclipseMax  = dominantLightIsSun ? solarEclipseMax : lunarEclipseMax;

      // Direct (dominant) light color from transmittance * intensity.
      // skyState.sun.intensity is already 10*(linear/1300), peaks ~10 at noon - fine as-is.
      // skyState.moon.intensity is 500*(linear), calibrated for the sky scattering shader;
      // for direct-lighting we want the raw value (~1 at full moon) to match the worker
      // pipeline's calc - otherwise transmittance * 500 saturates all RGB channels to 1
      // and the lunarEclipseLightingModifier (default ~(1, 0.5, 0.1) outside an eclipse)
      // turns white moonlight into pure orange.
      const dominantY = dominantLightIsSun ? sunY : moonY;
      sampleTransmittance(dominantY, cameraHeightDefault, transmittanceScratch);
      const dominantIntensity = dominantLightIsSun
        ? skyState.sun.intensity
        : skyState.moon.intensity / 500.0;
      const directR = Math.min(1.0, Math.max(0, transmittanceScratch[0] * dominantIntensity));
      const directG = Math.min(1.0, Math.max(0, transmittanceScratch[1] * dominantIntensity));
      const directB = Math.min(1.0, Math.max(0, transmittanceScratch[2] * dominantIntensity));

      // Ground-bounce contribution to the X/Z/Y- hemis (matches C++ behavior).
      // Tint/dim by the dominant source's eclipse modifier so an eclipsed sun
      // or moon doesn't bounce normal full-intensity light off the ground.
      const groundY = Math.max(dominantY, 0);
      const eMod = dominantLightIsSun ? solarEclipseLightingModifier : lunarEclipseLightingModifier;
      const bounceR = directR * eMod.x;
      const bounceG = directG * eMod.y;
      const bounceB = directB * eMod.z;
      const rGround = groundY * bounceR * groundColorLinear[0];
      const gGround = groundY * bounceG * groundColorLinear[1];
      const bGround = groundY * bounceB * groundColorLinear[2];

      // Compose 6 hemi colors by combining sun and moon SH coefficients (27 * RGB)
      // and evaluating cosine-convolved SH at the 6 cardinal axes (in bake frame:
      // sun was on +X, hemi positions are rotated to follow runtime sun azimuth
      // further down). Values are linear; gamma + max-normalize happens after the
      // ground-bounce mix.
      // SH layout is [R0, G0, B0, R1, G1, B1, ..., R8, G8, B8] (k%3 selects channel).
      // Both sun and moon contributions are per-channel weighted so the eclipse
      // modifier tints the SH on both sides (lunar eclipse dims the moon side,
      // solar eclipse dims the sun side).
      const combinedSH = combinedSHScratch;
      for(let k = 0; k < 27; ++k){
        const ch = k % 3;
        const sunW  = ch === 0 ? sunWeightR  : ch === 1 ? sunWeightG  : sunWeightB;
        const moonW = ch === 0 ? moonWeightR : ch === 1 ? moonWeightG : moonWeightB;
        combinedSH[k] = sunSample[k] * sunW + moonSample[k] * moonW;
      }
      const hemi = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
      const axisOut = axisOutScratch;
      evalSHHemi(combinedSH, 0,  1, 0, 0, axisOut); hemi[0]  = axisOut[0]; hemi[1]  = axisOut[1]; hemi[2]  = axisOut[2];
      evalSHHemi(combinedSH, 0,  0, 1, 0, axisOut); hemi[3]  = axisOut[0]; hemi[4]  = axisOut[1]; hemi[5]  = axisOut[2];
      evalSHHemi(combinedSH, 0,  0, 0, 1, axisOut); hemi[6]  = axisOut[0]; hemi[7]  = axisOut[1]; hemi[8]  = axisOut[2];
      evalSHHemi(combinedSH, 0, -1, 0, 0, axisOut); hemi[9]  = axisOut[0]; hemi[10] = axisOut[1]; hemi[11] = axisOut[2];
      evalSHHemi(combinedSH, 0,  0,-1, 0, axisOut); hemi[12] = axisOut[0]; hemi[13] = axisOut[1]; hemi[14] = axisOut[2];
      evalSHHemi(combinedSH, 0,  0, 0,-1, axisOut); hemi[15] = axisOut[0]; hemi[16] = axisOut[1]; hemi[17] = axisOut[2];
      // X+, Z+, X-, Z- average their sky contribution with ground (per C++).
      // Y- is set entirely to ground (per C++).
      const halfMix = (hi, gv) => 0.5 * (hi + gv);
      hemi[0]  = halfMix(hemi[0],  rGround); hemi[1]  = halfMix(hemi[1],  gGround); hemi[2]  = halfMix(hemi[2],  bGround);
      hemi[6]  = halfMix(hemi[6],  rGround); hemi[7]  = halfMix(hemi[7],  gGround); hemi[8]  = halfMix(hemi[8],  bGround);
      hemi[9]  = halfMix(hemi[9],  rGround); hemi[10] = halfMix(hemi[10], gGround); hemi[11] = halfMix(hemi[11], bGround);
      hemi[15] = halfMix(hemi[15], rGround); hemi[16] = halfMix(hemi[16], gGround); hemi[17] = halfMix(hemi[17], bGround);
      hemi[12] = rGround; hemi[13] = gGround; hemi[14] = bGround;

      // Gamma + max-normalize across all 18 channels (C++ does this).
      let maxVal = 1e-9;
      for(let k = 0; k < 18; ++k){
        hemi[k] = Math.pow(Math.max(hemi[k], 0), ONE_OVER_TWO_TWO);
        if(hemi[k] > maxVal) maxVal = hemi[k];
      }
      const oneOverMax = 1.0 / maxVal;
      for(let k = 0; k < 18; ++k) hemi[k] *= oneOverMax;

      // The LUT was baked with the dominant source on world +X. Rotate the X/Z hemi
      // lights' positions to match the dominant light's actual azimuth so the bake-time
      // +X color falls in the right world direction. Y stays at +Y (the bake is symmetric
      // around the Y axis for vertical zenith). Position is computed as a brightness-weighted
      // blend of sun and moon azimuths so the rotation interpolates smoothly through
      // dawn/dusk when both sources are partial.
      const sunAz_x  = skyState.sun.position.x;
      const sunAz_z  = skyState.sun.position.z;
      const moonAz_x = skyState.moon.position.x;
      const moonAz_z = skyState.moon.position.z;
      //Weighted by the sky light each one adds (the constant SH band), so a faint
      //daytime moon barely turns the ambient away from the sun
      const sunLight = sunSample[0] * sunWeightR + sunSample[1] * sunWeightG + sunSample[2] * sunWeightB;
      const moonLight = moonSample[0] * moonWeightR + moonSample[1] * moonWeightG + moonSample[2] * moonWeightB;
      const sShare = Math.max(0.000001, sunLight);
      const mShare = Math.max(0.000001, moonLight);
      let azX = sunAz_x * sShare + moonAz_x * mShare;
      let azZ = sunAz_z * sShare + moonAz_z * mShare;
      const azNorm = Math.sqrt(azX*azX + azZ*azZ) || 1.0;
      azX /= azNorm; azZ /= azNorm;
      //Azimuth is in sky coordinates; world = (-z, y, -x), as in placeSourceLight
      self.xAxisHemisphericalLight.position.set(-azZ, 0, -azX);
      self.zAxisHemisphericalLight.position.set(-azX, 0, azZ);

      self.xAxisHemisphericalLight.color.setRGB(hemi[0], hemi[1], hemi[2]);
      self.yAxisHemisphericalLight.color.setRGB(hemi[3], hemi[4], hemi[5]);
      self.zAxisHemisphericalLight.color.setRGB(hemi[6], hemi[7], hemi[8]);
      self.xAxisHemisphericalLight.groundColor.setRGB(hemi[9],  hemi[10], hemi[11]);
      self.yAxisHemisphericalLight.groundColor.setRGB(hemi[12], hemi[13], hemi[14]);
      self.zAxisHemisphericalLight.groundColor.setRGB(hemi[15], hemi[16], hemi[17]);

      // Sky magnitude -> starsExposure. Magnitude lives at offset 30 in the new
      // SH9 LUT layout (was 21 in the old 6-hemi layout). Magnitude is a scalar
      // brightness; use eclipseMax for the moon side so a darker moon raises
      // starsExposure (stars become more visible when the moon is eclipsed).
      const skyMagnitude = sunSample[30] * sunWeight0 * solarEclipseMax + moonSample[30] * moonWeight0 * lunarEclipseMax;
      skyDirector.exposureVariables.starsExposure = Math.min(6.8 - skyMagnitude, 3.7);

      // Fog color (used by 'normal' atmospheric perspective only). FogColor lives
      // at offsets 27/28/29 in the new SH9 LUT layout. Per-channel eclipse weights
      // so the fog tints red during a deep lunar eclipse.
      if(isNormalLighting){
        const fogR = Math.pow(Math.max(sunSample[27] * sunWeightR + moonSample[27] * moonWeightR, 0), ONE_OVER_TWO_TWO);
        const fogG = Math.pow(Math.max(sunSample[28] * sunWeightG + moonSample[28] * moonWeightG, 0), ONE_OVER_TWO_TWO);
        const fogB = Math.pow(Math.max(sunSample[29] * sunWeightB + moonSample[29] * moonWeightB, 0), ONE_OVER_TWO_TWO);
        // Fog density is set by atmosphere geometry (path * scattering coefficient),
        // not by sky brightness. Sky color drives fog *color* via the LUT-baked hemis.
        self.fog.density = maxFogDensity;
        self.fog.color.setRGB(fogR, fogG, fogB);
      }

      // Directional source light: position, color, intensity.
      const dominantPos = dominantLightIsSun ? skyState.sun.position : skyState.moon.position;
      placeSourceLight(dominantPos.x, dominantPos.y, dominantPos.z);
      // Sun gets physical color (warm sunsets, white noon, etc). Moon gets a fixed
      // cool cinematic tint - the same atmospheric extinction that paints sunsets red
      // would paint a low moon orange, but we perceive moonlight as cool blue-white
      // (Purkinje shift in scotopic vision), and most renderers commit to that.
      //
      // During a lunar eclipse the cool baseline gets modulated by
      // skyState.moon.lightingModifier, which SkyDirector populates each frame from
      // a sample of the Eclipse-Shadow LuT at the moon's center. Outside any
      // eclipse the LuT returns (1, 1, 1), so this is a no-op. Inside the umbra
      // and penumbra it smoothly fades the directional light from cool-blue
      // through orange to deep red - replacing the legacy hard-threshold branch
      // that only kicked in within ~0.2 moon-radii of the antisolar point.
      let colorR, colorG, colorB;
      if(dominantLightIsSun){
        // Apply the solar-eclipse modifier so the directional light dims and
        // re-tints during a solar eclipse (corona-neutral color near totality,
        // smooth gradient through partial). Outside an eclipse the modifier is
        // (1,1,1) and this is a no-op.
        colorR = directR * solarEclipseLightingModifier.x;
        colorG = directG * solarEclipseLightingModifier.y;
        colorB = directB * solarEclipseLightingModifier.z;
      } else {
        colorR = 0.70 * lunarEclipseLightingModifier.x;
        colorG = 0.85 * lunarEclipseLightingModifier.y;
        colorB = 1.00 * lunarEclipseLightingModifier.z;
      }
      self.sourceLight.color.r = colorR;
      self.sourceLight.color.g = colorG;
      self.sourceLight.color.b = colorB;
      // The WASM `_tick_lightingInterpolations` writes max(direct color) into the
      // interpolated lightingState[24] (despite the worker pre-interpolation putting
      // `max(1-direct)` there - WASM remaps the semantic). The original LightingManager
      // multiplies sourceLight.intensity by lightingState[24], so for the LUT path we
      // do the same with max(direct) directly.
      const directMax = Math.max(directR, directG, directB);
      self.sourceLight.intensity = directMax * 0.5 * (dominantLightIsSun ? lightingData.sunIntensity : lightingData.moonIntensity);

      // Ambient gating: smooth-but-permissive curve. The original `clamp(x*2, 0, 0.1) * 10`
      // saturated at 5% - flat from twilight to noon. Pure linear `clamp(x, 0, 1)` is
      // physically truer but visually too dim at sunrise. `clamp(x * 2, 0, 1)` is the
      // happy medium: saturates at lightingMag = 0.5 (sun moderately above horizon)
      // so sunrise/sunset get most of full ambient, while twilight and night still fade
      // out smoothly. The moon's contribution is also attenuated by the eclipse modifier
      // -- a deeply eclipsed moon high in the sky should not floor the ambient intensity
      // at "normal full moon" levels.
      const sunGate  = Math.max(0, skyState.sun.position.y  * 1.5 + 0.3);
      const moonGate = Math.max(0, skyState.moon.position.y * 1.5 + 0.3) * 0.3 * eclipseMax;
      const lightingMag = Math.max(directMax, sunGate, moonGate);
      const intensityModifier = Math.min(Math.max(lightingMag * 2.0, 0.0), 1.0);
      let indirectLightIntensity = Math.min(Math.max(lightingData.ambientIntensity * intensityModifier * 0.15, lightingData.minimumAmbientLighting), lightingData.maximumAmbientLighting);

      //The aurora lights the scene too, green from above, on top of whatever else is
      //lighting it: a steady Kp 5 display nearly triples the moonless night floor,
      //and a great storm in breakup lights it to near half of daylight's ambient,
      //cinematic rather than photometric. It only counts in the dark, and the
      //ambient takes the aurora's colour in proportion to its share of the light,
      //so a moonlit night hardly turns and a moonless storm turns green.
      const auroraRenderer = skyDirector.renderers.auroraRenderer;
      if(auroraRenderer && auroraRenderer.ambientStrength > 0.0){
        const darkness = 1.0 - intensityModifier;
        const a = auroraRenderer.ambientStrength;
        const auroraAmbient = darkness * lightingData.ambientIntensity * 0.15 * AURORA_AMBIENT_SCALE * a / (a + AURORA_AMBIENT_SATURATION);
        if(auroraAmbient > 0.0){
          const auroraShare = auroraAmbient / (indirectLightIntensity + auroraAmbient);
          indirectLightIntensity = Math.min(indirectLightIntensity + auroraAmbient, lightingData.maximumAmbientLighting);
          self.yAxisHemisphericalLight.color.lerp(AURORA_AMBIENT_COLOR, auroraShare);
          self.xAxisHemisphericalLight.color.lerp(AURORA_AMBIENT_COLOR, AURORA_AMBIENT_SIDE_TINT * auroraShare);
          self.xAxisHemisphericalLight.groundColor.lerp(AURORA_AMBIENT_COLOR, AURORA_AMBIENT_SIDE_TINT * auroraShare);
          self.zAxisHemisphericalLight.color.lerp(AURORA_AMBIENT_COLOR, AURORA_AMBIENT_SIDE_TINT * auroraShare);
          self.zAxisHemisphericalLight.groundColor.lerp(AURORA_AMBIENT_COLOR, AURORA_AMBIENT_SIDE_TINT * auroraShare);
        }
      }

      self.xAxisHemisphericalLight.intensity = indirectLightIntensity;
      self.yAxisHemisphericalLight.intensity = indirectLightIntensity;
      self.zAxisHemisphericalLight.intensity = indirectLightIntensity;
      applyCloudSkyTint();
      return;
    }

    // -------- Worker-driven fallback path (original) --------
    if(isNormalLighting){
      self.fogColorVector.fromArray(lightingState, 21);
      // Fog density is set by atmosphere geometry, not sky brightness - see LUT path.
      self.fog.density = maxFogDensity;
      self.fog.color.copy(self.fogColorVector);
    }

    placeSourceLight(lightingState[25], lightingState[26], lightingState[27]);
    // Apply whichever eclipse modifier matches the dominant light source:
    // solar during day (sun-dominant), lunar at night (moon-dominant).
    const fbMod = dominantLightIsSun ? solarEclipseLightingModifier : lunarEclipseLightingModifier;
    self.sourceLight.color.r = fbMod.x * lightingState[18];
    self.sourceLight.color.g = fbMod.y * lightingState[19];
    self.sourceLight.color.b = fbMod.z * lightingState[20];
    self.sourceLight.intensity = lightingState[24] * 0.5 * (dominantLightIsSun ? lightingData.sunIntensity : lightingData.moonIntensity);

    // The worker doesn't separate sun and moon contributions in
    // lightingState[0..17], so we apply whichever eclipse modifier matches the
    // dominant source wholesale -- it picks up the right behavior at night
    // (lunar) and during day (solar). The LUT path above does this more
    // precisely with per-source SH weighting; this fallback is approximate.
    const fallbackEclipseR = fbMod.x;
    const fallbackEclipseG = fbMod.y;
    const fallbackEclipseB = fbMod.z;
    const fallbackEclipseMax = Math.max(fallbackEclipseR, fallbackEclipseG, fallbackEclipseB);
    self.xAxisHemisphericalLight.color.setRGB(
      lightingState[0] * fallbackEclipseR,
      lightingState[1] * fallbackEclipseG,
      lightingState[2] * fallbackEclipseB);
    self.yAxisHemisphericalLight.color.setRGB(
      lightingState[3] * fallbackEclipseR,
      lightingState[4] * fallbackEclipseG,
      lightingState[5] * fallbackEclipseB);
    self.zAxisHemisphericalLight.color.setRGB(
      lightingState[6] * fallbackEclipseR,
      lightingState[7] * fallbackEclipseG,
      lightingState[8] * fallbackEclipseB);
    self.xAxisHemisphericalLight.groundColor.setRGB(
      lightingState[9]  * fallbackEclipseR,
      lightingState[10] * fallbackEclipseG,
      lightingState[11] * fallbackEclipseB);
    self.yAxisHemisphericalLight.groundColor.setRGB(
      lightingState[12] * fallbackEclipseR,
      lightingState[13] * fallbackEclipseG,
      lightingState[14] * fallbackEclipseB);
    self.zAxisHemisphericalLight.groundColor.setRGB(
      lightingState[15] * fallbackEclipseR,
      lightingState[16] * fallbackEclipseG,
      lightingState[17] * fallbackEclipseB);
    const intensityModifier = Math.min(Math.max(lightingState[24] * 2.0, 0.0), 0.1) * 10.0 * fallbackEclipseMax;
    const indirectLightIntensity = Math.min(Math.max(lightingData.ambientIntensity * intensityModifier * 0.15, lightingData.minimumAmbientLighting), lightingData.maximumAmbientLighting);
    self.xAxisHemisphericalLight.intensity = indirectLightIntensity;
    self.yAxisHemisphericalLight.intensity = indirectLightIntensity;
    self.zAxisHemisphericalLight.intensity = indirectLightIntensity;
    applyCloudSkyTint();
  }
};

StarrySky.AssetManager = function(skyDirector){
  this.skyDirector = skyDirector;
  this.data = {};
  this.images = {
    moonImages: {},
    starImages: {},
    blueNoiseImages: {},
    auroraImages: {},
    milkyWayImages: {},
    haloImages: {},
    solarEclipseImage: null,
    eclipseShadowLUTImage: null
  };
  const starrySkyComponent = skyDirector.parentComponent;

  //------------------------
  //Capture all the information from our child elements for our usage here.
  //------------------------
  //Get all of our tags
  let tagLists = [];
  const skyLocationTags = starrySkyComponent.el.getElementsByTagName('sky-location');
  tagLists.push(skyLocationTags);
  const skyTimeTags = starrySkyComponent.el.getElementsByTagName('sky-time');
  tagLists.push(skyTimeTags);
  const skyAtmosphericParametersTags = starrySkyComponent.el.getElementsByTagName('sky-atmospheric-parameters');
  tagLists.push(skyAtmosphericParametersTags);
  const skyLightingTags = starrySkyComponent.el.getElementsByTagName('sky-lighting');
  tagLists.push(skyLightingTags);
  const skyAuroraTags = starrySkyComponent.el.getElementsByTagName('sky-aurora');
  tagLists.push(skyAuroraTags);
  const skyCloudTags = starrySkyComponent.el.getElementsByTagName('sky-clouds');
  tagLists.push(skyCloudTags);
  const skyMilkyWayTags = starrySkyComponent.el.getElementsByTagName('sky-milky-way');
  tagLists.push(skyMilkyWayTags);
  const skyHalosTags = starrySkyComponent.el.getElementsByTagName('sky-halos');
  tagLists.push(skyHalosTags);
  tagLists.forEach(function(tags){
    if(tags.length > 1){
      console.error(`The <a-starry-sky> tag can only contain 1 tag of type <${tags[0].tagName}>. ${tags.length} found.`);
    }
  });
  //These are excluded from our search above :D
  const skyAssetsTags = starrySkyComponent.el.getElementsByTagName('sky-assets-dir');

  //Now grab each of or our elements and check for events.
  this.starrySkyComponent = starrySkyComponent;
  this.skyDataSetsLoaded = 0;
  this.skyDataSetsLength = 0;
  this.skyLocationTag;
  this.hasSkyLocationTag = false;
  this.skyTimeTag;
  this.hasSkyTimeTag = false;
  this.skyAtmosphericParametersTag;
  this.hasSkyAtmosphericParametersTag = false;
  this.skyLightingTag;
  this.hasSkyLightingTag = false;
  this.skyAssetsTags;
  this.hasSkyAssetsTag = false;
  this.hasLoadedImages = false;
  this.readyForTickTock = false;
  this.loadSkyDataHasNotRun = true;
  this.tickSinceLastUpdateRequest = 5;
  this.numberOfTexturesLoaded = 0;
  this.totalNumberOfTextures;
  const self = this;

  //Blits the five staged lunar maps into the layers of one texture array and hands back
  //its texture. Layer order is the order of `moonTextures`, and it is mirrored by the
  //MOON_*_LAYER constants in atmosphere-pass.glsl -- the two lists must not drift apart.
  //
  //The staging textures are disposed on the way out: they have been copied onto the GPU
  //already, and holding them would keep the memory this consolidation is meant to recover.
  this.buildMoonTextureArray = function(renderer, moonTextures, stagingTextures, size){
    const builder = StarrySky.TextureArrayBuilder;
    const arrayRenderTarget = builder.build({
      width: size,
      height: size,
      layers: moonTextures.length,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      magFilter: THREE.LinearFilter,
      minFilter: THREE.LinearMipmapLinearFilter,
      format: THREE.RGBAFormat,
      //The sources are 8 bit PNG and WebP. Uploading them as float, as we used to, spends
      //four times the memory to store exactly the same values -- a sampler returns b/255
      //either way, and it is the sampler's precision qualifier, not the storage type, that
      //decides whether that value survives.
      type: THREE.UnsignedByteType,
      colorSpace: THREE.LinearSRGBColorSpace,
      anisotropy: 4,
      generateMipmaps: true
    });

    for(let i = 0; i < moonTextures.length; ++i){
      builder.copyTextureToLayer(renderer, arrayRenderTarget, i, stagingTextures[moonTextures[i]]);
    }

    const moonMaps = builder.finalize(renderer, arrayRenderTarget);

    for(let i = 0; i < moonTextures.length; ++i){
      stagingTextures[moonTextures[i]].dispose();
      delete stagingTextures[moonTextures[i]];
    }

    this.images.moonImages.moonMaps = moonMaps;
    return moonMaps;
  };

  //Unpacks the halo atlas -- one WebP holding every halo layer in a grid of tiles -- into a
  //sampler2DArray, one tile per layer, in the layer order src/python/halo-baker/bake.py
  //wrote them (and halo-functions.glsl reads them): the random population, then a plate
  //layer per sun elevation step, then a column layer per step.
  //
  //The whole family is one sampler however many layers it has, which is the point: the sky
  //dome is already carrying stars, the Milky Way, clouds and aurora against a guaranteed
  //sixteen texture units. The layers keep bilinear filtering and no mips, because a tile
  //of an atlas would bleed into its neighbour under both and a layer of an array cannot.
  //
  //The atlas is staged with NearestFilter so each layer texel takes exactly one atlas
  //texel, and disposed once it has been blitted. Its bytes are the baker's gamma 2 encoded
  //radiance, never colour, so LinearSRGBColorSpace stops three decoding them on the way.
  this.buildHaloTextureArray = function(renderer, atlasTexture, atlas){
    const builder = StarrySky.TextureArrayBuilder;
    const numberOfLayers = 1 + 2 * atlas.elevationLayers;
    const numberOfRows = Math.ceil(numberOfLayers / atlas.columns);
    const arrayRenderTarget = builder.build({
      width: atlas.tileWidth,
      height: atlas.tileHeight,
      layers: numberOfLayers,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      magFilter: THREE.LinearFilter,
      minFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      colorSpace: THREE.LinearSRGBColorSpace,
      generateMipmaps: false
    });

    //Layer row 0 is psi = 0, the top row of a tile. A loaded image is flipped so that its top
    //row sits at v = 1, hence the 1 - .. below. The layer's pixel centres land exactly on the
    //atlas's, so with Nearest this is a byte for byte copy.
    const blitMaterial = builder.createMaterial([
      'precision highp float;',
      'uniform sampler2D atlasTexture;',
      'uniform vec2 tile;',
      'uniform vec2 grid;',
      'void main(){',
      '  vec2 layerUV = gl_FragCoord.xy / resolution.xy;',
      '  gl_FragColor = texture(atlasTexture, vec2((tile.x + layerUV.x) / grid.x, 1.0 - (tile.y + layerUV.y) / grid.y));',
      '}'
    ].join('\n'), {
      atlasTexture: {value: atlasTexture},
      tile: {value: new THREE.Vector2()},
      grid: {value: new THREE.Vector2(atlas.columns, numberOfRows)}
    });

    for(let i = 0; i < numberOfLayers; ++i){
      blitMaterial.uniforms.tile.value.set(i % atlas.columns, Math.floor(i / atlas.columns));
      builder.renderLayer(renderer, arrayRenderTarget, i, blitMaterial);
    }
    blitMaterial.dispose();
    atlasTexture.dispose();

    const haloMaps = builder.finalize(renderer, arrayRenderTarget);
    this.images.haloImages.haloMaps = haloMaps;
    return haloMaps;
  };

  //Asynchronously load all of our images because, we don't care about when these load
  this.loadImageAssets = async function(renderer){
    //Just use our THREE Texture Loader for now
    const textureLoader = new THREE.TextureLoader();

    //Every load goes through here. A request that fails used to leave its promise pending
    //forever with nothing in the console, so a single dropped star map meant a silent sky
    //with no stars. Now a failure is retried a couple of times with a short back-off, and
    //only then rejected, loudly. A cube map can report one error per face, so each attempt
    //only acts on the first one it hears.
    const MAX_LOAD_ATTEMPTS = 3;
    const loadWithRetry = function(loader, path, onLoad, onError){
      let attempt = 1;
      const tryLoad = function(){
        let attemptHasFailed = false;
        loader.load(path, onLoad, undefined, function(err){
          if(attemptHasFailed){
            return;
          }
          attemptHasFailed = true;
          if(attempt < MAX_LOAD_ATTEMPTS){
            attempt += 1;
            console.warn(`Could not load ${path}, retrying (attempt ${attempt} of ${MAX_LOAD_ATTEMPTS}).`);
            setTimeout(tryLoad, 250 * attempt);
          }
          else{
            console.error(`Could not load ${path} after ${MAX_LOAD_ATTEMPTS} attempts.`, err);
            onError(err);
          }
        });
      };
      tryLoad();
    };

    //The amount of star texture data: the color map, the hash cube map and the three
    //star data tiers. Each of those five bumps numberOfTexturesLoaded exactly once.
    const numberOfStarTextures = 5;

    //Load all of our moon textures
    const moonTextures = ['moonDiffuseMap', 'moonNormalMap', 'moonRoughnessMap', 'moonApertureSizeMap', 'moonApertureOrientationMap'];
    const numberOfMoonTextures = moonTextures.length;
    const numberOfBlueNoiseTextures = 5;
    const oneSolarEclipseImage = 1;
    const oneEclipseShadowLUT = 1;
    //Emission + absorption, but only when the band is switched on -- a disabled
    //Milky Way should not cost the user a download.
    const milkyWayEnabled = this.data.skyMilkyWay.milkyWayEnabled;
    const numberOfMilkyWayTextures = milkyWayEnabled ? 2 : 0;
    //One atlas image, whatever the number of halo layers, and only when halos are switched on.
    const halosEnabled = this.data.skyHalos.halosEnabled;
    const numberOfHaloTextures = halosEnabled ? 1 : 0;
    this.totalNumberOfTextures = numberOfMoonTextures + numberOfStarTextures + numberOfBlueNoiseTextures + oneSolarEclipseImage + oneEclipseShadowLUT + numberOfMilkyWayTextures + numberOfHaloTextures;

    //All five lunar maps are 512x512, share their filtering and wrapping, and are sampled
    //at the same UV, so they are one family and collapse into a single sampler2DArray.
    //That is four texture units back for the moon pass, which was asking for nineteen
    //against a guaranteed sixteen.
    //
    //Each map loads as a staging texture that exists only to be blitted into its layer and
    //then disposed. Staging wants NearestFilter and no mips: the blit is 1:1, so nearest
    //makes it byte-exact, and mips on a texture we are about to throw away are wasted work.
    //The array itself carries the filtering the moon actually renders with.
    const MOON_MAP_SIZE = 512;
    const moonStagingTextures = {};
    let numberOfMoonTexturesLoaded = 0;

    //Recursive based functional for loop, with asynchronous execution because
    //Each iteration is not dependent upon the last, but it's just a set of similiar code
    //that can be run in parallel.
    (async function createNewMoonTexturePromise(i){
      let next = i + 1;
      if(next < numberOfMoonTextures){
        createNewMoonTexturePromise(next);
      }

      let texturePromise = new Promise(function(resolve, reject){
        loadWithRetry(textureLoader, StarrySky.assetPaths[moonTextures[i]], resolve, reject);
      });
      texturePromise.then(function(texture){
        //Fill in the details of our staging texture
        texture.format = THREE.RGBAFormat;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.magFilter = THREE.NearestFilter;
        texture.minFilter = THREE.NearestFilter;
        texture.generateMipmaps = false;
        texture.colorSpace = THREE.LinearSRGBColorSpace;
        moonStagingTextures[moonTextures[i]] = texture;

        numberOfMoonTexturesLoaded += 1;
        if(numberOfMoonTexturesLoaded === numberOfMoonTextures){
          const moonMaps = self.buildMoonTextureArray(renderer, moonTextures, moonStagingTextures, MOON_MAP_SIZE);

          //If the renderer already exists, go in and update the uniform
          if(self.skyDirector?.renderers?.moonRenderer?.moonMaterial !== undefined){
            self.skyDirector.renderers.moonRenderer.moonMaterial.uniforms.moonMaps.value = moonMaps;
          }
        }

        self.numberOfTexturesLoaded += 1;
        if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
          self.hasLoadedImages = true;
        }
      }, function(err){
        console.error(err);
      });
    })(0);

    //Load the halo atlas and unpack it into a texture array.
    if(halosEnabled){
      const haloTexturePromise = new Promise(function(resolve, reject){
        loadWithRetry(textureLoader, StarrySky.assetPaths.haloAtlas, resolve, reject);
      });
      haloTexturePromise.then(function(texture){
        texture.format = THREE.RGBAFormat;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.magFilter = THREE.NearestFilter;
        texture.minFilter = THREE.NearestFilter;
        texture.generateMipmaps = false;
        texture.colorSpace = THREE.LinearSRGBColorSpace;

        const haloMaps = self.buildHaloTextureArray(renderer, texture, self.data.skyHalos.atlas);

        //If the renderer already exists, go in and update the uniform
        if(self.skyDirector?.renderers?.atmosphereRenderer?.atmosphereMaterial?.uniforms?.haloMaps !== undefined){
          self.skyDirector.renderers.atmosphereRenderer.atmosphereMaterial.uniforms.haloMaps.value = haloMaps;
        }

        self.numberOfTexturesLoaded += 1;
        if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
          self.hasLoadedImages = true;
        }
      }, function(err){
        console.error(`Could not load the halo atlas from ${StarrySky.assetPaths.haloAtlas}. Run src/python/halo-baker/run.sh to bake it, or point <sky-halo-atlas> somewhere that has it.`, err);
      });
    }

    //Load our Milky Way maps -- emission (unresolved galactic starlight) and
    //absorption (interstellar dust). Both are equirectangular in galactic
    //coordinates and are sampled with a single UV, so they must share their
    //wrapping and filtering: repeat in S because galactic longitude wraps at
    //l=180, clamp in T because latitude does not.
    if(milkyWayEnabled){
      const milkyWayMaps = [
        {assetKey: 'milkyWayEmissionMap', uniformName: 'milkyWayEmissionMap'},
        {assetKey: 'milkyWayAbsorptionMap', uniformName: 'milkyWayAbsorptionMap'}
      ];
      for(let i = 0; i < milkyWayMaps.length; ++i){
        const milkyWayMap = milkyWayMaps[i];
        const milkyWayTexturePromise = new Promise(function(resolve, reject){
          loadWithRetry(textureLoader, StarrySky.assetPaths[milkyWayMap.assetKey], resolve, reject);
        });
        milkyWayTexturePromise.then(function(texture){
          texture.wrapS = THREE.RepeatWrapping;
          texture.wrapT = THREE.ClampToEdgeWrapping;
          texture.magFilter = THREE.LinearFilter;
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.generateMipmaps = true;
          //The band is grazed at shallow angles across most of the sky, which is
          //exactly where trilinear filtering smears it into a grey smudge.
          texture.anisotropy = 4;
          //These carry brightness and optical depth, not color -- no sRGB decode.
          texture.colorSpace = THREE.LinearSRGBColorSpace;
          self.images.milkyWayImages[milkyWayMap.assetKey] = texture;

          if(self.skyDirector?.renderers?.moonRenderer?.moonMaterial !== undefined){
            self.skyDirector.renderers.atmosphereRenderer.atmosphereMaterial.uniforms[milkyWayMap.uniformName].value = texture;
            skyDirector.renderers.moonRenderer.moonMaterial.uniforms[milkyWayMap.uniformName].value = texture;
          }

          self.numberOfTexturesLoaded += 1;
          if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
            self.hasLoadedImages = true;
          }
        }, function(err){
          console.error(err);
        });
      }
    }

    //Load our star color LUT
    let texturePromise = new Promise(function(resolve, reject){
      loadWithRetry(textureLoader, StarrySky.assetPaths.starColorMap, resolve, reject);
    });
    texturePromise.then(function(texture){
      //Fill in the details of our texture
      texture.format = THREE.RGBAFormat;
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.magFilter = THREE.LinearFilter;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.colorSpace = THREE.LinearSRGBColorSpace;
      texture.generateMipmaps = true;
      //Swap this tomorrow and implement custom mip-maps
      self.images.starImages.starColorMap = texture;

      //If the renderer already exists, go in and update the uniform
      //I presume if the moon renderer is loaded the atmosphere renderer is loaded as well
      if(self.skyDirector?.renderers?.moonRenderer?.moonMaterial !== undefined){
        const atmosphereTextureRef = self.skyDirector.renderers.atmosphereRenderer.atmosphereMaterial.uniforms.starColorMap;
        atmosphereTextureRef.value = texture;

        const moonTextureRef = skyDirector.renderers.moonRenderer.moonMaterial.uniforms.starColorMap;
        moonTextureRef.value = texture;
      }

      self.numberOfTexturesLoaded += 1;
      if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
        self.hasLoadedImages = true;
      }
    }, function(err){
      console.error(err);
    });

    //Set up our star hash cube map
    const loader = new THREE.CubeTextureLoader();

    let texturePromise2 = new Promise(function(resolve, reject){
      loadWithRetry(loader, StarrySky.assetPaths.starHashCubemap, resolve, reject);
    });
    texturePromise2.then(function(cubemap){
      //Make sure that our cubemap is using the appropriate settings
      cubemap.format = THREE.RGBAFormat;
      cubemap.magFilter = THREE.NearestFilter;
      cubemap.minFilter = THREE.NearestFilter;
      cubemap.colorSpace = THREE.LinearSRGBColorSpace;

      self.numberOfTexturesLoaded += 1;
      if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
        self.hasLoadedImages = true;
      }
      self.images.starImages.starHashCubemap = cubemap;

      if(self.skyDirector?.renderers?.moonRenderer?.moonMaterial !== undefined){
        const atmosphereCubemapRef = self.skyDirector.renderers.atmosphereRenderer.atmosphereMaterial.uniforms.starHashCubemap;
        atmosphereCubemapRef.value = cubemap;

        const moonCubemapRef = self.skyDirector.renderers.moonRenderer.moonMaterial.uniforms.starHashCubemap;
        moonCubemapRef.value = cubemap;
      }
    }, function(err){
      console.error(err);
    });

    //Load all of our dim star data maps
    let numberOfDimStarChannelsLoaded = 0;
    const channels = ['r', 'g', 'b', 'a'];
    const dimStarChannelImages = {r: null, g: null, b: null, a: null};
    //Recursive based functional for loop, with asynchronous execution because
    //Each iteration is not dependent upon the last, but it's just a set of similiar code
    //that can be run in parallel.
    (async function createNewDimStarTexturePromise(i){
      const next = i + 1;
      if(next < 4){
        createNewDimStarTexturePromise(next);
      }

      const texturePromise = new Promise(function(resolve, reject){
        loadWithRetry(textureLoader, StarrySky.assetPaths.dimStarDataMaps[i], resolve, reject);
      });
      texturePromise.then(function(texture){
        //Fill in the details of our texture
        texture.format = THREE.RGBAFormat;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.magFilter = THREE.NearestFilter;
        texture.minFilter = THREE.NearestFilter;
        texture.colorSpace = THREE.LinearSRGBColorSpace;
        dimStarChannelImages[channels[i]] = texture;

        numberOfDimStarChannelsLoaded += 1;
        if(numberOfDimStarChannelsLoaded === 4){
          //Create our Star Library LUTs if it does not exists
          let skyDirector = self.skyDirector;
          if(skyDirector.stellarLUTLibrary === undefined){
            skyDirector.stellarLUTLibrary = new StarrySky.LUTlibraries.StellarLUTLibrary(skyDirector.assetManager.data, skyDirector.renderer, skyDirector.scene);
          }

          //Create our texture from these four textures
          const starDataArray = skyDirector.stellarLUTLibrary.dimStarMapPass(dimStarChannelImages.r, dimStarChannelImages.g, dimStarChannelImages.b, dimStarChannelImages.a);

          //And send it off as a uniform for our atmospheric renderer
          //I presume if the moon renderer is loaded the atmosphere renderer is loaded as well
          //The array is only handed back once all three tiers have been baked into it, so
          //this stays null until then rather than pointing at half-filled layers.
          if(starDataArray !== undefined && skyDirector?.renderers?.moonRenderer?.moonMaterial !== undefined){
            skyDirector.renderers.atmosphereRenderer.atmosphereMaterial.uniforms.starData.value = starDataArray;
            skyDirector.renderers.moonRenderer.moonMaterial.uniforms.starData.value = starDataArray;
          }

          self.numberOfTexturesLoaded += 1;
          if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
            self.hasLoadedImages = true;
          }
        }
      }, function(err){
        console.error(err);
      });
    })(0);

    //Load all of our bright star data maps
    let numberOfMedStarChannelsLoaded = 0;
    let medStarChannelImages = {r: null, g: null, b: null, a: null};
    //Recursive based functional for loop, with asynchronous execution because
    //Each iteration is not dependent upon the last, but it's just a set of similiar code
    //that can be run in parallel.
    (async function createNewMedStarTexturePromise(i){
      let next = i + 1;
      if(next < 4){
        createNewMedStarTexturePromise(next);
      }

      let texturePromise = new Promise(function(resolve, reject){
        loadWithRetry(textureLoader, StarrySky.assetPaths.medStarDataMaps[i], resolve, reject);
      });
      texturePromise.then(function(texture){
        //Fill in the details of our texture
        texture.format = THREE.RGBAFormat;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.magFilter = THREE.NearestFilter;
        texture.minFilter = THREE.NearestFilter;
        texture.colorSpace = THREE.LinearSRGBColorSpace;
        medStarChannelImages[channels[i]] = texture;

        numberOfMedStarChannelsLoaded += 1;
        if(numberOfMedStarChannelsLoaded === 4){
          //Create our Star Library LUTs if it does not exists
          let skyDirector = self.skyDirector;
          if(skyDirector.stellarLUTLibrary === undefined){
            skyDirector.stellarLUTLibrary = new StarrySky.LUTlibraries.StellarLUTLibrary(skyDirector.assetManager.data, skyDirector.renderer, skyDirector.scene);
          }

          //Create our texture from these four textures
          const starDataArray = skyDirector.stellarLUTLibrary.medStarMapPass(medStarChannelImages.r, medStarChannelImages.g, medStarChannelImages.b, medStarChannelImages.a);

          //And send it off as a uniform for our atmospheric renderer
          //I presume if the moon renderer is loaded the atmosphere renderer is loaded as well
          if(starDataArray !== undefined && skyDirector?.renderers?.moonRenderer?.moonMaterial !== undefined){
            skyDirector.renderers.atmosphereRenderer.atmosphereMaterial.uniforms.starData.value = starDataArray;
            skyDirector.renderers.moonRenderer.moonMaterial.uniforms.starData.value = starDataArray;
          }

          self.numberOfTexturesLoaded += 1;
          if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
            self.hasLoadedImages = true;
          }
        }
      }, function(err){
        console.error(err);
      });
    })(0);

    //Load all of our bright star data maps
    let numberOfBrightStarChannelsLoaded = 0;
    let brightStarChannelImages = {r: null, g: null, b: null, a: null};
    //Recursive based functional for loop, with asynchronous execution because
    //Each iteration is not dependent upon the last, but it's just a set of similiar code
    //that can be run in parallel.
    (async function createNewBrightStarTexturePromise(i){
      let next = i + 1;
      if(next < 4){
        createNewBrightStarTexturePromise(next);
      }

      let texturePromise = new Promise(function(resolve, reject){
        loadWithRetry(textureLoader, StarrySky.assetPaths.brightStarDataMaps[i], resolve, reject);
      });
      texturePromise.then(function(texture){
        //Fill in the details of our texture
        texture.format = THREE.RGBAFormat;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.magFilter = THREE.NearestFilter;
        texture.minFilter = THREE.NearestFilter;
        texture.colorSpace = THREE.LinearSRGBColorSpace;
        brightStarChannelImages[channels[i]] = texture;

        numberOfBrightStarChannelsLoaded += 1;
        if(numberOfBrightStarChannelsLoaded === 4){
          //Create our Star Library LUTs if it does not exists
          const skyDirector = self.skyDirector;
          if(skyDirector.stellarLUTLibrary === undefined){
            skyDirector.stellarLUTLibrary = new StarrySky.LUTlibraries.StellarLUTLibrary(skyDirector.assetManager.data, skyDirector.renderer, skyDirector.scene);
          }

          //Create our texture from these four textures
          const starDataArray = skyDirector.stellarLUTLibrary.brightStarMapPass(brightStarChannelImages.r, brightStarChannelImages.g, brightStarChannelImages.b, brightStarChannelImages.a);

          //And send it off as a uniform for our atmospheric renderer
          //I presume if the moon renderer is loaded the atmosphere renderer is loaded as well
          if(starDataArray !== undefined && skyDirector?.renderers?.moonRenderer?.moonMaterial !== undefined){
            skyDirector.renderers.atmosphereRenderer.atmosphereMaterial.uniforms.starData.value = starDataArray;
            skyDirector.renderers.moonRenderer.moonMaterial.uniforms.starData.value = starDataArray;
          }

          self.numberOfTexturesLoaded += 1;
          if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
            self.hasLoadedImages = true;
          }
        }
      }, function(err){
        console.error(err);
      });
    })(0);

    //Load blue noise textures
    //Recursive based functional for loop, with asynchronous execution because
    //Each iteration is not dependent upon the last, but it's just a set of similiar code
    //that can be run in parallel.
    (async function createNewBlueNoiseTexturePromise(i){
      let next = i + 1;
      if(next < numberOfBlueNoiseTextures){
        createNewBlueNoiseTexturePromise(next);
      }

      let texturePromise = new Promise(function(resolve, reject){
        loadWithRetry(textureLoader, StarrySky.assetPaths['blueNoiseMaps'][i], resolve, reject);
      });
      texturePromise.then(function(texture){
        //Fill in the details of our texture
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.format = THREE.RGBAFormat;
        texture.generateMipmaps = true;
        texture.magFilter = THREE.LinearFilter;
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        texture.colorSpace = THREE.LinearSRGBColorSpace;
        self.images.blueNoiseImages[i] = texture;

        self.numberOfTexturesLoaded += 1;
        if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
          self.hasLoadedImages = true;
        }
      }, function(err){
        console.error(err);
      });
    })(0);


    let solarEclipseTexturePromise = new Promise(function(resolve, reject){
      loadWithRetry(textureLoader, StarrySky.assetPaths.solarEclipseMap, resolve, reject);
    });
    solarEclipseTexturePromise.then(function(texture){
      //Fill in the details of our texture
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.generateMipmaps = true;
      texture.magFilter = THREE.LinearFilter;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.colorSpace = THREE.LinearSRGBColorSpace;
      self.images.solarEclipseImage = texture;

      //If the renderer already exists, go in and update the uniform
      //I presume if the moon renderer is loaded the atmosphere renderer is loaded as well
      if(self.skyDirector?.renderers?.SunRenderer !== undefined){
        const atmosphereTextureRef = self.skyDirector.renderers.atmosphereRenderer.atmosphereMaterial.uniforms.solarEclipseMap;
        atmosphereTextureRef.value = texture;
      }

      self.numberOfTexturesLoaded += 1;
      if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
        self.hasLoadedImages = true;
      }
    }, function(err){
      console.error(err);
    });

    //Eclipse-Shadow LuT (Schneegans 2025 parameterization). Sampled by the
    //moon shader to give the umbra its wavelength-dependent shadow color.
    //Baked offline in linear-light RGB but stored as sRGB-encoded 8-bit PNG
    //for precision in the dark umbra range -- Three.js auto-decodes back to
    //linear via colorSpace = SRGBColorSpace. ClampToEdge so we don't wrap
    //past the LuT's coordinate domain.
    let eclipseShadowLUTPromise = new Promise(function(resolve, reject){
      loadWithRetry(textureLoader, StarrySky.assetPaths.eclipseShadowLUT, resolve, reject);
    });
    eclipseShadowLUTPromise.then(function(texture){
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.generateMipmaps = false;
      texture.magFilter = THREE.LinearFilter;
      texture.minFilter = THREE.LinearFilter;
      texture.colorSpace = THREE.SRGBColorSpace;
      self.images.eclipseShadowLUTImage = texture;

      //CPU-side copy of the LuT pixels so SkyDirector / LightingManager can
      //sample it without a GPU round-trip. We need this for the directional
      //light color (which gets multiplied into the scene's lighting on the
      //CPU) and for the atmosphere shader's moonLightColor uniform (which
      //tints sky scattering by the eclipse color).
      const img = texture.image;
      if(img && img.width > 0){
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        self.eclipseShadowLUTWidth = img.width;
        self.eclipseShadowLUTHeight = img.height;
        self.eclipseShadowLUTPixels = ctx.getImageData(0, 0, img.width, img.height).data;
      }

      if(self.skyDirector?.renderers?.moonRenderer !== undefined){
        const moonUniforms = self.skyDirector.renderers.moonRenderer.moonMaterial.uniforms;
        if(moonUniforms.eclipseShadowLUT){
          moonUniforms.eclipseShadowLUT.value = texture;
        }
      }

      self.numberOfTexturesLoaded += 1;
      if(self.numberOfTexturesLoaded === self.totalNumberOfTextures){
        self.hasLoadedImages = true;
      }
    }, function(err){
      console.error(err);
    });

    //Load any additional textures
  }

  //CPU-side bilinear sample of the Eclipse-Shadow LuT, returning linear-light
  //RGB as a 3-element array. Returns null if the LuT isn't loaded yet.
  //u, v are clamped to [0, 1]. The PNG file has v=1 at the top (umbra row at
  //the bottom, matching Figure 9 of the Schneegans paper), so we flip the
  //v axis when indexing pixels.
  const srgbToLinear = function(c){
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  this.sampleEclipseShadowLUT = function(u, v){
    const pixels = self.eclipseShadowLUTPixels;
    if(!pixels){
      return null;
    }
    const w = self.eclipseShadowLUTWidth;
    const h = self.eclipseShadowLUTHeight;
    u = Math.max(0.0, Math.min(1.0, u));
    v = Math.max(0.0, Math.min(1.0, v));
    const xPixel = u * (w - 1);
    const yPixel = (1.0 - v) * (h - 1);
    const x0 = Math.floor(xPixel);
    const y0 = Math.floor(yPixel);
    const x1 = Math.min(x0 + 1, w - 1);
    const y1 = Math.min(y0 + 1, h - 1);
    const fx = xPixel - x0;
    const fy = yPixel - y0;
    const i00 = (y0 * w + x0) * 4;
    const i10 = (y0 * w + x1) * 4;
    const i01 = (y1 * w + x0) * 4;
    const i11 = (y1 * w + x1) * 4;
    const out = [0, 0, 0];
    for(let i = 0; i < 3; ++i){
      const c00 = srgbToLinear(pixels[i00 + i] / 255.0);
      const c10 = srgbToLinear(pixels[i10 + i] / 255.0);
      const c01 = srgbToLinear(pixels[i01 + i] / 255.0);
      const c11 = srgbToLinear(pixels[i11 + i] / 255.0);
      const top = c00 * (1.0 - fx) + c10 * fx;
      const bot = c01 * (1.0 - fx) + c11 * fx;
      out[i] = top * (1.0 - fy) + bot * fy;
    }
    return out;
  };

  //Internal function for loading our sky data once the DOM is ready
  this.loadSkyData = function(){
    if(self.loadSkyDataHasNotRun){
      //Don't run this twice
      self.loadSkyDataHasNotRun = false;

      //Now that we have verified our tags, let's grab the first one in each.
      const defaultValues = self.starrySkyComponent.defaultValues;
      self.data.skyLocationData = self.hasSkyLocationTag ? self.skyLocationTag.data : defaultValues.location;
      self.data.skyTimeData = self.hasSkyTimeTag ? self.skyTimeTag.data : defaultValues.time;
      if(self.data.skyTimeData.utcOffset === null){
        //Stored negated, like <sky-utc-offset>: hours to add to local time to get UTC
        self.data.skyTimeData.utcOffset = -Math.round(self.data.skyLocationData.longitude / 15.0);
      }
      self.data.skyAtmosphericParameters = self.hasSkyAtmosphericParametersTag ? self.skyAtmosphericParametersTag.data : defaultValues.skyAtmosphericParameters;
      self.data.skyLighting = self.hasSkyLightingTag ? self.skyLightingTag.data : defaultValues.lighting;
      self.data.skyAurora = self.hasAuroraTag ? self.skyAuroraTag.data : defaultValues.skyAurora;
      self.data.skyCloud = self.hasCloudTag ? self.skyCloudTag.data : defaultValues.skyCloud;
      self.data.skyMilkyWay = self.hasMilkyWayTag ? self.skyMilkyWayTag.data : defaultValues.skyMilkyWay;
      //A page that has not loaded SkyHalos.js has no halo defaults; it just gets no halos.
      self.data.skyHalos = self.hasHalosTag ? self.skyHalosTag.data : (defaultValues.skyHalos ?? {halosEnabled: false});
      self.data.skyAssetsData = self.hasSkyAssetsTag ? StarrySky.assetPaths : StarrySky.DefaultData.skyAssets;
      self.loadImageAssets(self.skyDirector.renderer);
      skyDirector.assetManagerInitialized = true;
      skyDirector.initializeSkyDirectorWebWorker();
    }
  };

  //This is the function that gets called each time our data loads.
  //In the event that we have loaded everything the number of tags should
  //equal the number of events.
  let checkIfNeedsToLoadSkyData = function(){
    self.skyDataSetsLoaded += 1;
    if(self.skyDataSetsLoaded >= self.skyDataSetsLength){
      self.loadSkyData();
    }
  };

  //Closure to simplify our code below to avoid code duplication.
  function checkIfAllHTMLDataLoaded(tag){
    if(tag.skyDataLoaded){
      checkIfNeedsToLoadSkyData();
    }
    else{
      //Count each tag once, ignoring events bubbling up from nested tags
      tag.addEventListener('Sky-Data-Loaded', function(e){
        if(e.target === tag){
          checkIfNeedsToLoadSkyData();
        }
      });
    }
  }

  let activeTags = [];
  if(skyLocationTags.length === 1){
    this.skyDataSetsLength += 1;
    this.skyLocationTag = skyLocationTags[0];
    this.hasSkyLocationTag = true;
    hasSkyDataLoadedEventListener = false;
    activeTags.push(this.skyLocationTag);
  }
  if(skyTimeTags.length === 1){
    this.skyDataSetsLength += 1;
    this.skyTimeTag = skyTimeTags[0];
    this.hasSkyTimeTag = true;
    activeTags.push(this.skyTimeTag);
  }
  if(skyAtmosphericParametersTags.length === 1){
    this.skyDataSetsLength += 1;
    this.skyAtmosphericParametersTag = skyAtmosphericParametersTags[0];
    this.hasSkyAtmosphericParametersTag = true;
    activeTags.push(this.skyAtmosphericParametersTag);
  }
  if(skyAssetsTags.length > 0){
    this.skyDataSetsLength += skyAssetsTags.length;
    this.skyAssetsTags = skyAssetsTags;
    this.hasSkyAssetsTag = true;
    for(let i = 0; i < skyAssetsTags.length; ++i){
      activeTags.push(skyAssetsTags[i]);
    }
  }
  if(skyLightingTags.length === 1){
    this.skyDataSetsLength += 1;
    this.skyLightingTag = skyLightingTags[0];
    this.hasSkyLightingTag = true;
    activeTags.push(this.skyLightingTag);
  }
  if(skyAuroraTags.length === 1){
    this.skyDataSetsLength += 1;
    this.skyAuroraTag = skyAuroraTags[0];
    this.hasAuroraTag = true;
    activeTags.push(this.skyAuroraTag);
  }
  if(skyCloudTags.length === 1){
    this.skyDataSetsLength += 1;
    this.skyCloudTag = skyCloudTags[0];
    this.hasCloudTag = true;
    activeTags.push(this.skyCloudTag);
  }
  if(skyMilkyWayTags.length === 1){
    this.skyDataSetsLength += 1;
    this.skyMilkyWayTag = skyMilkyWayTags[0];
    this.hasMilkyWayTag = true;
    activeTags.push(this.skyMilkyWayTag);
  }
  if(skyHalosTags.length === 1){
    this.skyDataSetsLength += 1;
    this.skyHalosTag = skyHalosTags[0];
    this.hasHalosTag = true;
    activeTags.push(this.skyHalosTag);
  }
  for(let i = 0; i < activeTags.length; ++i){
    checkIfAllHTMLDataLoaded(activeTags[i]);
  }

  if(this.skyDataSetsLength === 0 || this.skyDataSetsLoaded === this.skyDataSetsLength){
    this.loadSkyData();
  }
};

StarrySky.SkyDirector = function(parentComponent, webWorkerURI){
  this.skyDirectorWASMIsReady = false;
  this.skyInterpolatorWASMIsReady = false;
  this.assetManagerInitialized = false;
  this.lightingManager = false;
  this.skyState;
  this.EVENT_INITIALIZE_SKY_STATE = 0;
  this.EVENT_INITIALIZATION_SKY_STATE_RESPONSE = 1;
  this.EVENT_UPDATE_LATEST_SKY_STATE = 2;
  this.EVENT_RETURN_LATEST_SKY_STATE = 3;
  this.EVENT_INITIALIZE_AUTOEXPOSURE = 4;
  this.EVENT_INITIALIZATION_AUTOEXPOSURE_RESPONSE = 5;
  this.EVENT_UPDATE_AUTOEXPOSURE = 6;
  this.EVENT_RETURN_AUTOEXPOSURE = 7;
  const RADIUS_OF_SKY = 5000.0;
  const BYTES_PER_32_BIT_FLOAT = 4;
  const NUMBER_OF_FLOATS = 27;
  const NUMBER_OF_ROTATIONAL_OBJECTS = 7;
  const NUMBER_OF_HORIZON_FADES = 2;
  const NUMBER_OF_PARALLACTIC_ANGLES = 1;
  const NUMBER_OF_LUNAR_ECLIPSE_UNIFORMS = 8;
  const NUMBER_OF_ROTATIONAL_TRANSFORMATIONS = NUMBER_OF_ROTATIONAL_OBJECTS * 2;
  const NUMBER_OF_ROTATION_OUTPUT_VALUES = NUMBER_OF_ROTATIONAL_OBJECTS * 3;
  const START_OF_LUNAR_ECLIPSE_INDEX = NUMBER_OF_HORIZON_FADES + NUMBER_OF_PARALLACTIC_ANGLES;
  const NUMBER_OF_ROTATIONALLY_DEPENDENT_OUTPUT_VALUES = NUMBER_OF_HORIZON_FADES + NUMBER_OF_PARALLACTIC_ANGLES + NUMBER_OF_LUNAR_ECLIPSE_UNIFORMS;
  const NUMBER_OF_LINEAR_INTERPOLATIONS = 12;
  const NUMBER_OF_LIGHTING_COLOR_CHANNELS = 25;
  const NUMBER_OF_LIGHTING_OUT_VALUES = 35;
  const LINEAR_ARRAY_START = NUMBER_OF_ROTATIONAL_TRANSFORMATIONS + 1;
  const LINEAR_ARRAY_END = LINEAR_ARRAY_START + NUMBER_OF_LINEAR_INTERPOLATIONS + 1;
  const COLOR_ARRAY_START = LINEAR_ARRAY_END + 1;
  const COLOR_ARRAY_END = COLOR_ARRAY_START + NUMBER_OF_LIGHTING_COLOR_CHANNELS + 1;
  const TOTAL_BYTES_FOR_WORKER_BUFFERS = BYTES_PER_32_BIT_FLOAT * NUMBER_OF_FLOATS;
  const ONE_MINUTE = 60.0;
  const HALF_A_SECOND = 0.5;
  const FOUR_SECONDS = 4.0;
  const TWENTY_MINUTES = 20.0 * ONE_MINUTE;
  const PI_OVER_TWO = Math.PI * 0.5;
  const DEG_2_RAD = 0.017453292519943295769236907684886;
  let transferableInitialStateBuffer = new ArrayBuffer(TOTAL_BYTES_FOR_WORKER_BUFFERS);
  this.transferableFinalStateBuffer = new ArrayBuffer(TOTAL_BYTES_FOR_WORKER_BUFFERS);
  this.finalStateFloat32Array = new Float32Array(this.transferableFinalStateBuffer);
  this.astroPositions_0_ptr;
  this.astroPositions_f_ptr;
  this.rotatedAstroPositions_ptr;
  this.rotatedAstroPositions;
  this.astronomicalLinearValues_0_ptr;
  this.astronomicalLinearValues_f_ptr;
  this.astronomicalLinearValues_ptr;
  this.astronomicalLinearValues;
  this.rotatedAstroDependentValues;
  this.lightingColorValues_0_ptr;
  this.lightingColorValues_f_ptr;
  this.lightingColorValues_ptr;
  this.finalLSRT;
  this.speed;
  this.interpolationT = 0.0;
  this.finalAstronomicalT = TWENTY_MINUTES;
  this.exposureT = 0.0;
  this.time = 0.0;
  this.interpolatedSkyIntensityMagnitude = 1.0;
  this.ready = false;
  this.parentComponent = parentComponent;
  this.renderer = parentComponent.el.sceneEl.renderer;
  this.scene = parentComponent.el.sceneEl.object3D;
  this.assetManager;
  this.LUTLibraries;
  this.renderers;
  this.interpolator = null;
  this.camera;
  this.pixelsPerRadian;
  this.atmosphereLUTLibrary;
  this.stellarLUTLibrary;
  this.sunRendererSize;
  this.moonRendererSize;
  this.dominantLightIsSun0;
  this.dominantLightIsSunf;
  this.dominantLightY0;
  this.dominantLightYf;
  this.exposureVariables = {
    sunPosition: new THREE.Vector3(),
    moonPosition: new THREE.Vector3(),
    sunHorizonFade: 0.0,
    moonHorizonFade: 0.0,
    exposureCoefficient0: 0.0,
    starsExposure: 0.0,
    moonExposure: 0.0,
    exposureCoefficientf: 0.0,
  };
  let transferableIntialLightingFloat32Array;
  this.transferableSkyFinalLightingBuffer;
  this.transferableSkyFinalLightingFloat32Array;
  this.lightingColorBufferf;
  this.lightingColorArrayf;
  this.currentCameraLookAtTarget = new THREE.Vector3();
  this.previousCameraLookAtVector = new THREE.Vector3();
  this.clonedPreviousCameraLookAtVector = new THREE.Vector3();
  this.previousCameraHeight = 0.0;
  this.lookAtInterpolationQuaternion = new THREE.Quaternion();
  this.lookAtInterpolatedQuaternion = new THREE.Quaternion();
  this.randomBlueNoiseTexture = 0;
  this.sunRadius;
  this.moonRadius;
  this.distanceForSolarEclipse;
  // Temporal EMA state for the per-frame jittered Eclipse-Shadow LuT samples.
  // Seeded on the first sampling pass after the LuT is available.
  this._eclipseLutEmaR = 1.0;
  this._eclipseLutEmaG = 1.0;
  this._eclipseLutEmaB = 1.0;
  this._eclipseLutEmaInit = false;

  //Set up our web assembly hooks
  const self = this;

  //Called from the asset manager when all of our assets have finished loading
  //Also colled when our local web assembly has finished loading as both are pre-requisites
  //for running the responses produced by our web worker
  this.initializeSkyDirectorWebWorker = function(){
    if(self.assetManagerInitialized && self.skyInterpolatorWASMIsReady){
      self.sunRadius = Math.sin(this.assetManager.data.skyAtmosphericParameters.sunAngularDiameter * DEG_2_RAD * 0.5);
      self.moonRadius = Math.sin(this.assetManager.data.skyAtmosphericParameters.moonAngularDiameter * DEG_2_RAD * 0.5);
      self.distanceForSolarEclipse = 2.0 * Math.SQRT2 * Math.max(self.sunRadius, self.moonRadius);

      //Post our message to the web worker to get the initial state of our sky
      self.webAssemblyWorker.postMessage({
        eventType: self.EVENT_INITIALIZE_SKY_STATE,
        latitude: self.assetManager.data.skyLocationData.latitude,
        longitude: self.assetManager.data.skyLocationData.longitude,
        date: self.assetManager.data.skyTimeData.date,
        utcOffset: self.assetManager.data.skyTimeData.utcOffset,
        transferableInitialStateBuffer: transferableInitialStateBuffer,
        transferableFinalStateBuffer: self.transferableFinalStateBuffer
      }, [transferableInitialStateBuffer, self.transferableFinalStateBuffer]);

      //Iitialize one of our key constants
      const BASE_RADIUS_OF_SUN = self.assetManager.data.skyAtmosphericParameters.sunAngularDiameter * DEG_2_RAD * 0.5;

      //Initialize our LUTs
      self.atmosphereLUTLibrary = new StarrySky.LUTlibraries.AtmosphericLUTLibrary(self.assetManager.data, self.renderer, self.scene);
      if(self.assetManager.data.skyCloud.cloudsEnabled){
        self.cloudLUTLibrary = new StarrySky.LUTlibraries.CloudLUTLibrary(self.assetManager.data, self.renderer, self.scene);
      }
    }
  }

  this.initializeRenderers = function(){
    if(self.assetManagerInitialized && self.skyDirectorWASMIsReady){
      //Attach our camera, which should be loaded by now.
      const DEG_2_RAD = Math.PI / 180.0;
      self.camera = self.parentComponent.el.sceneEl.camera;
      self.previousCameraHeight = self.camera.position.y;
      //Pixels per radian at the CENTRE of the screen, which is where a perspective
      //projection is densest and therefore the rate an offscreen texture has to match
      //to survive the trip to the screen. The old form paired the operating system's
      //screen width with the camera's VERTICAL field of view, which overstated this by
      //roughly the aspect ratio and ignored the canvas size entirely -- a windowed page
      //on a 4K display was sized as though it filled the display.
      const drawingBufferSize = self.renderer.getDrawingBufferSize(new THREE.Vector2());
      const drawingBufferHeight = drawingBufferSize.y > 0 ? drawingBufferSize.y : screen.height;
      self.pixelsPerRadian = 0.5 * drawingBufferHeight / Math.tan(0.5 * self.camera.fov * DEG_2_RAD);

      //Determine the best texture size for our renderers.
      //
      //The sun and the moon are each drawn into an off screen square whose side
      //is FOUR times the body's own angular diameter. The extra room carries the
      //bloom and the ring of sky that fades the quad into the background, and it
      //means the body itself only ever occupies the middle quarter of the
      //texture. A one texel per pixel target therefore needs FOUR times the
      //body's on screen size, not the body's size.
      //
      //Then supersample. The quad is rotated by the parallactic angle and lands on
      //the screen at an arbitrary sub pixel offset, so a texture built at exactly
      //the screen's rate still loses a good part of an edge to the resample -- and
      //the limb of the moon is one long edge. Two texels per pixel gives the
      //trilinear filter something to average, which is what keeps the limb clean
      //rather than merely dense. The old sizing got roughly this much by accident,
      //through the aspect ratio error above; it is deliberate now.
      //
      //Round UP to a power of two: rounding to the nearest one can halve the
      //resolution, this number is a quality floor rather than an estimate, and the
      //mip chain the supersampling relies on wants clean halvings. The floors are
      //the sizes these renderers used when they were hardcoded, so a default sky
      //never comes out coarser than it did. The cap is where the source art runs
      //out -- the lunar maps are 512x512 across the disk and the disk covers a
      //quarter of the texture, so past 2048 we would only be magnifying texels we
      //already have.
      const QUAD_WIDTHS_PER_BODY_DIAMETER = 4.0;
      const TEXELS_PER_SCREEN_PIXEL = 2.0;
      const textureSizeForQuad = function(bodyAngularDiameterInRadians, minimumSize, maximumSize){
        const texelsAcrossQuad = self.pixelsPerRadian * bodyAngularDiameterInRadians * QUAD_WIDTHS_PER_BODY_DIAMETER * TEXELS_PER_SCREEN_PIXEL;
        const ceiling = texelsAcrossQuad <= 1.0 ? 1 : (1 << (32 - Math.clz32(Math.ceil(texelsAcrossQuad) - 1)));
        return Math.min(Math.max(ceiling, minimumSize), maximumSize);
      };

      const sunAngularDiameterInRadians = self.assetManager.data.skyAtmosphericParameters.sunAngularDiameter * DEG_2_RAD;
      self.sunRendererSize = textureSizeForQuad(sunAngularDiameterInRadians, 256, 2048);

      const moonAngularDiameterInRadians = self.assetManager.data.skyAtmosphericParameters.moonAngularDiameter * DEG_2_RAD;
      self.moonRendererSize = textureSizeForQuad(moonAngularDiameterInRadians, 512, 2048);

      //The cloud map is a stereographic projection of the sky from the nadir (see
      //cloud-march.glsl), so its density in texels per radian is N / (2 K) at the
      //horizon and half that at the zenith. At CLOUD_MAP_TEXELS_PER_PIXEL = 1 the
      //horizon lands at one texel per screen pixel and the zenith at half that.
      //
      //This is THE sharpness-for-speed knob. The ray march runs at half the map's
      //size on each axis, so its cost goes with the square of this value. At 1.0 the
      //march is a quarter of the screen's resolution at the horizon, and the 100 to
      //250m lobes on a cloud 15km away fell under two march texels and blurred
      //away. 1.5 costs 2.25x the march time (measured: the clouds went from 0.75x
      //to 1.35x the cost of the old recipe at 1.0) for lobes that stay crisp. The
      //cap is a memory budget: two half float targets at 1536 are ~38MB, and a
      //headset's pixels per radian would otherwise ask for more. Raise both together.
      //
      //<sky-cloud-resolution> multiplies both: past the cap a finer map would be no
      //finer at all. 4096 is a hard ceiling, ~270MB of targets.
      const cloudResolution = self.assetManager.data.skyCloud.resolution;
      const CLOUD_MAP_TEXELS_PER_PIXEL = 1.5 * cloudResolution;
      const CLOUD_MAP_K = Math.tan(0.5 * 94.0 * DEG_2_RAD);
      const CLOUD_MAP_MIN_SIZE = 768;
      const CLOUD_MAP_MAX_SIZE = Math.min(Math.ceil(1536 * Math.max(cloudResolution, 1.0) / 64.0) * 64, 4096);
      const cloudMapTexels = 2.0 * CLOUD_MAP_K * self.pixelsPerRadian * CLOUD_MAP_TEXELS_PER_PIXEL;
      self.cloudMapSize = Math.min(Math.max(Math.ceil(cloudMapTexels / 64.0) * 64, CLOUD_MAP_MIN_SIZE), CLOUD_MAP_MAX_SIZE);

      //Prepare all of our renderers to display stuff
      self.speed = self.assetManager.data.skyTimeData.speed;
      self.renderers.fogRenderer = new StarrySky.Renderers.FogRenderer(self);
      if(self.assetManager.data.skyCloud.cloudsEnabled){
        self.renderers.cloudRenderer = new StarrySky.Renderers.CloudRenderer(self);
      }
      if(self.assetManager.data.skyAurora.auroraEnabled){
        self.renderers.auroraRenderer = new StarrySky.Renderers.AuroraRenderer(self);
      }
      //After the clouds, whose ground shadow it publishes to the rest of the scene.
      self.renderers.worldLightingRenderer = new StarrySky.Renderers.WorldLightingRenderer(self);
      self.renderers.atmosphereRenderer = new StarrySky.Renderers.AtmosphereRenderer(self);
      self.renderers.sunRenderer = new StarrySky.Renderers.SunRenderer(self);
      self.renderers.moonRenderer = new StarrySky.Renderers.MoonRenderer(self);
      self.renderers.meteringSurveyRenderer = new StarrySky.Renderers.MeteringSurveyRenderer(self);

      //Now set up our auto-exposure system
      self.initializeAutoExposure();
    }
  }

  //WebGL2 only guarantees MAX_TEXTURE_IMAGE_UNITS >= 16, and a program that wants more
  //than a device offers does not link -- silently, with no degraded path. Our moon pass
  //used to ask for nineteen. Counting the samplers three actually linked, rather than the
  //ones our GLSL declares, is the only honest measurement, because the pass shaders are
  //specialized by feature flags and by which branch of the uber-shader they compiled.
  this.auditTextureUnitBudget = function(){
    const renderer = self.renderer;
    const gl = renderer.getContext();
    const textureUnitLimit = gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS);

    const samplerTypes = [gl.SAMPLER_2D, gl.SAMPLER_CUBE, gl.SAMPLER_3D, gl.SAMPLER_2D_ARRAY,
      gl.SAMPLER_2D_SHADOW, gl.SAMPLER_2D_ARRAY_SHADOW, gl.SAMPLER_CUBE_SHADOW,
      gl.INT_SAMPLER_2D, gl.INT_SAMPLER_3D, gl.INT_SAMPLER_CUBE, gl.INT_SAMPLER_2D_ARRAY,
      gl.UNSIGNED_INT_SAMPLER_2D, gl.UNSIGNED_INT_SAMPLER_3D, gl.UNSIGNED_INT_SAMPLER_CUBE,
      gl.UNSIGNED_INT_SAMPLER_2D_ARRAY];

    const countSamplers = function(program){
      let samplerCount = 0;
      const numberOfUniforms = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for(let i = 0; i < numberOfUniforms; ++i){
        const uniformInfo = gl.getActiveUniform(program, i);
        if(uniformInfo !== null && samplerTypes.indexOf(uniformInfo.type) !== -1){
          //An array of samplers occupies one unit per element.
          samplerCount += uniformInfo.size;
        }
      }
      return samplerCount;
    };

    const report = [];
    let worstCount = 0;
    const programs = renderer.info.programs;
    for(let i = 0, numberOfPrograms = programs.length; i < numberOfPrograms; ++i){
      const programInfo = programs[i];
      if(programInfo.program === undefined || programInfo.program === null){
        continue;
      }
      const samplerCount = countSamplers(programInfo.program);
      worstCount = Math.max(worstCount, samplerCount);
      report.push({program: programInfo.name, samplers: samplerCount});
    }

    report.sort(function(a, b){return b.samplers - a.samplers;});
    self.textureUnitAudit = {limit: textureUnitLimit, worstCount: worstCount, programs: report};

    if(worstCount > textureUnitLimit){
      console.error(`A-Starry-Sky: a shader program needs ${worstCount} texture units but this device only offers ${textureUnitLimit}. It will not link, and the sky will not draw.`, report);
    }

    return self.textureUnitAudit;
  };

  this.updateFinalSkyState = function(lsrt_0, lsrt_f){
    //The final state buffer is TRANSFERRED to the worker below and only comes back with its answer
    //(EVENT_RETURN_LATEST_SKY_STATE). Until then it is detached (byteLength 0). A long frame (a page
    //compiling shaders, a tab coming back) moves interpolationT by timeDelta * speed, which can pass the
    //next deadline before the worker has replied: reading the detached buffer then threw
    //"attempting to access detached ArrayBuffer" on every tick. Hold the current state instead; the
    //tick asks again next frame and the update lands as soon as the buffer is home.
    if(!self.transferableFinalStateBuffer || self.transferableFinalStateBuffer.byteLength === 0){
      return;
    }
    //Update the Module Heap and final LSRT
    const intitialLSRT = self.finalLSRT;

    //let strtingPtr2 = self.astroPositions_f_ptr;
    let insertIndex = self.astroPositions_0_ptr / BYTES_PER_32_BIT_FLOAT;
    let copyFromIndex = self.astroPositions_f_ptr / BYTES_PER_32_BIT_FLOAT;
    let copyEndIndex = copyFromIndex + NUMBER_OF_ROTATIONAL_TRANSFORMATIONS;
    Module.HEAPF32.copyWithin(insertIndex, copyFromIndex, copyEndIndex);
    insertIndex = self.astronomicalLinearValues_0_ptr / BYTES_PER_32_BIT_FLOAT;
    copyFromIndex = self.astronomicalLinearValues_f_ptr / BYTES_PER_32_BIT_FLOAT;
    copyEndIndex = copyFromIndex + NUMBER_OF_LINEAR_INTERPOLATIONS;
    Module.HEAPF32.copyWithin(insertIndex, copyFromIndex, copyEndIndex);
    self.finalLSRT = self.finalStateFloat32Array[14];
    Module.HEAPF32.set(self.finalStateFloat32Array.slice(0, NUMBER_OF_ROTATIONAL_TRANSFORMATIONS), self.astroPositions_f_ptr / BYTES_PER_32_BIT_FLOAT);
    Module.HEAPF32.set(self.finalStateFloat32Array.slice(LINEAR_ARRAY_START, LINEAR_ARRAY_END), self.astronomicalLinearValues_f_ptr / BYTES_PER_32_BIT_FLOAT);

    //Set initial values to final values in module and update our final values to the values
    //returned from our worker.
    Module._updateFinalAstronomicalValues(self.astroPositions_f_ptr, self.astronomicalLinearValues_f_ptr);
    self.finalAstronomicalT = self.interpolationT + TWENTY_MINUTES;
    Module._updateAstronomicalTimeData(self.interpolationT, self.finalAstronomicalT, intitialLSRT, self.finalLSRT);

    //Return the final state back to the worker thread so it can determine the state five minutes from now
    self.webAssemblyWorker.postMessage({
      eventType: self.EVENT_UPDATE_LATEST_SKY_STATE,
      transferableFinalStateBuffer: self.transferableFinalStateBuffer
    }, [self.transferableFinalStateBuffer]);
  }

  //Public API for external consumers (e.g. a-water) to access atmospheric LUT textures
  //and sky state for atmospheric perspective rendering.
  this.getAtmosphericLUTs = function(){
    if(!self.atmosphereLUTLibrary || !self.skyState){
      return null;
    }
    return {
      transmittance: self.atmosphereLUTLibrary.transmittance,
      mieInscatteringSum: self.atmosphereLUTLibrary.mieScatteringSum,
      rayleighInscatteringSum: self.atmosphereLUTLibrary.rayleighScatteringSum,
      atmosphereFunctionsString: self.atmosphereLUTLibrary.atmosphereFunctionsString,
      skyState: self.skyState,
      atmosphericParameters: self.assetManager.data.skyAtmosphericParameters,
      blueNoiseTexture: self.assetManager.images.blueNoiseImages[self.randomBlueNoiseTexture]
    };
  };

  //Public API for the world beneath the sky (a-faraway-land, a-water): the clouds'
  //shadow on the ground, as shared uniforms and a GLSL chunk. See
  //WorldLightingRenderer.js for the contract.
  this.getWorldLighting = function(){
    const worldLightingRenderer = self.renderers.worldLightingRenderer;
    return worldLightingRenderer ? worldLightingRenderer.worldLighting : null;
  };

  this.i = 0;

  this.globalCameraPosition = new THREE.Vector3();
  this.tick = function(time, timeDelta){
    if(parentComponent.initialized){
      const timeDeltaInSeconds = timeDelta * 0.001;
      self.exposureT += timeDeltaInSeconds;
      self.time = time * 0.001;
      self.interpolationT += timeDeltaInSeconds * self.speed;

      //Refresh WASM heap views if memory grew (e.g. due to Module._malloc growing the heap)
      if(self.rotatedAstroPositions && Module.HEAPF32.buffer !== self.rotatedAstroPositions.buffer){
        self.rotatedAstroPositions = new Float32Array(Module.HEAPF32.buffer, self.rotatedAstroPositions_ptr, NUMBER_OF_ROTATION_OUTPUT_VALUES);
        self.astronomicalLinearValues = new Float32Array(Module.HEAPF32.buffer, self.astronomicalLinearValues_ptr, NUMBER_OF_LINEAR_INTERPOLATIONS);
        self.rotatedAstroDependentValues = new Float32Array(Module.HEAPF32.buffer, self.rotatedAstroDepedentValues_ptr, NUMBER_OF_ROTATIONALLY_DEPENDENT_OUTPUT_VALUES);
        if(self.lightingColorValues) self.lightingColorValues = new Float32Array(Module.HEAPF32.buffer, self.lightingColorValues_ptr, NUMBER_OF_LIGHTING_OUT_VALUES);
        if(self.lightingColorValuesf) self.lightingColorValuesf = new Float32Array(Module.HEAPF32.buffer, self.lightingColorValues_f_ptr, NUMBER_OF_LIGHTING_COLOR_CHANNELS);
      }

      //Update our sky state
      self.skyState.LSRT = Module._tick_astronomicalInterpolations(self.interpolationT);

      //Get our camera position
      if(self.camera !== self.parentComponent.el.sceneEl.camera){
        //Attach the scene camera if it does not exist yet
        self.camera = self.parentComponent.el.sceneEl.camera;
      }
      const sceneCamera = self.camera;
      sceneCamera.getWorldPosition(self.globalCameraPosition);

      //Update our astronomical positions
      self.skyState.sun.position.fromArray(self.rotatedAstroPositions, 0);
      let sp = self.skyState.sun.position;
      self.skyState.sun.quadOffset.set(-sp.z, sp.y, -sp.x).normalize().multiplyScalar(RADIUS_OF_SKY);
      self.skyState.moon.position.fromArray(self.rotatedAstroPositions, 3);
      let mp = self.skyState.moon.position;
      self.skyState.moon.quadOffset.set(-mp.z, mp.y, -mp.x).normalize().multiplyScalar(RADIUS_OF_SKY);
      self.skyState.moon.parallacticAngle = self.rotatedAstroDependentValues[2] - PI_OVER_TWO;
      self.skyState.mercury.position.fromArray(self.rotatedAstroPositions, 6);
      self.skyState.venus.position.fromArray(self.rotatedAstroPositions, 9);
      self.skyState.mars.position.fromArray(self.rotatedAstroPositions, 12);
      self.skyState.jupiter.position.fromArray(self.rotatedAstroPositions, 15);
      self.skyState.saturn.position.fromArray(self.rotatedAstroPositions, 18);

      //Update our linear values
      const SUN_IRRADIANCE_W_PER_M2 = 1367.0;
      self.skyState.sun.luminosity = 100000.0 * self.astronomicalLinearValues[0] / SUN_IRRADIANCE_W_PER_M2;
      self.skyState.sun.intensity = 10.0 * self.astronomicalLinearValues[0] / SUN_IRRADIANCE_W_PER_M2;
      self.skyState.sun.horizonFade = self.rotatedAstroDependentValues[0];
      self.skyState.sun.scale = self.astronomicalLinearValues[1];
      self.skyState.moon.luminosity = 200.0 * self.astronomicalLinearValues[2];
      self.skyState.moon.intensity = 500.0 * self.astronomicalLinearValues[2];
      self.skyState.moon.horizonFade = self.rotatedAstroDependentValues[1];
      self.skyState.moon.scale = self.astronomicalLinearValues[3];
      self.skyState.moon.earthshineIntensity = self.astronomicalLinearValues[5];
      self.skyState.mercury.intensity = self.astronomicalLinearValues[6];
      self.skyState.venus.intensity = self.astronomicalLinearValues[7];
      self.skyState.mars.intensity = self.astronomicalLinearValues[8];
      self.skyState.jupiter.intensity = self.astronomicalLinearValues[9];
      self.skyState.saturn.intensity = self.astronomicalLinearValues[10];

      //Check if we need to update our final state again
      if(self.interpolationT >= self.finalAstronomicalT){
        self.updateFinalSkyState(self.skyState.LSRT, self.finalStateFloat32Array[14]);
      }

      //Interpolate our log average of the sky intensity
      Module._tick_lightingInterpolations(self.time);
      self.interpolatedSkyIntensityMagnitude = self.lightingColorValues[28];
      self.exposureVariables.starsExposure = Math.min(6.8 - self.interpolatedSkyIntensityMagnitude, 3.7);

      //Update values associated with lunar eclipses
      self.skyState.moon.distanceToEarthsShadowSquared = self.rotatedAstroDependentValues[START_OF_LUNAR_ECLIPSE_INDEX];
      self.skyState.moon.oneOverNormalizedLunarDiameter = self.rotatedAstroDependentValues[START_OF_LUNAR_ECLIPSE_INDEX + 1];
      self.skyState.moon.earthsShadowPosition.fromArray(self.rotatedAstroDependentValues, START_OF_LUNAR_ECLIPSE_INDEX + 2);
      self.skyState.moon.lightingModifier.fromArray(self.rotatedAstroDependentValues, START_OF_LUNAR_ECLIPSE_INDEX + 5);

      //Override the WASM-supplied lightingModifier with the moon's integrated
      //LuT reflectance across the moon disk. We sample the Eclipse-Shadow LuT
      //at the moon's center plus a ring of points at the physical moon radius
      //and average in linear space. The integrated value represents the total
      //flux reflected by the moon (which is what drives scene lighting and
      //the atmospheric halo), and crucially it transitions smoothly through
      //an eclipse: at penumbra ingress only a sliver of the moon is dim, so
      //the average barely drops; at the umbra-edge crossing the average
      //slides gradually rather than jumping at the moon-center threshold.
      //
      //Sampling only at moon center gave "lights go dark almost instantly"
      //the moment moon-center crossed the umbra boundary, even though most
      //of the moon was still in penumbra and reflecting a lot of light.
      //
      //Shadow zone is the PHYSICAL Earth-Moon umbra+penumbra (~1.22 deg
      //radius from antisolar): phi_sun + phi_earth as seen from the moon.
      //Do NOT scale this by the project's cinematic moonAngularDiameter
      //(default 3.15 deg vs the physical ~0.5 deg) -- that would bloat the
      //shadow zone to ~7.4 deg and tint the moon halo every full-moon night.
      //AtmosphereRenderer's moonLightColor uniform aliases skyState.moon.lightingModifier,
      //so this override also tints atmospheric scattering during the eclipse.
      if(self.assetManager && self.assetManager.sampleEclipseShadowLUT){
        const mp = self.skyState.moon.position;
        const sp = self.skyState.sun.position;
        // antisolar = -sun_position
        const ax = -sp.x, ay = -sp.y, az = -sp.z;
        const U_SHADOW_LUNAR = 0.2193;
        const ECLIPSE_SHADOW_RADIUS_RAD = 0.02123;
        const PHYSICAL_MOON_RADIUS_RAD = 0.00452;

        // Build a tangent basis around the moon position to lay sample
        // points on the physical moon disk. Pick an arbitrary perpendicular
        // (use world up as a seed, fall back to world right if degenerate).
        let tx = 0, ty = 1, tz = 0;
        let dotMoonUp = mp.x * tx + mp.y * ty + mp.z * tz;
        if(Math.abs(dotMoonUp) > 0.999){ tx = 1; ty = 0; tz = 0; dotMoonUp = mp.x; }
        // tangent1 = normalize(up - mp * dot(mp, up))
        let t1x = tx - mp.x * dotMoonUp;
        let t1y = ty - mp.y * dotMoonUp;
        let t1z = tz - mp.z * dotMoonUp;
        const t1len = Math.sqrt(t1x*t1x + t1y*t1y + t1z*t1z) || 1.0;
        t1x /= t1len; t1y /= t1len; t1z /= t1len;
        // tangent2 = cross(mp, tangent1)
        const t2x = mp.y * t1z - mp.z * t1y;
        const t2y = mp.z * t1x - mp.x * t1z;
        const t2z = mp.x * t1y - mp.y * t1x;

        // Sample positions: moon center (weight 1) + 8 ring points (weight 0.5
        // each) at the physical moon radius. The ring is randomly rotated and
        // its radius randomly jittered EACH FRAME, so over the temporal EMA
        // window below we get ~16 frames worth of distinct sample positions
        // (~144 effective samples) for the price of 9 LuT lookups per frame.
        // The temporal EMA smooths frame-to-frame variance from the random
        // jitter; jitter coverage gives variance reduction the EMA can latch
        // onto.
        const SAMPLE_COUNT = 9;
        const ringRotation = Math.random() * (2.0 * Math.PI);
        const ringRadiusScale = 0.7 + 0.3 * Math.random();
        const ringR = PHYSICAL_MOON_RADIUS_RAD * ringRadiusScale;
        let sumR = 0, sumG = 0, sumB = 0, sumW = 0;
        let i;
        // Center sample
        {
          const cosD = Math.max(-1.0, Math.min(1.0, mp.x*ax + mp.y*ay + mp.z*az));
          const d = Math.acos(cosD);
          const v = Math.min(1.0, d / ECLIPSE_SHADOW_RADIUS_RAD);
          const lut = self.assetManager.sampleEclipseShadowLUT(U_SHADOW_LUNAR, v);
          if(lut){
            sumR += lut[0]; sumG += lut[1]; sumB += lut[2]; sumW += 1.0;
          }
        }
        for(i = 0; i < 8; i++){
          const angle = ringRotation + i * (Math.PI / 4.0);
          const ox = Math.cos(angle) * ringR;
          const oy = Math.sin(angle) * ringR;
          // sample position in 3D = mp + ox*t1 + oy*t2, then normalize
          let sx = mp.x + ox * t1x + oy * t2x;
          let sy = mp.y + ox * t1y + oy * t2y;
          let sz = mp.z + ox * t1z + oy * t2z;
          const slen = Math.sqrt(sx*sx + sy*sy + sz*sz) || 1.0;
          sx /= slen; sy /= slen; sz /= slen;
          const cosD = Math.max(-1.0, Math.min(1.0, sx*ax + sy*ay + sz*az));
          const d = Math.acos(cosD);
          const v = Math.min(1.0, d / ECLIPSE_SHADOW_RADIUS_RAD);
          const lut = self.assetManager.sampleEclipseShadowLUT(U_SHADOW_LUNAR, v);
          if(lut){
            sumR += lut[0] * 0.5; sumG += lut[1] * 0.5; sumB += lut[2] * 0.5;
            sumW += 0.5;
          }
        }
        if(sumW > 0){
          const frameR = sumR / sumW;
          const frameG = sumG / sumW;
          const frameB = sumB / sumW;
          // Exponential moving average: each new frame contributes ALPHA
          // weight, old EMA value contributes (1 - ALPHA). ALPHA = 1/16
          // gives a ~16-frame effective window (~0.27s real-time at 60fps);
          // older samples decay smoothly to zero weight. On the first tick
          // there's no history yet, so we seed directly to skip the warm-up
          // ramp and avoid a visible "fade-in" on page load.
          const ALPHA = 1.0 / 16.0;
          if(self._eclipseLutEmaInit){
            self._eclipseLutEmaR = self._eclipseLutEmaR * (1.0 - ALPHA) + frameR * ALPHA;
            self._eclipseLutEmaG = self._eclipseLutEmaG * (1.0 - ALPHA) + frameG * ALPHA;
            self._eclipseLutEmaB = self._eclipseLutEmaB * (1.0 - ALPHA) + frameB * ALPHA;
          } else {
            self._eclipseLutEmaR = frameR;
            self._eclipseLutEmaG = frameG;
            self._eclipseLutEmaB = frameB;
            self._eclipseLutEmaInit = true;
          }
          self.skyState.moon.lightingModifier.x = self._eclipseLutEmaR;
          self.skyState.moon.lightingModifier.y = self._eclipseLutEmaG;
          self.skyState.moon.lightingModifier.z = self._eclipseLutEmaB;
        }

        //Solar eclipse: sample the SAME LuT at u = phi_sun / (phi_sun + phi_moon)
        //(physical, ~0.507 for Earth-Moon-Sun -- sun and moon appear nearly
        //the same size from an Earth observer). delta is the angle between
        //the sun and moon as seen from the observer (NOT negated, unlike the
        //lunar case which uses anti-solar). For an Earth-surface observer the
        //moon disk is small enough that a single LuT sample at the moon's
        //center suffices -- no temporal jitter needed.
        const SOLAR_U_SHADOW = 0.507;
        const SOLAR_SHADOW_RADIUS_RAD = 0.00917; // phi_sun + phi_moon physical
        const sx2 = sp.x, sy2 = sp.y, sz2 = sp.z;
        const cosDeltaS = Math.max(-1.0, Math.min(1.0, mp.x*sx2 + mp.y*sy2 + mp.z*sz2));
        const deltaS = Math.acos(cosDeltaS);
        const vS = Math.min(1.0, deltaS / SOLAR_SHADOW_RADIUS_RAD);
        const lutS = self.assetManager.sampleEclipseShadowLUT(SOLAR_U_SHADOW, vS);
        if(lutS){
          self.skyState.sun.lightingModifier.x = lutS[0];
          self.skyState.sun.lightingModifier.y = lutS[1];
          self.skyState.sun.lightingModifier.z = lutS[2];
        }
      }

      //Tick our light positions before we might just use them to set up the next interpolation
      self.lightingManager.tick(self.lightingColorValues);

      //Update our random blue noise texture
      self.randomBlueNoiseTexture = Math.floor(Math.random() * 4.9999);

      //Check if we need to update our auto-exposure final state again.
      //Skipped when the ambient LUT is driving the lighting - the metering survey
      //+ worker round-trip is what we're replacing, and its output (lightingState[])
      //goes unread in that path. Toggling lightingManager.useAmbientLUT to false at
      //runtime is supported only as a fallback at page load; running this block
      //while the LUT path is active would just burn cycles.
      if(!self.lightingManager.useAmbientLUT && self.exposureT >= HALF_A_SECOND && self.transferableSkyFinalLightingBuffer.byteLength !== 0){
        self.exposureT = 0.0;
        //Our colors are normalized and the brightnesses pulled out of them
        //so we need to inject those values back in before updating all of our colors again
        Module._denormalizeSkyIntensity0();
        Module.HEAPF32.set(self.lightingColorValues.slice(0, NUMBER_OF_LIGHTING_COLOR_CHANNELS), self.lightingColorValues_0_ptr / BYTES_PER_32_BIT_FLOAT);
        Module.HEAPF32.set(self.lightingColorArrayf.slice(0, NUMBER_OF_LIGHTING_COLOR_CHANNELS), self.lightingColorValues_f_ptr / BYTES_PER_32_BIT_FLOAT);

        //While we are still on this thread, we need to copy the previous look up vector before it
        //gets changed below, as the upcoming methods invoke async
        this.clonedPreviousCameraLookAtVector.copy(this.previousCameraLookAtVector);
        this.clonedPreviousCameraLookAtVector.normalize();

        //We should also save the last position for the sun to determine if the dominant light is the sun or not
        const sunRadiusf = Math.sin(self.renderers.sunRenderer.sunAngularRadiusInRadians * self.skyState.sun.scale);
        self.dominantLightIsSun0 = true;
        let dominantLightY0 = sp.y;
        if(self.skyState.sun.position.y < -sunRadiusf){
          self.dominantLightIsSun0 = false;
          dominantLightY0 = mp.y;
        }
        self.dominantLightY0 = dominantLightY0;

        //Is this what they mean by dependency injection overload?
        //void updateLightingValues(float skyIntensity0, float skyIntensityf, bool dominantLightIsSun0,
        //bool dominantLightIsSunf, float dominantLightY0, float dominantLightf, float dominantLightIntensity0,
        //float dominantLightIntensityf, float* lightColors0, float* lightColorsf, float t_0, float t_f);
        Module._updateLightingValues(self.interpolatedSkyIntensityMagnitude, self.exposureVariables.exposureCoefficientf,
          self.dominantLightIsSun0, self.dominantLightIsSunf,
          self.dominantLightY0, self.dominantLightYf,
          self.lightingColorValues_ptr, self.lightingColorValues_f_ptr,
          self.time, self.time + HALF_A_SECOND);

        self.updateAutoExposure(timeDeltaInSeconds);

        //Set our previous lookup target
        const cameraLookAtTarget = new THREE.Vector3(self.camera.matrix.elements[8], self.camera.matrix.elements[9], self.camera.matrix.elements[10]);
        self.previousCameraLookAtVector.x = cameraLookAtTarget.x;
        self.previousCameraLookAtVector.y = cameraLookAtTarget.y;
        self.previousCameraLookAtVector.z = cameraLookAtTarget.z;
        this.previousCameraHeight = self.camera.position.y;
      }
    }
  }

  //Prepare our WASM Modules
  this.webAssemblyWorker = new Worker(webWorkerURI);
  this.webAssemblyWorker.addEventListener('message', function(e){
    let postObject = e.data;
    if(postObject.eventType === self.EVENT_RETURN_LATEST_SKY_STATE){
      //Attach our 32 bit float array buffers back to this thread again
      self.transferableFinalStateBuffer = postObject.transferableFinalStateBuffer;
      self.finalStateFloat32Array = new Float32Array(self.transferableFinalStateBuffer);
    }
    else if(postObject.eventType === self.EVENT_INITIALIZATION_SKY_STATE_RESPONSE){
      //Attach our 32 bit float array buffers back to this thread again
      transferableInitialStateBuffer = postObject.transferableInitialStateBuffer;
      self.transferableFinalStateBuffer = postObject.transferableFinalStateBuffer;
      self.finalStateFloat32Array = new Float32Array(self.transferableFinalStateBuffer);
      let initialStateFloat32Array = new Float32Array(transferableInitialStateBuffer);

      //Prepare the heap memory for our interpolation engine
      self.astroPositions_0_ptr = Module._malloc(NUMBER_OF_ROTATIONAL_TRANSFORMATIONS * BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(initialStateFloat32Array.slice(0, NUMBER_OF_ROTATIONAL_TRANSFORMATIONS), self.astroPositions_0_ptr / BYTES_PER_32_BIT_FLOAT);
      self.astroPositions_f_ptr = Module._malloc(NUMBER_OF_ROTATIONAL_TRANSFORMATIONS * BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(self.finalStateFloat32Array.slice(0, NUMBER_OF_ROTATIONAL_TRANSFORMATIONS), self.astroPositions_f_ptr / BYTES_PER_32_BIT_FLOAT);
      self.rotatedAstroPositions_ptr = Module._malloc(NUMBER_OF_ROTATION_OUTPUT_VALUES * BYTES_PER_32_BIT_FLOAT);
      self.rotatedAstroDepedentValues_ptr = Module._malloc(NUMBER_OF_ROTATIONALLY_DEPENDENT_OUTPUT_VALUES * BYTES_PER_32_BIT_FLOAT);

      self.astronomicalLinearValues_0_ptr = Module._malloc(NUMBER_OF_LINEAR_INTERPOLATIONS * BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(initialStateFloat32Array.slice(LINEAR_ARRAY_START, LINEAR_ARRAY_END), self.astronomicalLinearValues_0_ptr / BYTES_PER_32_BIT_FLOAT);
      self.astronomicalLinearValues_f_ptr = Module._malloc(NUMBER_OF_LINEAR_INTERPOLATIONS * BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(self.finalStateFloat32Array.slice(LINEAR_ARRAY_START, LINEAR_ARRAY_END), self.astronomicalLinearValues_f_ptr / BYTES_PER_32_BIT_FLOAT);
      self.astronomicalLinearValues_ptr = Module._malloc(NUMBER_OF_LINEAR_INTERPOLATIONS * BYTES_PER_32_BIT_FLOAT);

      //Setting this buffer is deffered until our lighting worker is complete
      self.lightingColorValues_0_ptr = Module._malloc(NUMBER_OF_LIGHTING_COLOR_CHANNELS * BYTES_PER_32_BIT_FLOAT);
      self.lightingColorValues_f_ptr = Module._malloc(NUMBER_OF_LIGHTING_COLOR_CHANNELS * BYTES_PER_32_BIT_FLOAT);
      self.lightingColorValues_ptr = Module._malloc(NUMBER_OF_LIGHTING_OUT_VALUES * BYTES_PER_32_BIT_FLOAT);

      //Attach references to our interpolated values
      self.rotatedAstroPositions = new Float32Array(Module.HEAPF32.buffer, self.rotatedAstroPositions_ptr, NUMBER_OF_ROTATION_OUTPUT_VALUES);
      self.astronomicalLinearValues = new Float32Array(Module.HEAPF32.buffer, self.astronomicalLinearValues_ptr, NUMBER_OF_LINEAR_INTERPOLATIONS);
      self.rotatedAstroDependentValues = new Float32Array(Module.HEAPF32.buffer, self.rotatedAstroDepedentValues_ptr, NUMBER_OF_ROTATIONALLY_DEPENDENT_OUTPUT_VALUES);

      //Run our sky interpolator to determine our azimuth, altitude and other variables
      let latitude = self.assetManager.data.skyLocationData.latitude;
      const twiceTheSinOfSolarRadius = 2.0 * Math.sin(self.assetManager.data.skyAtmosphericParameters.sunAngularDiameter * DEG_2_RAD * 0.5);
      Module._setupInterpolators(latitude, twiceTheSinOfSolarRadius, self.sunRadius, self.moonRadius, self.distanceForSolarEclipse,
        self.astroPositions_0_ptr, self.rotatedAstroPositions_ptr, self.astronomicalLinearValues_0_ptr,
        self.astronomicalLinearValues_ptr, self.rotatedAstroDepedentValues_ptr);
      Module._updateFinalAstronomicalValues(self.astroPositions_f_ptr, self.astronomicalLinearValues_f_ptr);
      self.finalLSRT = self.finalStateFloat32Array[14];
      self.finalAstronomicalT = self.interpolationT + TWENTY_MINUTES;
      Module._updateAstronomicalTimeData(self.interpolationT, self.finalAstronomicalT, initialStateFloat32Array[14], self.finalLSRT);

      self.skyState = {
        sun: {
          position: new THREE.Vector3(),
          quadOffset: new THREE.Vector3(),
          lightingModifier: new THREE.Vector3(1, 1, 1)
        },
        moon: {
          position: new THREE.Vector3(),
          quadOffset: new THREE.Vector3(),
          distanceToEarthsShadowSquared: 0.0,
          oneOverNormalizedLunarDiameter: 0.0,
          earthsShadowPosition: new THREE.Vector3(),
          lightingModifier: new THREE.Vector3()
        },
        mercury: {
          position: new THREE.Vector3()
        },
        venus: {
          position: new THREE.Vector3()
        },
        mars: {
          position: new THREE.Vector3()
        },
        jupiter: {
          position: new THREE.Vector3()
        },
        saturn: {
          position: new THREE.Vector3()
        }
      };

      //Return the final state back to the worker thread so it can determine the state five minutes from now
      self.webAssemblyWorker.postMessage({
        eventType: self.EVENT_UPDATE_LATEST_SKY_STATE,
        transferableFinalStateBuffer: self.transferableFinalStateBuffer
      }, [self.transferableFinalStateBuffer]);

      //Proceed to renderer setup
      self.skyDirectorWASMIsReady = true;
      self.initializeRenderers();
    }
    else if(postObject.eventType === self.EVENT_INITIALIZATION_AUTOEXPOSURE_RESPONSE){
      //Hook up our intial color buffers that were created on the web worker
      const lightingColorArray0 = postObject.lightingColorArray0;
      self.lightingColorArrayf = postObject.lightingColorArrayf;

      //Set up our lighting color values for the first time
      Module.HEAPF32.set(lightingColorArray0, self.lightingColorValues_0_ptr / BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(self.lightingColorArrayf, self.lightingColorValues_f_ptr / BYTES_PER_32_BIT_FLOAT);
      self.lightingColorValues = new Float32Array(Module.HEAPF32.buffer, self.lightingColorValues_ptr, NUMBER_OF_LIGHTING_OUT_VALUES);

      //Hook up our output lighting value array so we can get back multiple values from interpolating our lighting
      Module._initializeLightingValues(self.lightingColorValues_ptr);
      Module._updateLightingValues(postObject.exposureCoefficient0,  postObject.exposureCoefficientf,
        self.dominantLightIsSun0, self.dominantLightIsSunf,
        postObject.dominantLightY0, postObject.dominantLightYf,
        self.lightingColorValues_0_ptr, self.lightingColorValues_f_ptr,
        self.time, self.time + HALF_A_SECOND);

      //Now re-attach our array for use in the renderer
      self.transferableSkyFinalLightingBuffer = postObject.meteringSurveyFloatArray.buffer;

      //Hook up our results to our interpolator for constant exposure variation
      self.exposureVariables.exposureCoefficient0 = postObject.exposureCoefficient0;
      self.exposureVariables.exposureCoefficientf = postObject.exposureCoefficientf;

      //Hook up lighting values for interpolation for our hemispherical, direct lighting and fog
      self.lightingManager = new StarrySky.LightingManager(self);

      //Pass the data back to the worker to get the next data set
      const deltaT = 1.0 / 60.0; //Presume 60 FPS on this first frame
      self.updateAutoExposure(deltaT);

      self.start();
    }
    else if(postObject.eventType === self.EVENT_RETURN_AUTOEXPOSURE){
      ///Hook up our intial color buffers that were created on the web worker
      self.lightingColorArrayf = postObject.lightingColorArrayf;
      self.lightingColorValuesf = new Float32Array(Module.HEAPF32.buffer, self.lightingColorValues_f_ptr, NUMBER_OF_LIGHTING_COLOR_CHANNELS);

      //Hook up our results to our interpolator for constant exposure variation
      self.exposureVariables.exposureCoefficientf = postObject.exposureCoefficientf;

      //Now re-attach our array for use in the renderer
      self.transferableSkyFinalLightingBuffer = postObject.meteringSurveyFloatArray.buffer;
    }

    return false;
  });

  this.initializeAutoExposure = async function(){
      const meteringTextureSize = self.renderers.meteringSurveyRenderer.meteringSurveyTextureSize;
      const numberOfPixelsInMeteringBuffer = meteringTextureSize * meteringTextureSize;
      const groundColorRef = self.assetManager.data.skyLighting.groundColor;
      const groundColorArray = new Float32Array(3);
      groundColorArray[0] = groundColorRef.red / 255.0;
      groundColorArray[1] = groundColorRef.green / 255.0;
      groundColorArray[2] = groundColorRef.blue / 255.0;

      //Get the initial position of our sun and moon
      //and pass them into our metering survey
      Module._setSunAndMoonTimeTo(0.0);
      self.exposureVariables.sunPosition.fromArray(self.rotatedAstroPositions.slice(0, 3));
      self.exposureVariables.moonPosition.fromArray(self.rotatedAstroPositions.slice(3, 6));
      const sunYPos0 = self.rotatedAstroPositions[1];
      const moonYPos0 = self.rotatedAstroPositions[4];
      const sunRadius0 = Math.sin(self.renderers.sunRenderer.sunAngularRadiusInRadians * self.astronomicalLinearValues[1]);
      const moonRadius0 = Math.sin(self.renderers.moonRenderer.moonAngularRadiusInRadians * self.astronomicalLinearValues[3]);
      const sunIntensity0 = self.astronomicalLinearValues[0];
      const moonIntensity0 = self.astronomicalLinearValues[2];
      self.exposureVariables.sunHorizonFade = self.rotatedAstroDependentValues[0];
      self.exposureVariables.moonHorizonFade = self.rotatedAstroDependentValues[1];
      let skyRenderTarget = self.renderers.meteringSurveyRenderer.render(self.exposureVariables.sunPosition, self.exposureVariables.moonPosition, self.exposureVariables.sunHorizonFade, self.exposureVariables.moonHorizonFade);
      const transferableSkyIntialLightingBuffer = new ArrayBuffer(BYTES_PER_32_BIT_FLOAT * numberOfPixelsInMeteringBuffer * 4);
      const transferableIntialSkyLightingFloat32Array = new Float32Array(transferableSkyIntialLightingBuffer);
      self.renderer.readRenderTargetPixels(skyRenderTarget, 0, 0, meteringTextureSize, meteringTextureSize, transferableIntialSkyLightingFloat32Array);

      //Determine if our sun is the dominant light source when we start
      self.dominantLightIsSun0 = true;
      self.dominantLightY0 = sunYPos0;
      if(sunYPos0 < -sunRadius0){
        self.dominantLightIsSun0 = false;
        self.dominantLightY0 = moonYPos0;
      }

      //Get our position for the sun and moon 2 seconds from now
      Module._setSunAndMoonTimeTo(HALF_A_SECOND * self.speed);
      self.exposureVariables.sunPosition.fromArray(self.rotatedAstroPositions.slice(0, 3));
      self.exposureVariables.moonPosition.fromArray(self.rotatedAstroPositions.slice(3, 6));
      const sunYPosf = self.rotatedAstroPositions[1];
      const moonYPosf = self.rotatedAstroPositions[4];
      const sunRadiusf = Math.sin(self.renderers.sunRenderer.sunAngularRadiusInRadians * self.astronomicalLinearValues[1]);
      const moonRadiusf = Math.sin(self.renderers.moonRenderer.moonAngularRadiusInRadians * self.astronomicalLinearValues[3]);
      const sunIntensityf = self.astronomicalLinearValues[0];
      const moonIntensityf = self.astronomicalLinearValues[2];
      self.exposureVariables.sunHorizonFade = self.rotatedAstroDependentValues[0];
      self.exposureVariables.moonHorizonFade = self.rotatedAstroDependentValues[1];
      skyRenderTarget = self.renderers.meteringSurveyRenderer.render(self.exposureVariables.sunPosition, self.exposureVariables.moonPosition, self.exposureVariables.sunHorizonFade, self.exposureVariables.moonHorizonFade);
      self.transferableSkyFinalLightingBuffer = new ArrayBuffer(BYTES_PER_32_BIT_FLOAT * numberOfPixelsInMeteringBuffer * 4);
      self.transferableSkyFinalLightingFloat32Array = new Float32Array(self.transferableSkyFinalLightingBuffer);
      self.renderer.readRenderTargetPixels(skyRenderTarget, 0, 0, meteringTextureSize, meteringTextureSize, self.transferableSkyFinalLightingFloat32Array);

      //Get the look at target for our camera to see where we are looking
      const cameraLookAtTarget = new THREE.Vector3(self.camera.matrix.elements[8], self.camera.matrix.elements[9], self.camera.matrix.elements[10]);
      self.previousCameraHeight = self.camera.position.y;
      self.previousCameraLookAtVector.x = cameraLookAtTarget.x;
      self.previousCameraLookAtVector.y = cameraLookAtTarget.y;
      self.previousCameraLookAtVector.z = cameraLookAtTarget.z;

      //Determine if our sun is the dominant light source when we end this interpolation
      self.dominantLightIsSunf = true;
      self.dominantLightYf = sunYPosf;
      if(sunYPosf < -sunRadiusf){
        self.dominantLightIsSunf = false;
        self.dominantLightYf = moonYPosf;
      }

      //Pass this information to our web worker to get our exposure value
      self.webAssemblyWorker.postMessage({
        eventType: self.EVENT_INITIALIZE_AUTOEXPOSURE,
        heightOfCamera: self.previousCameraHeight,
        hmdViewX: self.previousCameraLookAtVector.x,
        hmdViewZ: self.previousCameraLookAtVector.z,
        sunYPosition0: sunYPos0,
        sunYPositionf: sunYPosf,
        sunRadius0: sunRadius0,
        sunRadiusf: sunRadiusf,
        sunIntensity0: sunIntensity0,
        sunIntensityf: sunIntensityf,
        moonYPosition0: moonYPos0,
        moonYPositionf: moonYPosf,
        moonRadius0: moonRadius0,
        moonRadiusf: moonRadiusf,
        moonIntensity0: moonIntensity0,
        moonIntensityf: moonIntensityf,
        transmittanceTextureSize: self.atmosphereLUTLibrary.transmittanceTextureSize,
        meteringSurveyTextureSize: self.renderers.meteringSurveyRenderer.meteringSurveyTextureSize,
        meteringSurveyFloatArray0: transferableIntialSkyLightingFloat32Array,
        meteringSurveyFloatArrayf: self.transferableSkyFinalLightingFloat32Array,
        transmittanceTextureLUT: self.atmosphereLUTLibrary.transferableTransmittanceFloat32Array,
        groundColor: groundColorArray
      }, [
        transferableSkyIntialLightingBuffer,
        self.transferableSkyFinalLightingBuffer,
        self.atmosphereLUTLibrary.transferrableTransmittanceBuffer,
        groundColorArray.buffer
      ]);
  }

  this.updateAutoExposure = function(deltaT){
    const meteringTextureSize = self.renderers.meteringSurveyRenderer.meteringSurveyTextureSize;

    Module._setSunAndMoonTimeTo(self.interpolationT + 2.0 * HALF_A_SECOND * self.speed);
    self.exposureVariables.sunPosition.fromArray(self.rotatedAstroPositions.slice(0, 3));
    self.exposureVariables.moonPosition.fromArray(self.rotatedAstroPositions.slice(3, 6));
    self.exposureVariables.sunHorizonFade = self.rotatedAstroDependentValues[0];
    self.exposureVariables.moonHorizonFade = self.rotatedAstroDependentValues[1];
    const sunYPosf = self.rotatedAstroPositions[1];
    const moonYPosf = self.rotatedAstroPositions[4];
    const sunRadiusf = Math.sin(self.renderers.sunRenderer.sunAngularRadiusInRadians * self.astronomicalLinearValues[1]);
    const moonRadiusf = Math.sin(self.renderers.moonRenderer.moonAngularRadiusInRadians * self.astronomicalLinearValues[3]);
    const sunIntensityf = self.astronomicalLinearValues[0];
    const moonIntensityf = self.astronomicalLinearValues[2];
    const renderTarget = self.renderers.meteringSurveyRenderer.render(self.exposureVariables.sunPosition, self.exposureVariables.moonPosition, self.exposureVariables.sunHorizonFade, self.exposureVariables.moonHorizonFade);
    self.transferableSkyFinalLightingFloat32Array = new Float32Array(self.transferableSkyFinalLightingBuffer);
    self.renderer.readRenderTargetPixels(renderTarget, 0, 0, meteringTextureSize, meteringTextureSize, self.transferableSkyFinalLightingFloat32Array);

    //Once we know what the final estimated position will be, we determine if the final dominant light will be the sun
    //or not
    self.dominantLightIsSunf = true;
    self.dominantLightYf = sunYPosf;
    if(sunYPosf < -sunRadiusf){
      self.dominantLightIsSunf = false;
      self.dominantLightYf = moonYPosf;
    }

    //Just use the current cameras position as an estimate for where the camera will be in 0.5 seconds
    self.camera.getWorldDirection( self.currentCameraLookAtTarget );

    //Pass this information to our web worker to get our exposure value
    //This is a dummy post for above
    self.webAssemblyWorker.postMessage({
      eventType: self.EVENT_UPDATE_AUTOEXPOSURE,
      sunYPositionf: sunYPosf,
      moonYPositionf: moonYPosf,
      sunRadiusf: sunRadiusf,
      moonRadiusf: moonRadiusf,
      sunIntensityf: sunIntensityf,
      moonIntensityf: moonIntensityf,
      heightOfCamera: 2.0 * self.camera.position.y - self.previousCameraHeight,
      hmdViewX: self.currentCameraLookAtTarget.x,
      hmdViewZ: self.currentCameraLookAtTarget.z,
      meteringSurveyFloatArrayf: self.transferableSkyFinalLightingFloat32Array
    }, [self.transferableSkyFinalLightingBuffer]);
  }

  this.renderers = {};

  this.start = function(){
    parentComponent.tick = function(time, timeDelta){
      //Run our interpolation engine
      self.tick(time, timeDelta);

      //Update all of our renderers. Clouds and aurora go first: every sky pass samples
      //their maps, and the sun and moon targets render inside their own ticks.
      if(self.renderers.cloudRenderer){
        self.renderers.cloudRenderer.tick(time);
      }
      self.renderers.worldLightingRenderer.tick();
      if(self.renderers.auroraRenderer){
        self.renderers.auroraRenderer.tick(time);
      }
      self.renderers.atmosphereRenderer.firstTick(time);
      self.renderers.sunRenderer.firstTick(time);
      self.renderers.moonRenderer.firstTick(time);

      self.setupNextTick();
    }
    parentComponent.initialized = true;
  }

  this.setupNextTick = function(){
    //Every pass has drawn once by now, so three has linked its programs and there is
    //something real to count.
    self.auditTextureUnitBudget();

    //Notify external consumers that atmospheric LUTs are ready
    document.dispatchEvent(new CustomEvent('starry-sky-atmosphere-ready', {
      detail: { skyDirector: self }
    }));

    parentComponent.tick = function(time, timeDelta){
      //Run our interpolation engine
      self.tick(time, timeDelta);

      //Update all of our renderers, clouds and aurora first (see start above)
      if(self.renderers.cloudRenderer){
        self.renderers.cloudRenderer.tick(time);
      }
      self.renderers.worldLightingRenderer.tick();
      if(self.renderers.auroraRenderer){
        self.renderers.auroraRenderer.tick(time);
      }
      self.renderers.atmosphereRenderer.tick(time);
      self.renderers.sunRenderer.tick(time);
      self.renderers.moonRenderer.tick(time);
      self.renderers.fogRenderer.tick();
    }
  }

  if(document.readyState === "complete" || document.readyState === "interactive"){
    self.assetManager = new StarrySky.AssetManager(self);
  }
  else{
    window.addEventListener('DOMContentLoaded', function(){
      self.assetManager = new StarrySky.AssetManager(self);
    });
  }

  //
  //These hooks are here as user functions because users may wish to
  //disable atmospheric perspective.
  //
  this.disableAtmosphericPerspective = function(){
    self.assetManager.data.atmosphericPerspectiveEnabled = false;
  }

  this.enableAtmosphericPerspective = function(){
    self.assetManager.data.atmosphericPerspectiveEnabled = true;
  }

  function onRuntimeInitialized() {
      self.skyInterpolatorWASMIsReady = true;
      self.initializeSkyDirectorWebWorker();
  }

  //Check if the WASM module has already initialized before we set the callback.
  //This happens when the <script> tag in <head> loads and initializes the module
  //before A-Frame creates this component.
  if(Module['calledRun']){
    onRuntimeInitialized();
  }
  else{
    Module['onRuntimeInitialized'] = onRuntimeInitialized;
  }
}

//Create primitive data associated with this, based off a-sky
//https://github.com/aframevr/aframe/blob/master/src/extras/primitives/primitives/a-sky.js
AFRAME.registerPrimitive('a-starry-sky', AFRAME.utils.extendDeep({}, AFRAME.primitives.getMeshMixin(), {
  // Preset default components. These components and component properties will be attached to the entity out-of-the-box.
  defaultComponents: {
    starryskywrapper: {}
  }
}));

AFRAME.registerComponent('starryskywrapper', {
  defaultValues: StarrySky.DefaultData,
  skyDirector: null,
  initialized: false,
  init: function(){
    this.skyDirector = new StarrySky.SkyDirector(this, this.el.getAttribute('web-worker-src'));
    StarrySky.skyDirectorRef = this.skyDirector;
  },
  tick: function(time, timeDelta){
    /*Do Nothing*/
  }
});

//A sky that was on the page before these scripts loaded was set up before this
//component existed, so attach it now
document.querySelectorAll('a-starry-sky').forEach(function(el){
  el.setAttribute('starryskywrapper', '');
});
