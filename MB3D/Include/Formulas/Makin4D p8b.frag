#donotrun
// Makin4D p8b
// M3Formulas/Makin4D p8b.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  w add   default 0
//   Double  xy mul  default 0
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
//     (three times then add C)

#group Makin4D p8b
// w add
uniform float w_add; slider[-2,0,2]
#group default

void mb3d_makin4d_p8b_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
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
	float t21 = t12 * t20;
	float t22 = t21 * t21;
	float t23 = t20 * t19;
	float t24 = t23 * t23;
	float t25 = t22 - t24;
	float t26 = t25 + t25;
	float t27 = t7 * t14 - t9 * t16;
	float t28 = t27 + t27;
	float t29 = t7 * t16 + t9 * t14;
	float t30 = t29 + t29;
	float t31 = t21 * t23;
	float t32 = t31 + t31;
	float t33 = t32 + t32;
	float t34 = 1.0 - (t22 + t24 + (t28 * t28 + t30 * t30)) / sqrt(t26 * t26 + t33 * t33);
	float t35 = t21 * t28 - t23 * t30;
	float t36 = t21 * t30 + t23 * t28;
	x = it.J1 + t26 * t34;
	y = it.J2 + t34 * t33;
	z = it.J3 + (t35 + t35);
	w = it.J4 + w_add + (t36 + t36);
}
