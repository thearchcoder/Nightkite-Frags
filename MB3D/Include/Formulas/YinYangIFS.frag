#donotrun
// YinYangIFS
// M3Formulas/YinYangIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Radius 1         default 0.5
//   2doubles       Scale            default 1
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         Radius 2         default 0.1
//   Integer        Apply scale+add  default 1
//   Double         Radius Spheres   default 0.2
//   3singleangles  YinYangRot       default 0
// Constants: double const0 = -1
//
// The symbol of Tao, made with toruses and spheres. Added too rotations.
//
// Luca GN 2012

#group YinYangIFS
// Radius 1
uniform float Radius_1; slider[-2,0.5,2]
// Scale
uniform float Scale; slider[-2,1,2]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Radius 2
uniform float Radius_2; slider[-2,0.1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Radius Spheres
uniform float Radius_Spheres; slider[-2,0.2,2]
// YinYangRot X
uniform float YinYangRot_X; slider[-180,0,180]
// YinYangRot Y
uniform float YinYangRot_Y; slider[-180,0,180]
// YinYangRot Z
uniform float YinYangRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_yinyangifs_m0;

void mb3d_yinyangifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_yinyangifs_m0[0][0] + t3 * mb3d_yinyangifs_m0[0][1] + t4 * mb3d_yinyangifs_m0[0][2];
	float t6 = t2 * mb3d_yinyangifs_m0[1][0] + t3 * mb3d_yinyangifs_m0[1][1] + t4 * mb3d_yinyangifs_m0[1][2];
	float t7 = t6 * t6;
	float t8 = sqrt(t5 * t5 + t7) - Radius_1 - Radius_1;
	float t9 = t2 * mb3d_yinyangifs_m0[2][0] + t3 * mb3d_yinyangifs_m0[2][1] + t4 * mb3d_yinyangifs_m0[2][2];
	float t10 = t9 * t9;
	float t11 = sqrt(t8 * t8 + t10) - Radius_2;
	float t12 = abs(t5) - Radius_1;
	float t13 = sqrt(t12 * t12 + t7 + t10) - Radius_Spheres;
	float t14 = t11 <= t13 ? t11 : t13;
	float t15 = t5 + (t6 >= 0.0 ? -Radius_1 : Radius_1);
	float t16 = sqrt(t15 * t15 + t7) - Radius_1;
	float t17 = sqrt(t16 * t16 + t10) - Radius_2;
	float t18 = t14 <= t17 ? t14 : t17;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t18 / Scale : t18;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_yinyangifs_prepare() {
	mb3d_yinyangifs_m0 = m3_rot3(YinYangRot_X, YinYangRot_Y, YinYangRot_Z);
}
