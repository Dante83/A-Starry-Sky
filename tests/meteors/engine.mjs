//Loads a state engine the way the worker does, but in Node: the glue script defines a global Module.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';

export function loadEngine(folder){
  return new Promise(function(resolve, reject){
    const file = path.resolve(folder, 'state-engine.js');
    const Module = {wasmBinary: fs.readFileSync(path.resolve(folder, 'state-engine.wasm')), onRuntimeInitialized: () => resolve(Module), onAbort: reject};
    const wrapped = vm.runInThisContext(`(function(Module, require, module, exports, __filename, __dirname){${fs.readFileSync(file, 'utf8')}\n})`, {filename: file});
    wrapped(Module, createRequire(file), {exports: {}}, {}, file, path.dirname(file));
  });
}
