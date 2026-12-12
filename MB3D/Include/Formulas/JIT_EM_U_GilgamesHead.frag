#donotrun
// JIT_EM_U_GilgamesHead
// EM_JIT_M3Formulas/JIT_EM_U_GilgamesHead.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.75, SIPOW=2, VERSION=9
//
// Formula version 1.1
//
// Switches pow 3 quaternion - rotation around 4 dimensions.
//
// 9 formula alternations in a row. It woun't alternate with other fractals well as at most it takes just 2 iterations to bail out. And by the way it is implemented it woun't generate meaningfull julia sets.
//
//
//  * * *
// By Edgar Malinovsky

#group JIT_EM_U_GilgamesHead
#group default

void mb3d_jit_em_u_gilgameshead_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1, w1;
	x = x * 0.1;
	y = y * 0.1;
	z = z * 0.1;
	w = w * 0.1;
	y1 = x * x * x - 3.0 * x * y * y - 3.0 * x * z * z - 3.0 * x * w * w + it.J1;
	x1 = 3.0 * x * x * y - y * y * y - y * z * z - y * w * w + it.J2;
	w1 = 3.0 * x * x * z - y * y * z - z * z * z - z * w * w + it.J3;
	z1 = 3.0 * x * x * w - y * y * w - z * z * w - w * w * w;
	w = x1 * x1 * x1 - 3.0 * x1 * y1 * y1 - 3.0 * x1 * z1 * z1 - 3.0 * x1 * w1 * w1;
	z = 3.0 * x1 * x1 * y1 - y1 * y1 * y1 - y1 * z1 * z1 - y1 * w1 * w1;
	y = 3.0 * x1 * x1 * z1 - y1 * y1 * z1 - z1 * z1 * z1 - z1 * w1 * w1;
	x = 3.0 * x1 * x1 * w1 - y1 * y1 * w1 - z1 * z1 * w1 - w1 * w1 * w1;
	z1 = x * x * x - 3.0 * x * y * y - 3.0 * x * z * z - 3.0 * x * w * w;
	y1 = 3.0 * x * x * y - y * y * y - y * z * z - y * w * w;
	x1 = 3.0 * x * x * z - y * y * z - z * z * z - z * w * w;
	w1 = 3.0 * x * x * w - y * y * w - z * z * w - w * w * w;
	x = x1 * x1 * x1 - 3.0 * x1 * y1 * y1 - 3.0 * x1 * z1 * z1 - 3.0 * x1 * w1 * w1;
	w = 3.0 * x1 * x1 * y1 - y1 * y1 * y1 - y1 * z1 * z1 - y1 * w1 * w1;
	z = 3.0 * x1 * x1 * z1 - y1 * y1 * z1 - z1 * z1 * z1 - z1 * w1 * w1;
	y = 3.0 * x1 * x1 * w1 - y1 * y1 * w1 - z1 * z1 * w1 - w1 * w1 * w1;
}
