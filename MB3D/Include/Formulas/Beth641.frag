#donotrun
// Beth641
// M3Formulas/Beth641.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=4
// Parameters
//   Double  W add  default 0
// Constants: double const0 = 3, double const1 = 5, double const2 = -10
//
// Description:
//
// This is one of the plenty 'Mandalabeth' formulas made by Bethchen at fractalforums.com.

#group Beth641
// W add
uniform float W_add; slider[-2,0,2]
#group default

void mb3d_beth641_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float ww = w * w;
	float zz = z * z;
	float t1 = ww + zz;
	float yy = y * y;
	float xx = x * x;
	float t2 = ww * ww;
	float t3 = yy * yy;
	float t4 = zz * zz;
	float t5 = xx * xx;
	float t6 = t2 + t5;
	x = (-10.0 * ((t1 + yy) * xx) + 5.0 * (t2 + t3 + t4) + 3.0 * t5) * x + it.J1;
	y = (5.0 * (t6 + t4) - 10.0 * ((t1 + xx) * yy) + 3.0 * t3) * y + it.J2;
	z = (5.0 * (t6 + t3) - 10.0 * ((ww + yy + xx) * zz) + 3.0 * t4) * z + it.J3;
	w = (5.0 * (t4 + (t3 + t5)) + 3.0 * t2 - 10.0 * ((zz + xx + yy) * ww)) * w + it.J4 + W_add;
}
