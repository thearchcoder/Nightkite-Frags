#version 330
#include "MathUtils.frag"
#include "DE-Raytracer.frag"
#info MB3D transform _BStellahedron_F_Sphere in a hybrid with AmazingBox2, decompiled from Mandelbulb3D (github.com/thargor6/mb3d)

// _BStellahedron_F_Sphere
// M3Formulas/_BStellahedron_F_Sphere.m3f from github.com/thargor6/mb3d
// Transform (MB3D "_" formula)
// Runs the transform before each AmazingBox2 iteration from TransformFrom to TransformTo
// To swap the base, change the second #include and MB3D_FORMULA below
// Formula code and credits in ../Include/Formulas/_BStellahedron_F_Sphere.frag

#define M3W dz
const bool M3_4D = false;
const bool M3_DIFS = false;
#define M3_MODE 0
#define M3_RSTOP 1024.0
#define M3_DESCALE 0.2
#include "../Include/MB3D-Library.frag"
#include "../Include/Formulas/_BStellahedron_F_Sphere.frag"
#include "../Include/Bases/AmazingBox2.frag"

#group MB3D
// Max iterations (MB3D also stops once |z|^2 passes R bailout)
uniform int Iterations; slider[1,20,250]
// Use JuliaC instead of the pixel position
uniform bool Julia; checkbox[false]
uniform vec3 JuliaC; slider[(-4,-4,-4),(0,0,0),(4,4,4)]
// First iteration that runs the transform (from 0)
uniform int TransformFrom; slider[0,0,250]
// Last iteration that runs the transform
uniform int TransformTo; slider[0,250,250]
#group default

#define MB3D_PREPARE mb3d_amazingbox2_prepare();
#define MB3D_TRANSFORM mb3d_bstellahedron_f_sphere_formula
#define MB3D_FORMULA mb3d_amazingbox2_formula
#include "../Include/MB3D-DE.frag"

#preset Default
FOV = 0.4
Eye = 5.4000,3.4200,-6.3900
Target = 0,0,0
Up = -0.2286,0.9235,0.3080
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
Iterations = 20
#endpreset
