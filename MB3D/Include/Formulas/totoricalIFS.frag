#donotrun
// totoricalIFS
// M3Formulas/totoricalIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double   R                        default 2
//   Double   mulA1                    default 8
//   Double   subA1                    default 0
//   Double   mulA2                    default 4
//   Double   subA1                    default 0
//   Double   mulRadius                default -1
//   Double   subRadius                default -1
//   Integer  FixATo1                  default 1
//   Double   FoldAngles (if nonzero)  default 0.5
// Constants: double const0 = 1.5707963267948966, double const1 = 0.3183098861837907
//
// Description:
//
// Torical (generalized) coords for DIFS. Useful as pretransform!
//
// This coordinate system was defined by BradC in FractalForums:
// http://www.fractalforums.com/theory/toroidal-coordinates/msg9428/#msg9428
//
// Included an useful foldinginfy to angles, makes easy to wrap shapes on the torus.
//
// Formula by Luca GN 2011
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group totoricalIFS
// R
uniform float R_; slider[-4,2,4]
// mulA1
uniform float mulA1; slider[-16,8,16]
// subA1
uniform float subA1; slider[-2,0,2]
// mulA2
uniform float mulA2; slider[-8,4,8]
// subA1
uniform float subA1_2; slider[-2,0,2]
// mulRadius
uniform float mulRadius; slider[-2,-1,2]
// subRadius
uniform float subRadius; slider[-2,-1,2]
// FixATo1
uniform int FixATo1; slider[0,1,10]
// FoldAngles (if nonzero)
uniform float FoldAngles_if_nonzero; slider[-2,0.5,2]
#group default

const float mb3d_totoricalifs_HALF_PI = 1.5707963267948966;
const float mb3d_totoricalifs_INV_PI = 0.3183098861837907;

void mb3d_totoricalifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	bool t1 = FixATo1 == 0;
	bool t2 = FoldAngles_if_nonzero < 0.0 || FoldAngles_if_nonzero > 0.0;
	float t3 = abs(atan(y, z));
	float t4 = t3 * mulA1 - subA1;
	float t5 = FoldAngles_if_nonzero + FoldAngles_if_nonzero;
	float t6 = t5 + t5;
	float t7 = roundEven(t4 / t6) * t6;
	float t8 = t4 - t7;
	float t9 = t2 ? t7 - t4 + (abs(t8 + FoldAngles_if_nonzero) - abs(t8 - FoldAngles_if_nonzero)) : t4;
	float t10 = mb3d_totoricalifs_INV_PI * t3 * mulA1 - subA1;
	float t11 = roundEven(t10 / t6) * t6;
	float t12 = t10 - t11;
	float t13 = sqrt(z * z + y * y) - R_;
	float t14 = abs(atan(t13, -x0) - mb3d_totoricalifs_HALF_PI);
	float t15 = t14 * mulA2 - subA1_2;
	float t16 = roundEven(t15 / t6) * t6;
	float t17 = t15 - t16;
	float t18 = t2 ? t16 - t15 + (abs(t17 + FoldAngles_if_nonzero) - abs(t17 - FoldAngles_if_nonzero)) : t15;
	float t19 = mb3d_totoricalifs_INV_PI * t14 * mulA2 - subA1_2;
	float t20 = roundEven(t19 / t6) * t6;
	float t21 = t19 - t20;
	x = t1 ? t9 : t2 ? t11 - t10 + (abs(t12 + FoldAngles_if_nonzero) - abs(t12 - FoldAngles_if_nonzero)) : t10;
	y = t1 ? t18 : t2 ? t20 - t19 + (abs(t21 + FoldAngles_if_nonzero) - abs(t21 - FoldAngles_if_nonzero)) : t19;
	z = sqrt(t13 * t13 + x0 * x0) * mulRadius - subRadius;
}
