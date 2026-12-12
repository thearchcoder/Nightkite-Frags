#donotrun
// JIT_EM_U_Swirl3D
// EM_JIT_M3Formulas/JIT_EM_U_Swirl3D.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.04, SIPOW=2, VERSION=9
// Parameters
//   Double  frequency  default 1
//   Double  scale      default 2
//   Double  spin       default 1
//
// Formula version 1.1
//
// Generates a swirls in all 3 dimensions and not just two as formula for swirl.
//
// This is transformation, however it makes a fractal.
// Formula generates very thin threads of swirl, what creates noise.
// The result is very DE dependant.
//
//  * * *
// By Edgar Malinovsky
// atan2(y, x) = GLSL atan(y, x) (Delphi ArcTan2, x87 fpatan)

#group JIT_EM_U_Swirl3D
// frequency
uniform float frequency; slider[-2,1,2]
// scale
uniform float scale; slider[-4,2,4]
// spin
uniform float spin; slider[-2,1,2]
#group default

void mb3d_jit_em_u_swirl3d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float angx, angy, angz, radius;
	radius = sqrt(x * x + y * y + z * z);
	angx = atan(radius, x);
	angy = atan(x, y);
	angz = atan(radius, z);
	radius = radius * scale;
	x = cos(frequency * radius + spin * angx) * radius;
	y = sin(frequency * radius + spin * angy) * radius;
	z = sin(frequency * radius + spin * angz) * radius;
}
