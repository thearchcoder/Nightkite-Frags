#donotrun
// Beth1661dual
// M3Formulas/Beth1661dual.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=6
// Parameters
//   Double  W add  default 0
// Constants: double const0 = -0.3950617283950617, double const1 = -42, double const2 = -70, double const3 = 28, double const4 = -105, double const5 = 6
//
// Description:
//
// This is one of the plenty 'Mandalabeth' formulas made by Bethchen at fractalforums.com.

#group Beth1661dual
// W add
uniform float W_add; slider[-2,0,2]
#group default

void mb3d_beth1661dual_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float yy = y * y;
	float t1 = yy * yy;
	float t2 = t1 * yy;
	float zz = z * z;
	float t3 = zz * zz;
	float t4 = t3 * zz;
	float ww = w * w;
	float t5 = ww * ww;
	float t6 = t5 * ww;
	float t7 = t1 * zz;
	float t8 = t3 * ww;
	float t9 = yy * t3;
	float t10 = zz * t5;
	float t11 = 28.0 * (t2 + t4 + t6) - 105.0 * (t7 + t8 + t5 * yy + t9 + t10 + ww * t1);
	float xx = x * x;
	float t12 = yy * zz;
	float t13 = zz * ww;
	float t14 = t11 - 70.0 * xx * (t1 + t3 + t5 - 6.0 * (t12 + t13 + ww * yy));
	float t15 = xx * xx;
	float t16 = t15 * xx;
	float t17 = t5 * xx;
	float t18 = ww * t15;
	float t19 = 28.0 * (t4 + t6 + t16) - 105.0 * (t8 + t17 + t15 * zz + t10 + t18 + xx * t3);
	float t20 = ww * xx;
	float t21 = t19 - 70.0 * yy * (t3 + t5 + t15 - 6.0 * (t13 + t20 + xx * zz));
	float t22 = t15 * yy;
	float t23 = xx * t1;
	float t24 = 28.0 * (t6 + t16 + t2) - 105.0 * (t17 + t22 + t1 * ww + t18 + t23 + yy * t5);
	float t25 = xx * yy;
	float t26 = t24 - 70.0 * zz * (t5 + t15 + t1 - 6.0 * (t20 + t25 + yy * ww));
	float t27 = 28.0 * (t16 + t2 + t4) - 105.0 * (t22 + t7 + t3 * xx + t23 + t9 + zz * t15);
	float t28 = t27 - 70.0 * ww * (t15 + t1 + t3 - 6.0 * (t25 + t12 + zz * xx));
	x = -0.3950617283950617 * x * (t14 - 42.0 * t15 * (yy + zz + ww) + 6.0 * t15 * xx) + it.J1;
	y = -0.3950617283950617 * y * (t21 - 42.0 * t1 * (zz + ww + xx) + 6.0 * t1 * yy) + it.J2;
	z = -0.3950617283950617 * z * (t26 - 42.0 * t3 * (ww + xx + yy) + 6.0 * t3 * zz) + it.J3;
	w = -0.3950617283950617 * w * (t28 - 42.0 * t5 * (xx + yy + zz) + 6.0 * t5 * ww) + it.J4 + W_add;
}
