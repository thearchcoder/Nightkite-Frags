#version 330
#include "MathUtils.frag"
#include "DE-Raytracer.frag" 
#info Spheretree fractal variation

uniform int iterations;  slider[1, 13, 50]

float cube_sdf3d(vec3 p, vec3 s) { vec3 q = abs(p) - s; return length(max(q, 0.0)); }

float DE(vec3 z) {
    z /= 2.0;
    
    for (int i = 0; i < iterations; i++) {
        z = abs(z);
        if (z.x - z.y < 0.0) z.xy = z.yx;
        if (z.x - z.z < 0.0) z.xz = z.zx;
        if (z.z - z.y < 0.0) z.zy = z.yz;
        
        // Compute branches
        vec3 z2 = z * 3.0 - vec3(1.0, 0.0, 0.0) * (3.0 - 1.0);
        vec3 z3 = z * 3.0 - vec3(0.5, 0.5, 0.5) * (3.0 - 1.0);
        vec3 z1 = z * 3.0 - vec3(0.5, 0.0, 0.5) * (3.0 - 1.0);
        // Distance of each branch
        float d1 = cube_sdf3d(z1, vec3(0.5));
        float d2 = cube_sdf3d(z2, vec3(0.5));
        float d3 = cube_sdf3d(z3, vec3(0.5));
        
        // Combine branches
        vec3 newz = z1;
        if (d1 < d2 && d1 < d3) newz = z1;
        if (d2 < d1 && d2 < d3) newz = z2; 
        if (d3 < d1 && d3 < d2) newz = z3;
        z = newz;
    }
    
    float d = cube_sdf3d(z, vec3(0.5)) * pow(1.0 / 3.0, float(iterations));
    return d;
}

#preset Default
FOV = 0.4
Eye = 1.56305765,1.43577788,1.21544362
Target = 0.897742821,1.33387718,0.475867779
Up = 0.005841764,0.982945895,-0.140688055
EquiRectangular = false
AutoFocus = false
FocalPlane = 1
Aperture = 0
Gamma = 2.22727275
ToneMapping = 3
Exposure = 1
Brightness = 1
Contrast = 1
AvgLumin = 0.5,0.5,0.5
Saturation = 1.6262136
LumCoeff = 0.2125,0.7154,0.0721
Hue = 0
GaussianWeight = 1
AntiAliasScale = 2
DepthToAlpha = false
ShowDepth = false
DepthMagnitude = 1
Detail = -2.85833331
DetailAO = -0.91031381
FudgeFactor = 1
MaxDistance = 100
MaxRaySteps = 166
Dither = 0
NormalBackStep = 1
AO = 0,0,0,1
Specular = 0.67592593
SpecularExp = 5.641026
SpecularMax = 6.806283
SpotLight = 1,1,1,0.48979592
SpotLightDir = 0.64948456,0.80412372
CamLight = 1,1,1,0.97297298
CamLightMin = 0
Glow = 1,1,1,1
GlowMax = 100
Fog = 0
HardShadow = 0
ShadowSoft = 2
QualityShadows = false
Reflection = 0
DebugSun = false
BaseColor = 0.709803922,0.709803922,0.709803922
OrbitStrength = 0
X = 0.5,0.6,0.6,0.699999988
Y = 1,0.6,0,0.400000006
Z = 0.8,0.78,1,0.5
R = 0.4,0.7,1,0.119999997
BackgroundColor = 0.211764706,0.184313725,0.2
GradientBackground = 0.3
CycleColors = false
Cycles = 1.1
EnableFloor = false
FloorNormal = 0,0,1
FloorHeight = 0
FloorColor = 1,1,1
iterations = 8
#endpreset
