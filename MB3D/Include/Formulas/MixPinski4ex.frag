#donotrun
// MixPinski4ex
// M3Formulas/MixPinski4ex.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DESCALE=0.2, ADESCALE=2, DEOPTION=6, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale      default 2
//   Double         CScale X   default 1
//   Double         CScale Y   default 1
//   Double         CScale Z   default 0.5
//   Double         CScale W   default 0.5
//   6singleangles  Rotation   default 0
//   Double         Rot X-off  default 0.5
//   Double         Rot Y-off  default 0.5
//   Double         Rot Z-off  default 0.5
//   Double         Rot W-off  default 0.5
//
// Description:
//
// NOTES: See Sierpinski4ex and Menger4ex for any explanation.
//
// LUCA GN 2011

#group MixPinski4ex
// Scale
uniform float Scale; slider[-4,2,4]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,1,2]
// CScale Z
uniform float CScale_Z; slider[-2,0.5,2]
// CScale W
uniform float CScale_W; slider[-2,0.5,2]
// Rotation YZ
uniform float Rotation_YZ; slider[-180,0,180]
// Rotation XZ
uniform float Rotation_XZ; slider[-180,0,180]
// Rotation XY
uniform float Rotation_XY; slider[-180,0,180]
// Rotation XW
uniform float Rotation_XW; slider[-180,0,180]
// Rotation YW
uniform float Rotation_YW; slider[-180,0,180]
// Rotation ZW
uniform float Rotation_ZW; slider[-180,0,180]
// Rot X-off
uniform float Rot_X_off; slider[-2,0.5,2]
// Rot Y-off
uniform float Rot_Y_off; slider[-2,0.5,2]
// Rot Z-off
uniform float Rot_Z_off; slider[-2,0.5,2]
// Rot W-off
uniform float Rot_W_off; slider[-2,0.5,2]
#group default

mat4 mb3d_mixpinski4ex_m0;

void mb3d_mixpinski4ex_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = y <= -x;
	float t2 = t1 ? y : -x;
	bool t3 = z <= t2;
	float t4 = t3 ? z : t2;
	bool t5 = w <= t4;
	float t6 = Rot_Y_off - (t5 ? w : t4);
	float t7 = t5 ? t4 : w;
	float t8 = t3 ? t2 : z;
	float t9 = -(t1 ? -x : y);
	bool t10 = t8 <= t9;
	float t11 = t10 ? t8 : t9;
	bool t12 = t7 <= t11;
	float t13 = Rot_X_off - (t12 ? t7 : t11);
	float t14 = t12 ? t11 : t7;
	float t15 = -(t10 ? t9 : t8);
	bool t16 = t14 <= t15;
	float t17 = Rot_Z_off - (t16 ? t14 : t15);
	float t18 = (t16 ? t15 : t14) + Rot_W_off;
	float t19 = Scale - 1.0;
	float t20 = t19 / Scale * CScale_Z;
	x = (t6 * mb3d_mixpinski4ex_m0[1][0] + t13 * mb3d_mixpinski4ex_m0[1][1] + t17 * mb3d_mixpinski4ex_m0[1][2] + t18 * mb3d_mixpinski4ex_m0[1][3] - Rot_X_off) * Scale - t19 * CScale_X;
	y = (t6 * mb3d_mixpinski4ex_m0[0][0] + t13 * mb3d_mixpinski4ex_m0[0][1] + t17 * mb3d_mixpinski4ex_m0[0][2] + t18 * mb3d_mixpinski4ex_m0[0][3] - Rot_Y_off) * Scale - t19 * CScale_Y;
	z = (t20 - abs(t6 * mb3d_mixpinski4ex_m0[2][0] + t13 * mb3d_mixpinski4ex_m0[2][1] + t17 * mb3d_mixpinski4ex_m0[2][2] + t18 * mb3d_mixpinski4ex_m0[2][3] - Rot_Z_off - t20)) * Scale;
	w = (t6 * mb3d_mixpinski4ex_m0[3][0] + t13 * mb3d_mixpinski4ex_m0[3][1] + t17 * mb3d_mixpinski4ex_m0[3][2] + t18 * mb3d_mixpinski4ex_m0[3][3] - Rot_W_off) * Scale - t19 * CScale_W;
	it.Deriv1 = it.Deriv1 * Scale;
}

void mb3d_mixpinski4ex_prepare() {
	mb3d_mixpinski4ex_m0 = m3_rot4(Rotation_YZ, Rotation_XZ, Rotation_XY, Rotation_XW, Rotation_YW, Rotation_ZW);
}
