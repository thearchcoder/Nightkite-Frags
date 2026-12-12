#donotrun
// Makin4D p2a
// M3Formulas/Makin4D p2a.m3f from github.com/thargor6/mb3d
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
//     (now add C)

#group Makin4D p2a
// w add
uniform float w_add; slider[-2,0,2]
#group default

void mb3d_makin4d_p2a_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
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
	float t5 = z * w;
	float t6 = x * y;
	float t7 = x * z - y * w;
	float t8 = x * w + y * z;
	x = it.J1 + (t2 ? (zz - ww) * t3 : (xx - yy) * t4);
	y = it.J2 + (t2 ? (t5 + t5) * t3 : (t6 + t6) * t4);
	z = it.J3 + (t7 + t7);
	w = it.J4 + w_add + (t8 + t8);
}
