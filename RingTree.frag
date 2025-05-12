#version 330
#include "MathUtils.frag"
#include "DE-Raytracer.frag" 
#info Spheretree fractal variation

uniform int iterations;  slider[3, 13, 50]
uniform float kalaido;  slider[1, 20, 50]

float DE(vec3 p) {
     p /= 3.0;
     p.z += 0.5;
     float rad = 0.2;
     vec3 s0 = vec3(0.0,1.0,rad);
     vec3 s1 = vec3(sqrt(3.0)/2.0, -0.5,rad);
     vec3 s2 = vec3(-sqrt(3.0)/2.0, -0.5,rad);
     vec3 t0 = vec3(0.0,1.0,0.0);
     vec3 t1 = vec3(sqrt(3.0)/2.0, -0.5,0.0);
     vec3 t2 = vec3(-sqrt(3.0)/2.0, -0.5,0.0);
     vec3 n0 = vec3(1.0,0.0,0.0);
     vec3 n1 = vec3(-0.5, -sqrt(3.0)/2.0,0.0);
     vec3 n2 = vec3(-0.5, sqrt(3.0)/2.0,0.0);
     float orbit_trap = 100000.0;
     float scale = 0.45;
     float innerScale = sqrt(3.0)/(1.0 + sqrt(3.0));

     for (int i = 0; i < iterations; i++) {
        // Ringtree kalaidoscope
        float angle = 3.14159265 / kalaido;
        float theta = atan(p.y, p.x);
        float r = length(p.xy);
        theta = mod(theta + angle, 2.0 * angle) - angle;
        p.xy = vec2(cos(theta), sin(theta)) * r;

        if (length(p-vec3(0,0,innerScale*0.5)) < innerScale*0.5)
          break; // definitely inside
        float maxH = 0.4;
        if (i==0)
          maxH = -100.0;
        if (p.z > maxH && length(p-vec3(0,0,0.5*1.1)) > 0.5*1.1)
          break; // definitely outside
        if (p.z < maxH && length(p -vec3(0,0,0.5)) > 0.5)
        {
          // needs a sphere inverse
          float sc =  dot(p,p);
          scale *= sc; 
          p /= sc; 
        }
        else 
        {
          // stretch onto a plane at zero 
          scale *= dot(p, p);
          p /= dot(p, p);
          p.z -= 1.0;
          p.z *= -1.0;
          p *= sqrt(3.0);
          scale /= sqrt(3.0);
          p.z += 1.0;

          // and rotate it a twelfth of a revolution
          float a = 3.1415/6.0;
          float xx = p.x*cos(a) + p.y*sin(a);
          float yy = -p.x*sin(a) + p.y*cos(a);
          p.x = xx; 
          p.y = yy;
        }
        // now modolu the space so we move to being in just the central hexagon, inner radius 0.5
        float h = p.z;
        float x = dot(p, -n2) * 2.0/sqrt(3.0);
        float y = dot(p, -n1) * 2.0/sqrt(3.0);  
        x = mod(x, 1.0);
        y = mod(y, 1.0);
        if (x + y > 1.0)
        {
          x = 1.0-x;
          y = 1.0-y;
        }
        p = x*t1 - y*t2;

        // fold the space to be in a kite
        float l0 = dot(p,p);
        float l1 = dot(p-t1, p-t1);
        float l2 = dot(p+t2,p+t2);
        if (l1 < l0 && l1 < l2)
          p -= t1 * (2.0*dot(t1, p) - 1.0);
        else if (l2 < l0 && l2 < l1)
          p -= t2 * (2.0 * dot(p, t2) + 1.0);
        p.z = h;
    }
    
    return (length(p - vec3(0, 0, 0.4)) - 0.4) * scale; // the 0.4 is slightly more averaging than 0.5
}

#preset Default
FOV = 0.4
Eye = 2.36069706,0.22759474,3.65257195
Target = 1.8225812,0.183805561,2.81083931
Up = -0.17159856,0.976264783,0.058914281
EquiRectangular = false
AutoFocus = false
FocalPlane = 1
Aperture = 0
Gamma = 1.79545455
ToneMapping = 3
Exposure = 0.93396228
Brightness = 2.50000005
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
Detail = -3.35416662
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
kalaido = 15
#endpreset
