#donotrun
// Makin4D p4b
// M3Formulas/Makin4D p4b.m3f from github.com/thargor6/mb3d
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
//     (twice then add C)

#group Makin4D p4b
// w add
uniform float w_add; slider[-2,0,2]
#group default

void mb3d_makin4d_p4b_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float t1 = xx - yy;
	float t2 = t1 + t1;
	float t3 = x * y;
	float t4 = t3 + t3;
	float t5 = t4 + t4;
	float t6 = 1.0 - (xx + yy + (z * z + w * w)) / sqrt(t2 * t2 + t5 * t5);
	float t7 = t2 * t6;
	float t8 = t7 * t7;
	float t9 = t6 * t5;
	float t10 = t9 * t9;
	float t11 = t8 - t10;
	float t12 = t11 + t11;
	float t13 = x * z - y * w;
	float t14 = t13 + t13;
	float t15 = x * w + y * z;
	float t16 = t15 + t15;
	float t17 = t7 * t9;
	float t18 = t17 + t17;
	float t19 = t18 + t18;
	float t20 = 1.0 - (t8 + t10 + (t14 * t14 + t16 * t16)) / sqrt(t12 * t12 + t19 * t19);
	float t21 = t7 * t14 - t9 * t16;
	float t22 = t7 * t16 + t9 * t14;
	x = it.J1 + t12 * t20;
	y = it.J2 + t20 * t19;
	z = it.J3 + (t21 + t21);
	w = it.J4 + w_add + (t22 + t22);
}
