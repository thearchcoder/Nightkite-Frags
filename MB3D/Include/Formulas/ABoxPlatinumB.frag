#donotrun
// ABoxPlatinumB
// M3Formulas/ABoxPlatinumB.m3f from github.com/thargor6/mb3d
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
// X and Y folds are rotatable, but due to an approximation in the formula the result is distorted.
// The result will NOT be infinitely zoomable with nice results, but it's interesting anyway.
// I decided to leave it as a variant.
// If Fold angles are zero, this is absolutely identical to the normal version!
//
// Luca GN 2012

#group ABoxPlatinumB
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

float mb3d_aboxplatinumb_p_Scale_div_sqr_MinR_div_IR;
float mb3d_aboxplatinumb_p_sqr_MinR_div_IR;
mat3 mb3d_aboxplatinumb_m0;
float mb3d_aboxplatinumb_p_rcp_Inv_Radius;
float mb3d_aboxplatinumb_p_sin_FoldX_XY_angle;
float mb3d_aboxplatinumb_p_cos_FoldX_XY_angle;
float mb3d_aboxplatinumb_p_sin_FoldX_XZ_angle;
float mb3d_aboxplatinumb_p_cos_FoldX_XZ_angle;
float mb3d_aboxplatinumb_p_sin_FoldY_XY_angle;
float mb3d_aboxplatinumb_p_cos_FoldY_XY_angle;
float mb3d_aboxplatinumb_p_sin_FoldY_YZ_angle;
float mb3d_aboxplatinumb_p_cos_FoldY_YZ_angle;

void mb3d_aboxplatinumb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * mb3d_aboxplatinumb_p_cos_FoldX_XZ_angle - z * mb3d_aboxplatinumb_p_sin_FoldX_XZ_angle;
	float t2 = t1 * mb3d_aboxplatinumb_p_cos_FoldX_XY_angle - y * mb3d_aboxplatinumb_p_sin_FoldX_XY_angle;
	float t3 = ((abs(t2 + Fold) - (abs(t2 - Fold) + t2)) * mb3d_aboxplatinumb_p_cos_FoldX_XY_angle - (t1 * mb3d_aboxplatinumb_p_sin_FoldX_XY_angle + y * mb3d_aboxplatinumb_p_cos_FoldX_XY_angle) * mb3d_aboxplatinumb_p_sin_FoldX_XY_angle) * mb3d_aboxplatinumb_p_cos_FoldX_XZ_angle;
	float t4 = t3 - (x * mb3d_aboxplatinumb_p_sin_FoldX_XZ_angle + z * mb3d_aboxplatinumb_p_cos_FoldX_XZ_angle) * mb3d_aboxplatinumb_p_sin_FoldX_XZ_angle;
	float t5 = ((Abs_XYZ_switches & 1) == 0 ? t4 : abs(t4)) + Inv_xC;
	float t6 = abs(z + Fold) - (abs(z - Fold) + z);
	float t7 = ((Abs_XYZ_switches & 4) == 0 ? t6 : abs(t6)) + Inv_zC;
	float t8 = y * mb3d_aboxplatinumb_p_cos_FoldY_YZ_angle - z * mb3d_aboxplatinumb_p_sin_FoldY_YZ_angle;
	float t9 = t8 * mb3d_aboxplatinumb_p_cos_FoldY_XY_angle - x * mb3d_aboxplatinumb_p_sin_FoldY_XY_angle;
	float t10 = ((abs(t9 + Fold) - (abs(t9 - Fold) + t9)) * mb3d_aboxplatinumb_p_cos_FoldY_XY_angle - (t8 * mb3d_aboxplatinumb_p_sin_FoldY_XY_angle + x * mb3d_aboxplatinumb_p_cos_FoldY_XY_angle) * mb3d_aboxplatinumb_p_sin_FoldY_XY_angle) * mb3d_aboxplatinumb_p_cos_FoldY_YZ_angle;
	float t11 = t10 - (y * mb3d_aboxplatinumb_p_sin_FoldY_YZ_angle + z * mb3d_aboxplatinumb_p_cos_FoldY_YZ_angle) * mb3d_aboxplatinumb_p_sin_FoldY_YZ_angle;
	float t12 = ((Abs_XYZ_switches & 2) == 0 ? t11 : abs(t11)) + Inv_yC;
	float t13 = (t7 * t7 + t12 * t12 + t5 * t5) * mb3d_aboxplatinumb_p_rcp_Inv_Radius;
	float t14 = mb3d_aboxplatinumb_p_sqr_MinR_div_IR <= t13 ? (t13 <= 1.0 ? Scale / t13 : Scale) : mb3d_aboxplatinumb_p_Scale_div_sqr_MinR_div_IR;
	float t15 = t5 * t14 - Inv_xC * Scale;
	float t16 = t12 * t14 - Inv_yC * Scale;
	float t17 = t7 * t14 - Inv_zC * Scale;
	x = t15 * mb3d_aboxplatinumb_m0[0][0] + t16 * mb3d_aboxplatinumb_m0[0][1] + t17 * mb3d_aboxplatinumb_m0[0][2] + it.J1;
	y = t15 * mb3d_aboxplatinumb_m0[1][0] + t16 * mb3d_aboxplatinumb_m0[1][1] + t17 * mb3d_aboxplatinumb_m0[1][2] + it.J2;
	z = t15 * mb3d_aboxplatinumb_m0[2][0] + t16 * mb3d_aboxplatinumb_m0[2][1] + t17 * mb3d_aboxplatinumb_m0[2][2] + it.J3;
	w = w * t14;
}

void mb3d_aboxplatinumb_prepare() {
	mb3d_aboxplatinumb_p_Scale_div_sqr_MinR_div_IR = Scale / m3_sqr(max(1e-18, MinR_IR));
	mb3d_aboxplatinumb_p_sqr_MinR_div_IR = m3_sqr(max(1e-18, MinR_IR));
	mb3d_aboxplatinumb_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
	mb3d_aboxplatinumb_p_rcp_Inv_Radius = m3_rcp(Inv_Radius);
	mb3d_aboxplatinumb_p_sin_FoldX_XY_angle = sin(radians(FoldX_XY_angle));
	mb3d_aboxplatinumb_p_cos_FoldX_XY_angle = cos(radians(FoldX_XY_angle));
	mb3d_aboxplatinumb_p_sin_FoldX_XZ_angle = sin(radians(FoldX_XZ_angle));
	mb3d_aboxplatinumb_p_cos_FoldX_XZ_angle = cos(radians(FoldX_XZ_angle));
	mb3d_aboxplatinumb_p_sin_FoldY_XY_angle = sin(radians(FoldY_XY_angle));
	mb3d_aboxplatinumb_p_cos_FoldY_XY_angle = cos(radians(FoldY_XY_angle));
	mb3d_aboxplatinumb_p_sin_FoldY_YZ_angle = sin(radians(FoldY_YZ_angle));
	mb3d_aboxplatinumb_p_cos_FoldY_YZ_angle = cos(radians(FoldY_YZ_angle));
}
