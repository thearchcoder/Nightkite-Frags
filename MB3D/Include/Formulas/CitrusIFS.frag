#donotrun
// CitrusIFS
// M3Formulas/CitrusIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Citrus add       default 3.3
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         Citrus sub       default 8
//   Integer        Apply scale+add  default 1
//   3singleangles  CitrusRot        default 0
// Constants: double const0 = 1
//
// Citrus surface (from MathWorld). Very similar to piriform.
// Added rotation and customizers...
//
// Equation;
//   CiMul * (x*x + z*z) +y^3 * ((y - CiSub) ^ 3) = 0
//
// EDIT - Added a defix (cylindrical scissor)
//
// Luca GN 2012

#group CitrusIFS
// Citrus add
uniform float Citrus_add; slider[-6.6,3.3,6.6]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Citrus sub
uniform float Citrus_sub; slider[-16,8,16]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// CitrusRot X
uniform float CitrusRot_X; slider[-180,0,180]
// CitrusRot Y
uniform float CitrusRot_Y; slider[-180,0,180]
// CitrusRot Z
uniform float CitrusRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_citrusifs_m0;

void mb3d_citrusifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_citrusifs_m0[0][0] + t3 * mb3d_citrusifs_m0[0][1] + t4 * mb3d_citrusifs_m0[0][2];
	float t6 = t5 - Citrus_add;
	float t7 = t6 * (t6 * t6) * t5 * t5 * t5;
	bool t8 = t7 >= 0.0;
	float t9 = t2 * mb3d_citrusifs_m0[2][0] + t3 * mb3d_citrusifs_m0[2][1] + t4 * mb3d_citrusifs_m0[2][2];
	float t10 = t2 * mb3d_citrusifs_m0[1][0] + t3 * mb3d_citrusifs_m0[1][1] + t4 * mb3d_citrusifs_m0[1][2];
	float t11 = t10 * t10;
	float t12 = (t9 * t9 + t11) * Citrus_sub;
	float t13 = sqrt(sqrt(t8 ? t7 + t12 : t12)) - sqrt(sqrt(t8 ? 0.0 : -t7));
	float t14 = sqrt(t5 * t5 + t11) - Citrus_sub - Citrus_sub - Citrus_sub;
	float t15 = t13 <= t14 ? t14 : t13;
	float t16 = abs(t9) - Citrus_sub - Citrus_sub - Citrus_sub;
	float t17 = t15 <= t16 ? t16 : t15;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t17 / Scale : t17;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_citrusifs_prepare() {
	mb3d_citrusifs_m0 = m3_rot3(CitrusRot_X, CitrusRot_Y, CitrusRot_Z);
}
