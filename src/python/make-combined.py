import os, re
import subprocess
import tempfile

#Builds dist/ from the sources below. The version lives in version.txt beside this script
#(just "1.3.0"); to release, edit that one line and rerun. Each build writes
#  a-starry-sky.v<VERSION>.js / .min.js   the versioned bundle, readable and minified
#  a-starry-sky.master.js / .master.min.js the same, under a stable name (overwritten)
#and removes any older a-starry-sky.v*.js / .v*.min.js from dist/.
#Path-anchored: runs from anywhere.

HERE = os.path.dirname(os.path.abspath(__file__))
LIB_NAME = 'a-starry-sky'

def read_version():
    path = os.path.join(HERE, 'version.txt')
    try:
        with open(path, encoding='utf-8') as f:
            version = f.read().strip()
    except OSError:
        raise SystemExit('version.txt not found beside make-combined.py (' + path + ')')
    if version[:1] in ('v', 'V'):
        version = version[1:]
    if not re.match(r'^\d+\.\d+\.\d+$', version):
        raise SystemExit('version.txt must hold major.minor.patch, e.g. 1.3.0 (got %r)' % version)
    return version

def publish(out_dir, lib, version, readable, minified=None):
    #Writes lib.vX.js (+ .min.js when minified is given), overwrites lib.master.js (+ .min.js),
    #then deletes every OTHER version's lib.v*.js / .v*.min.js. Deletion runs only after the
    #writes succeed, so a failed build never leaves dist/ without a bundle.
    os.makedirs(out_dir, exist_ok=True)
    versioned = os.path.join(out_dir, '%s.v%s' % (lib, version))
    master = os.path.join(out_dir, lib + '.master')
    if isinstance(readable, str):
        readable = readable.encode('utf-8')
    outputs = [(versioned + '.js', readable), (master + '.js', readable)]
    if minified is not None:
        outputs += [(versioned + '.min.js', minified), (master + '.min.js', minified)]
    for path, data in outputs:
        with open(path, 'wb') as w:
            w.write(data)
        print('Wrote ' + path)
    current = {os.path.basename(versioned + '.js'), os.path.basename(versioned + '.min.js')}
    stale = re.compile(r'^%s\.v\d+\.\d+\.\d+(\.min)?\.js$' % re.escape(lib))
    for name in sorted(os.listdir(out_dir)):
        if stale.match(name) and name not in current:
            os.remove(os.path.join(out_dir, name))
            print('Removed old ' + name)

def main():
    version = read_version()
    output_dir = os.path.join(HERE, '..', '..', 'dist')

    #Directy and ordered list of files to load
    js_dir = os.path.join(HERE, '..', 'js') + '/'
    js_fil_names = ['three_js_extensions/BufferGeometryUtils.js',\
    'three_js_extensions/Pass.js',\
    'three_js_extensions/CopyShader.js',\
    'three_js_extensions/RenderPass.js',\
    'three_js_extensions/ShaderPass.js',\
    'three_js_extensions/EffectComposer.js',\
    'three_js_extensions/LuminosityHighPassShader.js',\
    'three_js_extensions/UnrealBloom.js',\
    'three_js_extensions/StarrySkyGPUComputeRenderer.js',\
    'StarrySky.js',\
    'components/TextureArrayBuilder.js',\
    'materials/atmosphere/atmosphere-functions.js',\
    'materials/atmosphere/transmittance.js',\
    'materials/atmosphere/single-scattering.js',\
    'materials/atmosphere/inscattering-sum.js',\
    'materials/atmosphere/kth-inscattering.js',\
    'materials/atmosphere/atmosphere-pass.js',\
    'materials/postprocessing/moon-and-sun-output.js',\
    'materials/sun/base-sun-partial.js',\
    'materials/moon/base-moon-partial.js',\
    'materials/stars/star-data-map.js',\
    'materials/stars/milky-way.js',\
    'materials/halos/halo-functions.js',\
    'materials/autoexposure/metering-survey.js',\
    'materials/clouds/cloud-noise.js',\
    'materials/clouds/cloud-density.js',\
    'materials/clouds/cloud-shadow-map.js',\
    'materials/clouds/cloud-ground-shadow-map.js',\
    'materials/clouds/cloud-march.js',\
    'materials/clouds/cloud-resolve.js',\
    'materials/aurora/aurora-march.js',\
    'materials/aurora/aurora-curtain.js',\
    'materials/aurora/aurora-patch.js',\
    'materials/fog/fog-pars.js',\
    'materials/fog/fog.js',\
    'materials/world-lighting/starry-world-lighting-pars.js',\
    'html_tags/HTMLTagUtils.js',\
    'html_tags/SkyAssetsDir.js',\
    'html_tags/SkyLighting.js',\
    'html_tags/SkyAtmosphericParameters.js',\
    'html_tags/SkyLocation.js',\
    'html_tags/SkyTime.js',\
    'html_tags/SkyAurora.js',\
    'html_tags/SkyClouds.js',\
    'html_tags/SkyMilkyWay.js',\
    'html_tags/SkyHalos.js',\
    'html_tags/SkyMeteors.js',\
    'lut_libraries/AtmosphericLUTLibrary.js',\
    'lut_libraries/StellarLUTLibrary.js',\
    'lut_libraries/CloudLUTLibrary.js',\
    'renderers/FogRenderer.js',\
    'renderers/CloudRenderer.js',\
    'renderers/AuroraRenderer.js',\
    'renderers/AtmosphereRenderer.js',\
    'renderers/SunRenderer.js',\
    'renderers/MoonRenderer.js',\
    'renderers/MeteringSurveyRenderer.js',\
    'renderers/WorldLightingRenderer.js',\
    'components/LightingManager.js',\
    'components/AssetManager.js',\
    'components/SkyDirector.js',\
    'primitives/a-starry-sky.js',\
    'components/starry-sky-wrapper.js']

    #Grab the strings for each of these files, and pull out any branches of code related to if(typeof exports !== 'undefined') {..}
    code_blocks = []
    regex = re.compile(r"(if\(typeof\sexports\s.*?\})", re.DOTALL)
    for js_fil_name in js_fil_names:
        fil_path = os.path.abspath(js_dir + js_fil_name)
        code_block = ''
        with open(fil_path, 'r') as f:
            code_block = f.read()
            out_code = re.sub(regex, '', code_block)
            code_blocks = code_blocks + [out_code]

    #The readable bundle is every file concatenated as-is
    readable_code = '\n'.join(code_blocks)

    #Remove comments from our GLSL code to further compress our code for the minified file
    shaderFil = code_blocks[1];
    select_normal_comments = re.compile(r"([\'|\"]\/\/.*[\'|\"],)")
    code_without_normal_comments = re.sub(select_normal_comments, '', shaderFil)
    select_trailing_normal_comments = re.compile(r"([\'|\"].*)(\/\/.*)([\'|\"],)")
    code_without_trailing_normal_comments = re.sub(select_trailing_normal_comments, r"\1\3", code_without_normal_comments)
    select_normal_multiline_comments = re.compile(r"[\'|\"]/\*[^*]*\*+(?:[^/*][^*]*\*+)*/[\'|\"]\,")
    code_without_normal_multiline_comments = re.sub(select_normal_multiline_comments, '', code_without_trailing_normal_comments)
    code_blocks[1] = code_without_normal_multiline_comments
    combined_code = '\n'.join(code_blocks)

    #Write this into a temporary file for usage in the subprocess
    uglified_js = None
    with tempfile.NamedTemporaryFile(suffix='.js') as tmp:
        #Write our temporary file
        tmp.write(combined_code.encode(encoding='ASCII'))
        tmp.flush()

        #Use that temporary file in our sub process
        try:
            proc = subprocess.Popen(['terser', tmp.name], stdout=subprocess.PIPE)
            (out, err) = proc.communicate()
            if proc.returncode == 0 and out:
                uglified_js = out
            else:
                print('terser failed - skipped the .min.js files')
        except FileNotFoundError:
            print('terser not found (npm i -g terser) - skipped the .min.js files')

    publish(os.path.abspath(output_dir), LIB_NAME, version, readable_code, uglified_js)

#Run everything you see above
if __name__ == '__main__':
    main()
