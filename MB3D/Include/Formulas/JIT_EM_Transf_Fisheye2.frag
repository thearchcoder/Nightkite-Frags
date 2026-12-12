#donotrun
// JIT_EM_Transf_Fisheye2
// EM_JIT_M3Formulas/JIT_EM_Transf_Fisheye2.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=1, SIPOW=2, VERSION=9
// Parameters
//   Double  Strenght  default 1
//
// 4D
// Formula version 1.2
//
// Fish eye like transform based on sigma function. Alone generates just round shape.
// In hybrids it will give some cartoony feel (or fishiness). Distorts fractals to the rounder, larger and smoother shape - like air in baloon.
//
// Strenght here is just opposite, the more the value the less it influence
//
//  * * *
// By Edgar Malinovsky

#group JIT_EM_Transf_Fisheye2
// Strenght
uniform float Strenght; slider[-2,1,2]
#group default

void mb3d_jit_em_transf_fisheye2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float fisheye, fishdivisor;
	fishdivisor = 1.0 / (Strenght + 1.0);
	fisheye = (Strenght + sqrt(x * x + y * y + z * z + w * w)) * fishdivisor;
	x = fisheye * x;
	y = fisheye * y;
	z = fisheye * z;
	w = fisheye * w;
}
