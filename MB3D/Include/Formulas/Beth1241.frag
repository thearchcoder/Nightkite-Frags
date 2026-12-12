#donotrun
// Beth1241
// M3Formulas/Beth1241.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=4
// Parameters
//   Double  W add  default 0
// Constants: double const0 = -0.5, double const1 = 3, double const2 = 10, double const3 = 15, double const4 = 30
//
// Description:
//
// This is one of the plenty 'Mandalabeth' formulas made by Bethchen at fractalforums.com.

#group Beth1241
// W add
uniform float W_add; slider[-2,0,2]
#group default

void mb3d_beth1241_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float yy = y * y;
	float t1 = yy * yy;
	float zz = z * z;
	float t2 = zz * zz;
	float ww = w * w;
	float t3 = ww * ww;
	float t4 = yy * zz;
	float t5 = zz * ww;
	float xx = x * x;
	float t6 = 15.0 * (t1 + t2 + t3) - 30.0 * (t4 + t5 + ww * yy) + 10.0 * xx * (yy + zz + ww);
	float t7 = xx * xx;
	float t8 = ww * xx;
	float t9 = 15.0 * (t2 + t3 + t7) - 30.0 * (t5 + t8 + xx * zz) + 10.0 * yy * (zz + ww + xx);
	float t10 = xx * yy;
	float t11 = 15.0 * (t3 + t7 + t1) - 30.0 * (t8 + t10 + yy * ww) + 10.0 * zz * (ww + xx + yy);
	float t12 = 15.0 * (t7 + t1 + t2) - 30.0 * (t10 + t4 + zz * xx) + 10.0 * ww * (xx + yy + zz);
	x = -0.5 * x * (t6 + 3.0 * t7) + it.J1;
	y = -0.5 * y * (t9 + 3.0 * t1) + it.J2;
	z = -0.5 * z * (t11 + 3.0 * t2) + it.J3;
	w = it.J4 + W_add - 0.5 * w * (t12 + 3.0 * t3);
}
