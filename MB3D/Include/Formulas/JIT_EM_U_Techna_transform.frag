#donotrun
// JIT_EM_U_Techna_transform
// EM_JIT_M3Formulas/JIT_EM_U_Techna_transform.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.5, SIPOW=2, VERSION=9
// Parameters
//   Double  Strenght_Vector  default 0.5
//
// Formula version 1.2
//
// This transform now works but not as intended.
// It calculates diamond shape of unit lenght. And then moves point along line between it's value and diamond shape. Simpler, 0 no effect, 1 unit cube.
// The effect is non linear, larger values (SV > 2 or SV < -2 )  works differently than small.
//
// Better with mandelbulbs.
//
//
//  * * *
// By Edgar Malinovsky

#group JIT_EM_U_Techna_transform
// Strenght_Vector
uniform float Strenght_Vector; slider[-2,0.5,2]
#group default

void mb3d_jit_em_u_techna_transform_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float modulus, x1, y1, z1, w1;
	modulus = 1.0 / (abs(x) + abs(y) + abs(z) + abs(w));
	x1 = x * modulus;
	y1 = y * modulus;
	z1 = z * modulus;
	w1 = w * modulus;
	modulus = 1.0 - Strenght_Vector;
	x = x1 * Strenght_Vector + x * modulus;
	y = y1 * Strenght_Vector + y * modulus;
	z = z1 * Strenght_Vector + z * modulus;
	w = w1 * Strenght_Vector + w * modulus;
}
