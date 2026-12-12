#donotrun
// Makin4D p2b
// M3Formulas/Makin4D p2b.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  w add  default 0
//
// Formula proposed by David Makin at the forums ( July 21, 2014 ).
//
//     // here z and w are the complex
//     // numbers containing x,y,z and w coords;
//     float m = |z|+|w|
//     w = 2.0*z*w
//     z = 2.0*sqr(z)
//     float n = cabs(z)
//     z = z*(1-m/n)
//     (now add C)

#group Makin4D p2b
// w add
uniform float w_add; slider[-2,0,2]
#group default

void mb3d_makin4d_p2b_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float t1 = xx - yy;
	float t2 = t1 + t1;
	float t3 = x * y;
	float t4 = t3 + t3;
	float t5 = t4 + t4;
	float t6 = 1.0 - (xx + yy + (z * z + w * w)) / sqrt(t2 * t2 + t5 * t5);
	float t7 = x * z - y * w;
	float t8 = x * w + y * z;
	x = it.J1 + t2 * t6;
	y = it.J2 + t6 * t5;
	z = it.J3 + (t7 + t7);
	w = it.J4 + w_add + (t8 + t8);
}
