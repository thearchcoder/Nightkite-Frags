#donotrun
// ABoxPlatinum
// M3Formulas/ABoxPlatinum.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=0.2, DEOPTION=2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale             default 2
//   Boxscale       MinR/IR           default 0.5
//   Double         Fold              default 1
//   3singleangles  Rotate            default 0
//   Double         Inv xC            default 0
//   Double         Inv yC            default 0
//   Double         Inv zC            default 0
//   Drecipro       Inv Radius        default 1
//   Doubleangle    FoldX, XY angle   default 0
//   Doubleangle    FoldX, XZ angle   default 0
//   Doubleangle    FoldY, XY angle   default 0
//   Doubleangle    FoldY, YZ angle   default 0
//   Integer        Abs XYZ switches  default 0
//
// 'Platinum' edition is inspired by Buddhi's version. Lots of added features, but slower.
// The result will always be infinitely zoomable without distortion (conformal fractal).
//
// 1. You can rotate it as liked. The rotation is applied just before the C addition (Buddhi's method).
// 2. The sphere inversion can be fully customized; center, radius and MinR.
// 3. X and Y folds are rotatable.
// 4. Additionally, you can switch on Abs() functions for x,y,z to get abs-boxes.
//
// Luca GN 2012
//
//
// Jesse 27.3.2013 speedup

#group ABoxPlatinum
// Scale
uniform float Scale; slider[-4,2,4]
// MinR/IR
uniform float MinR_IR; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Rotate X
uniform float Rotate_X; slider[-180,0,180]
// Rotate Y
uniform float Rotate_Y; slider[-180,0,180]
// Rotate Z
uniform float Rotate_Z; slider[-180,0,180]
// Inv xC
uniform float Inv_xC; slider[-2,0,2]
// Inv yC
uniform float Inv_yC; slider[-2,0,2]
// Inv zC
uniform float Inv_zC; slider[-2,0,2]
// Inv Radius
uniform float Inv_Radius; slider[-2,1,2]
// FoldX, XY angle
uniform float FoldX_XY_angle; slider[-180,0,180]
// FoldX, XZ angle
uniform float FoldX_XZ_angle; slider[-180,0,180]
// FoldY, XY angle
uniform float FoldY_XY_angle; slider[-180,0,180]
// FoldY, YZ angle
uniform float FoldY_YZ_angle; slider[-180,0,180]
// Abs XYZ switches
uniform int Abs_XYZ_switches; slider[0,0,10]
#group default

float mb3d_aboxplatinum_p_Scale_div_sqr_MinR_div_IR;
float mb3d_aboxplatinum_p_sqr_MinR_div_IR;
mat3 mb3d_aboxplatinum_m0;
float mb3d_aboxplatinum_p_rcp_Inv_Radius;
float mb3d_aboxplatinum_p_sin_FoldX_XY_angle;
float mb3d_aboxplatinum_p_cos_FoldX_XY_angle;
float mb3d_aboxplatinum_p_sin_FoldX_XZ_angle;
float mb3d_aboxplatinum_p_cos_FoldX_XZ_angle;
float mb3d_aboxplatinum_p_sin_FoldY_XY_angle;
float mb3d_aboxplatinum_p_cos_FoldY_XY_angle;
float mb3d_aboxplatinum_p_sin_FoldY_YZ_angle;
float mb3d_aboxplatinum_p_cos_FoldY_YZ_angle;

void mb3d_aboxplatinum_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * mb3d_aboxplatinum_p_cos_FoldX_XZ_angle - z * mb3d_aboxplatinum_p_sin_FoldX_XZ_angle;
	float t2 = t1 * mb3d_aboxplatinum_p_cos_FoldX_XY_angle - y * mb3d_aboxplatinum_p_sin_FoldX_XY_angle;
	float t3 = abs(t2 + Fold) - (abs(t2 - Fold) + t2);
	float t4 = t1 * mb3d_aboxplatinum_p_sin_FoldX_XY_angle + y * mb3d_aboxplatinum_p_cos_FoldX_XY_angle;
	float t5 = t3 * mb3d_aboxplatinum_p_sin_FoldX_XY_angle + t4 * mb3d_aboxplatinum_p_cos_FoldX_XY_angle;
	float t6 = t3 * mb3d_aboxplatinum_p_cos_FoldX_XY_angle - t4 * mb3d_aboxplatinum_p_sin_FoldX_XY_angle;
	float t7 = x * mb3d_aboxplatinum_p_sin_FoldX_XZ_angle + z * mb3d_aboxplatinum_p_cos_FoldX_XZ_angle;
	float t8 = t6 * mb3d_aboxplatinum_p_sin_FoldX_XZ_angle + t7 * mb3d_aboxplatinum_p_cos_FoldX_XZ_angle;
	float t9 = t5 * mb3d_aboxplatinum_p_cos_FoldY_YZ_angle - t8 * mb3d_aboxplatinum_p_sin_FoldY_YZ_angle;
	float t10 = t6 * mb3d_aboxplatinum_p_cos_FoldX_XZ_angle - t7 * mb3d_aboxplatinum_p_sin_FoldX_XZ_angle;
	float t11 = t9 * mb3d_aboxplatinum_p_cos_FoldY_XY_angle - t10 * mb3d_aboxplatinum_p_sin_FoldY_XY_angle;
	float t12 = abs(t11 + Fold) - (abs(t11 - Fold) + t11);
	float t13 = t10 * mb3d_aboxplatinum_p_cos_FoldY_XY_angle + t9 * mb3d_aboxplatinum_p_sin_FoldY_XY_angle;
	float t14 = t12 * mb3d_aboxplatinum_p_sin_FoldY_XY_angle + t13 * mb3d_aboxplatinum_p_cos_FoldY_XY_angle;
	float t15 = ((Abs_XYZ_switches & 1) == 0 ? t14 : abs(t14)) + Inv_xC;
	float t16 = t8 * mb3d_aboxplatinum_p_cos_FoldY_YZ_angle + t5 * mb3d_aboxplatinum_p_sin_FoldY_YZ_angle;
	float t17 = t12 * mb3d_aboxplatinum_p_cos_FoldY_XY_angle - t13 * mb3d_aboxplatinum_p_sin_FoldY_XY_angle;
	float t18 = t16 * mb3d_aboxplatinum_p_cos_FoldY_YZ_angle + t17 * mb3d_aboxplatinum_p_sin_FoldY_YZ_angle;
	float t19 = abs(t18 + Fold) - (abs(t18 - Fold) + t18);
	float t20 = ((Abs_XYZ_switches & 4) == 0 ? t19 : abs(t19)) + Inv_zC;
	float t21 = t17 * mb3d_aboxplatinum_p_cos_FoldY_YZ_angle - t16 * mb3d_aboxplatinum_p_sin_FoldY_YZ_angle;
	float t22 = ((Abs_XYZ_switches & 2) == 0 ? t21 : abs(t21)) + Inv_yC;
	float t23 = (t20 * t20 + t22 * t22 + t15 * t15) * mb3d_aboxplatinum_p_rcp_Inv_Radius;
	float t24 = mb3d_aboxplatinum_p_sqr_MinR_div_IR <= t23 ? (t23 <= 1.0 ? Scale / t23 : Scale) : mb3d_aboxplatinum_p_Scale_div_sqr_MinR_div_IR;
	float t25 = t15 * t24 - Scale * Inv_xC;
	float t26 = t22 * t24 - Inv_yC * Scale;
	float t27 = t20 * t24 - Inv_zC * Scale;
	x = t25 * mb3d_aboxplatinum_m0[0][0] + t26 * mb3d_aboxplatinum_m0[0][1] + t27 * mb3d_aboxplatinum_m0[0][2] + it.J1;
	y = t25 * mb3d_aboxplatinum_m0[1][0] + t26 * mb3d_aboxplatinum_m0[1][1] + t27 * mb3d_aboxplatinum_m0[1][2] + it.J2;
	z = t25 * mb3d_aboxplatinum_m0[2][0] + t26 * mb3d_aboxplatinum_m0[2][1] + t27 * mb3d_aboxplatinum_m0[2][2] + it.J3;
	w = w * t24;
}

void mb3d_aboxplatinum_prepare() {
	mb3d_aboxplatinum_p_Scale_div_sqr_MinR_div_IR = Scale / m3_sqr(max(1e-18, MinR_IR));
	mb3d_aboxplatinum_p_sqr_MinR_div_IR = m3_sqr(max(1e-18, MinR_IR));
	mb3d_aboxplatinum_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
	mb3d_aboxplatinum_p_rcp_Inv_Radius = m3_rcp(Inv_Radius);
	mb3d_aboxplatinum_p_sin_FoldX_XY_angle = sin(radians(FoldX_XY_angle));
	mb3d_aboxplatinum_p_cos_FoldX_XY_angle = cos(radians(FoldX_XY_angle));
	mb3d_aboxplatinum_p_sin_FoldX_XZ_angle = sin(radians(FoldX_XZ_angle));
	mb3d_aboxplatinum_p_cos_FoldX_XZ_angle = cos(radians(FoldX_XZ_angle));
	mb3d_aboxplatinum_p_sin_FoldY_XY_angle = sin(radians(FoldY_XY_angle));
	mb3d_aboxplatinum_p_cos_FoldY_XY_angle = cos(radians(FoldY_XY_angle));
	mb3d_aboxplatinum_p_sin_FoldY_YZ_angle = sin(radians(FoldY_YZ_angle));
	mb3d_aboxplatinum_p_cos_FoldY_YZ_angle = cos(radians(FoldY_YZ_angle));
}
