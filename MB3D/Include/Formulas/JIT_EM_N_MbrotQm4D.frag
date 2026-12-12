#donotrun
// JIT_EM_N_MbrotQm4D
// EM_JIT_M3Formulas/JIT_EM_N_MbrotQm4D.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.9, SIPOW=2, VERSION=9
//
// Formula version 1.1
//
// Mandelbrot - Quaternion Manipulated 4D
//
// In quaternion numbers x^2 >< y^2. But z^2 (= j^2) = y^2 (= i^2).
// So equal values in z and y axis generate rotation surface.
// Unless numbers are being manipulated so that x^2 >< y^2 >< z^2
// This formula introduces that quaternion number manipulation.
// And it is zoomable like mandelbrot.
//
//  * * *
// By Edgar Malinovsky

#group JIT_EM_N_MbrotQm4D
#group default

void mb3d_jit_em_n_mbrotqm4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1, w1;
	x1 = x * x - y * y - 2.0 * z * z - z * w - 1.25 * w * w;
	y1 = 2.0 * x * y;
	z1 = 2.0 * x * (z + w);
	w1 = x * (w - 2.0 * z);
	x = x1 + it.J1;
	y = y1 + it.J2;
	z = z1 + it.J3;
	w = w1;
}
