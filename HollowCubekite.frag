#version 330
#include "MathUtils.frag"
#include "DE-Raytracer.frag" 
#info Simpler version of my Cubekite fractal

uniform int iterations;  slider[1, 13, 50]
uniform vec3 offset;  slider[(-2, -2, -2), (1, 1, 1), (2, 2, 2)]

// From inigo quilez
float cube_sdf3d( vec3 p, vec3 b, float e ) {
       p = abs(p  )-b;
  vec3 q = abs(p+e)-e;

  return min(min(
      length(max(vec3(p.x,q.y,q.z),0.0))+min(max(p.x,max(q.y,q.z)),0.0),
      length(max(vec3(q.x,p.y,q.z),0.0))+min(max(q.x,max(p.y,q.z)),0.0)),
      length(max(vec3(q.x,q.y,p.z),0.0))+min(max(q.x,max(q.y,p.z)),0.0));
}

float DE(vec3 z) {
    float de = 10000.0;
    float scale = 3.0;
    float orbit_trap = 100000.0;
    float r;
    float s = 1.0;
    int i = 0;
    
    for (; i < iterations; i++) {
        z = abs(z);
        
        vec3 z1 = z;
        if (z1.y < z1.z) z1.yz = z1.zy; 
        if (z1.y < z1.x) z1.yx = z1.xy; 
        z1 = z1 * scale - vec3(0.0, offset.y, 0.0) * scale / 2.0;
         
        z = z * scale - offset * scale / 2.0;
        
        float d1 = cube_sdf3d(z1, vec3(0.5), 1.0);
        float d2 = cube_sdf3d(z, vec3(0.5), 1.0);
        
        z = mix(z, z1, step(d1, d2));
        s /= scale;
        r = dot(z, z);
        de = min(de, 2.0 * cube_sdf3d(z, vec3(1.0), 0.1) * s);
    }
    return 0.5 * de;
}

#preset Default
FOV = 0.4
Eye = 3.6828738,0.626833852,-0.689712378
Target = 2.72206947,0.439270622,-0.485567624
Up = -0.057556654,0.850009847,0.510078793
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
Detail = -4.92916662
DetailAO = -1.22421516
FudgeFactor = 1
MaxDistance = 1000
MaxRaySteps = 56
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
offset = 1,1,1
#endpreset
