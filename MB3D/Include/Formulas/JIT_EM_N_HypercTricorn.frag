#donotrun
// JIT_EM_N_HypercTricorn
// EM_JIT_M3Formulas/JIT_EM_N_HypercTricorn.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.5, SIPOW=2, VERSION=9
// Parameters
//   Double  W_Dimension  default 0
//
// 4D
//
// Formula version 1.1
//
// Tricorn fractal aka z=conj(z*z)+c made by 4D hypercomplex number multiplication.
//
// Almoust as trigonometric based "Tricorn" turned by 90 degrees.
//
// W_dimension - unseen 4th dimension of formula.
//
// Lower bailout values will make it more smooth.
//
//  * * *
// By Edgar Malinovsky

#group JIT_EM_N_HypercTricorn
// W_Dimension
uniform float W_Dimension; slider[-2,0,2]
#group default

void mb3d_jit_em_n_hyperctricorn_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1, w1;
	x1 = x * x - y * y - z * z + w * w;
	y1 = 2.0 * z * w - 2.0 * x * y;
	z1 = 2.0 * x * z - 2.0 * y * w;
	w1 = 2.0 * x * w + 2.0 * y * z;
	x = x1 + it.J1;
	y = y1 + it.J2;
	z = z1 + it.J3;
	w = w1 + W_Dimension;
}
