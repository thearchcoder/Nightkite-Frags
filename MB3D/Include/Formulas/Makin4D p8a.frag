#donotrun
// Makin4D p8a
// M3Formulas/Makin4D p8a.m3f from github.com/thargor6/mb3d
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
//     float s=|z|
//     float t=|w|
//     complex wt = w
//     w = 2.0*z*w
//     if s>=t
//       z = sqr(z)*(1.0 - t/s)
//     else
//       z = (s/t-1.0)*sqr(wt)
//     endif
//     (repeat three times then add C)

#group Makin4D p8a
// w add
uniform float w_add; slider[-2,0,2]
#group default

void mb3d_makin4d_p8a_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float rxy2 = xx + yy;
	float zz = z * z;
	float ww = w * w;
	float t1 = zz + ww;
	bool t2 = rxy2 <= t1;
	float t3 = rxy2 / t1 - 1.0;
	float t4 = 1.0 - t1 / rxy2;
	float t5 = t2 ? (zz - ww) * t3 : (xx - yy) * t4;
	float t6 = t5 * t5;
	float t7 = z * w;
	float t8 = x * y;
	float t9 = t2 ? (t7 + t7) * t3 : (t8 + t8) * t4;
	float t10 = t9 * t9;
	float t11 = t6 + t10;
	float t12 = x * z - y * w;
	float t13 = t12 + t12;
	float t14 = t13 * t13;
	float t15 = x * w + y * z;
	float t16 = t15 + t15;
	float t17 = t16 * t16;
	float t18 = t14 + t17;
	bool t19 = t11 <= t18;
	float t20 = t11 / t18 - 1.0;
	float t21 = 1.0 - t18 / t11;
	float t22 = t19 ? (t14 - t17) * t20 : (t6 - t10) * t21;
	float t23 = t22 * t22;
	float t24 = t13 * t16;
	float t25 = t5 * t9;
	float t26 = t19 ? (t24 + t24) * t20 : (t25 + t25) * t21;
	float t27 = t26 * t26;
	float t28 = t23 + t27;
	float t29 = t5 * t13 - t9 * t16;
	float t30 = t29 + t29;
	float t31 = t30 * t30;
	float t32 = t5 * t16 + t9 * t13;
	float t33 = t32 + t32;
	float t34 = t33 * t33;
	float t35 = t31 + t34;
	bool t36 = t28 <= t35;
	float t37 = t28 / t35 - 1.0;
	float t38 = 1.0 - t35 / t28;
	float t39 = t30 * t33;
	float t40 = t22 * t26;
	float t41 = t22 * t30 - t26 * t33;
	float t42 = t22 * t33 + t26 * t30;
	x = it.J1 + (t36 ? (t31 - t34) * t37 : (t23 - t27) * t38);
	y = it.J2 + (t36 ? (t39 + t39) * t37 : (t40 + t40) * t38);
	z = it.J3 + (t41 + t41);
	w = it.J4 + w_add + (t42 + t42);
}
