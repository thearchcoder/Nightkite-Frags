#version 330
#include "MathUtils.frag"
#include "DE-Raytracer.frag" 
#info Jerusalem cube approximation (https://arxiv.org/pdf/1801.00466)

uniform int iterations;  slider[3, 13, 50]
uniform float scale_large;  slider[1, 5, 8]
uniform float scale_small;  slider[1, 2.5, 5]
uniform vec3 offset;  slider[(-2, -2, -2), (1, 1, 1), (2, 2, 2)]

float cube_sdf3d(vec3 p, vec3 s) { vec3 q = abs(p) - s; return length(max(q, 0.0)); }

float DE(vec3 z) {
    float s = 1.0;

	int i = 0;
    for (; i < iterations; i++) {
        z = abs(z);
        if (z.x - z.y < 0.0) z.xy = z.yx;
        if (z.z - z.y < 0.0) z.zy = z.yz;
        
        vec3 z1 = z;
        z1 = z1 * scale_small - offset * (scale_small - 1.0);
        
        vec3 z2 = z;
        z2 = z2 * scale_large - vec3(offset.x, 0.0, offset.z) * (scale_large - 1.0);
        
        float d1 = cube_sdf3d(z1, vec3(1.0));
        float d2 = cube_sdf3d(z2, vec3(1.0));
        
        if (d1 < d2) {
            z = z1;
            s /= scale_small;
        } else {
            z = z2;
            s /= scale_large;
        }
	}
    
	return 0.6 * cube_sdf3d(z, vec3(1.0)) * s;
}

#preset Default
FOV = 0.4
Eye = 4.78087313,0.835618041,-0.718584566
Target = 3.8202732,0.647070036,-0.514385108
Up = -0.185401565,0.975110709,0.028200115
EquiRectangular = false
AutoFocus = false
FocalPlane = 1
Aperture = 0
Gamma = 1.8636364
ToneMapping = 1
Exposure = 0.77830188
Brightness = 1.00490195
Contrast = 0.76744185
AvgLumin = 0.5,0.5,0.5
Saturation = 1.6262136
LumCoeff = 0.2125,0.7154,0.0721
Hue = 0
GaussianWeight = 1
AntiAliasScale = 2
DepthToAlpha = false
ShowDepth = false
DepthMagnitude = 1
Detail = -3.03333331
DetailAO = -1.22421516
FudgeFactor = 1
MaxDistance = 100
MaxRaySteps = 166
Dither = 0
NormalBackStep = 1
AO = 0,0,0,1
Specular = 0.67592593
SpecularExp = 5.641026
SpecularMax = 6.806283
SpotLight = 1,1,1,0.05442177
SpotLightDir = 0.11340208,0.1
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
BaseColor = 1,0.792156863,0.0470588235
OrbitStrength = 0
X = 0.5,0.6,0.6,0.699999988
Y = 1,0.6,0,0.400000006
Z = 0.8,0.78,1,0.5
R = 0.4,0.7,1,0.119999997
BackgroundColor = 0.588235294,0.619607843,0.654901961
GradientBackground = 0.3
CycleColors = false
Cycles = 1.1
EnableFloor = false
FloorNormal = 0,0,1
FloorHeight = 0
FloorColor = 1,1,1
iterations = 13
scale_large = 5
scale_small = 2.5
offset = 1,1,1
#endpreset
