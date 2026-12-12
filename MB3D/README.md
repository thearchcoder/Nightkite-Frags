All formulas from MB3D, decompiled from the binary code in Mandelbulb3D so that it could be converted to GLSL. 

the 3D folder contains formulas with an analytic DE ("3Da") or a gradient DE ("3D")
the 4D folder contains 4d formulas, analytic or gradient
difs folder contains distance ifs formulas
transforms folder contains transformation related formulas that get paired with other fractals
include folder contains the two bases and shared helpers and also the de driver

how did i verify the results were atleast somewhat consistent with MB3D? i compared the 457 mb3d formulas with the original mb3d binary code running in an x86 emulator, to 1e-9 relative, on random inputs with default settings, changed settings and wide ranged settings.
40 formulas were pascal code for MB3D's JIT compiler. They got translated was verified with a pascal interpreter on 1,800 random inputs and settings. That checks the translation, not MB3D's JIT compiler.
All files compile with glslangValidator after Fragmentarium-style preprocessing. Problem is that most of these frags have not been checked by actually rendering them and comparing with MB3D so some of it may not work well.

Problems:
- These formulas: ABoxMapSFold, CylinderHMVoid, CylinderHeightMap, HeightMap2IFS, HeightMapIFS, SphereHMVoid, SphereHeightMap, TorusHMVoid, _MapTranslate all use a image map. Here in fragmentarium these formulas use a procedural image instead.
- Angles beyond 2^50. x87 reduces sin and cos args in a weird way and leaves args beyond 2^63 unchanged. GLSL does neither, meaning settings that use angles that far (like a negative angle scale in TrifoxComplexAngles) give different results.
- ducksIFS, gnarlyIFS, gnarly2IFS and gnarly3IFS (with flip on) read values that MB3D's caller leaves in the stack. here those values are 0.
- GenIntPower and _IntPowRotateC are long (all rotation type and power written out), so they long to compile.