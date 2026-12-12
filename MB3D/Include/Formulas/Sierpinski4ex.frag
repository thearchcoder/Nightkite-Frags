#donotrun
// Sierpinski4ex
// M3Formulas/Sierpinski4ex.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DESCALE=0.2, ADESCALE=1.1, DEOPTION=6, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale      default 2
//   Double         CScale X   default 1
//   Double         CScale Y   default 1
//   Double         CScale Z   default 1
//   Double         CScale W   default 1
//   6singleangles  Rotation   default 0
//   Double         Rot X-off  default 0.5
//   Double         Rot Y-off  default 0.5
//   Double         Rot Z-off  default 0.5
//   Double         Rot W-off  default 0.5
//
// Description:
// NOTES: See Sierpinski4.
//
// This is a 4D extension of the 3D Sierpinski KIFS, with a built-in 4D rotation,
// plus you can move arbitrarily in 4D the rotation center. Of course this has no
// effect until you change the rotation angles - if you leave zero, no rotation and no offset! :)
//
//
// LUCA GN 2011

#group Sierpinski4ex
// Scale
uniform float Scale; slider[-4,2,4]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,1,2]
// CScale Z
uniform float CScale_Z; slider[-2,1,2]
// CScale W
uniform float CScale_W; slider[-2,1,2]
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

mat4 mb3d_sierpinski4ex_m0;

void mb3d_sierpinski4ex_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 - Scale;
	bool t2 = y <= -x;
	float t3 = t2 ? y : -x;
	bool t4 = z <= t3;
	float t5 = t4 ? z : t3;
	bool t6 = w <= t5;
	float t7 = Rot_Y_off - (t6 ? w : t5);
	float t8 = t6 ? t5 : w;
	float t9 = t4 ? t3 : z;
	float t10 = -(t2 ? -x : y);
	bool t11 = t9 <= t10;
	float t12 = t11 ? t9 : t10;
	bool t13 = t8 <= t12;
	float t14 = Rot_X_off - (t13 ? t8 : t12);
	float t15 = t13 ? t12 : t8;
	float t16 = -(t11 ? t10 : t9);
	bool t17 = t15 <= t16;
	float t18 = Rot_Z_off - (t17 ? t15 : t16);
	float t19 = (t17 ? t16 : t15) + Rot_W_off;
	x = CScale_X * t1 + (t7 * mb3d_sierpinski4ex_m0[0][0] + t14 * mb3d_sierpinski4ex_m0[0][1] + t18 * mb3d_sierpinski4ex_m0[0][2] + t19 * mb3d_sierpinski4ex_m0[0][3] - Rot_Y_off) * Scale;
	y = CScale_Y * t1 + (t7 * mb3d_sierpinski4ex_m0[1][0] + t14 * mb3d_sierpinski4ex_m0[1][1] + t18 * mb3d_sierpinski4ex_m0[1][2] + t19 * mb3d_sierpinski4ex_m0[1][3] - Rot_X_off) * Scale;
	z = CScale_Z * t1 + (t7 * mb3d_sierpinski4ex_m0[2][0] + t14 * mb3d_sierpinski4ex_m0[2][1] + t18 * mb3d_sierpinski4ex_m0[2][2] + t19 * mb3d_sierpinski4ex_m0[2][3] - Rot_Z_off) * Scale;
	w = CScale_W * t1 + (t7 * mb3d_sierpinski4ex_m0[3][0] + t14 * mb3d_sierpinski4ex_m0[3][1] + t18 * mb3d_sierpinski4ex_m0[3][2] + t19 * mb3d_sierpinski4ex_m0[3][3] - Rot_W_off) * Scale;
	it.Deriv1 = Scale * it.Deriv1;
}

void mb3d_sierpinski4ex_prepare() {
	mb3d_sierpinski4ex_m0 = m3_rot4(Rotation_YZ, Rotation_XZ, Rotation_XY, Rotation_XW, Rotation_YW, Rotation_ZW);
}
