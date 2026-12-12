#donotrun
// MitreIFS
// M3Formulas/MitreIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         YZ add           default 4.1
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         X2R mul          default 1.6
//   Integer        Apply scale+add  default 1
//   3singleangles  MitreRot         default 90
// Constants: double const0 = 0.3
//
// Simple finite quartic surface. Added rotation and customizers
//
// Equation;
//   x2Rmul * x*x * (x*x + y*y + z*z) - y*y *( YZadd - y*y + z*z ) = 0
//
// Luca GN 2012

#group MitreIFS
// YZ add
uniform float YZ_add; slider[-8.2,4.1,8.2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// X2R mul
uniform float X2R_mul; slider[-3.2,1.6,3.2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// MitreRot X
uniform float MitreRot_X; slider[-180,90,180]
// MitreRot Y
uniform float MitreRot_Y; slider[-180,90,180]
// MitreRot Z
uniform float MitreRot_Z; slider[-180,90,180]
#group default

mat3 mb3d_mitreifs_m0;

void mb3d_mitreifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_mitreifs_m0[1][0] + t3 * mb3d_mitreifs_m0[1][1] + t4 * mb3d_mitreifs_m0[1][2];
	float t6 = t5 * t5;
	float t7 = t2 * mb3d_mitreifs_m0[2][0] + t3 * mb3d_mitreifs_m0[2][1] + t4 * mb3d_mitreifs_m0[2][2];
	float t8 = t7 * t7;
	float t9 = (YZ_add + (-t6 - t8)) * t5 * t5;
	bool t10 = t9 >= 0.0;
	float t11 = t2 * mb3d_mitreifs_m0[0][0] + t3 * mb3d_mitreifs_m0[0][1] + t4 * mb3d_mitreifs_m0[0][2];
	float t12 = t11 * t11 + (t6 + t8);
	float t13 = t12 * X2R_mul * t11 * t11;
	float t14 = sqrt(t12) - YZ_add;
	float t15 = t14 + abs(t14);
	float t16 = t15 + t15;
	float t17 = 0.3 * (sqrt(sqrt(t10 ? t13 : t13 - t9)) - sqrt(sqrt(t10 ? t9 : 0.0)) + (t16 + t16));
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t17 / Scale : t17;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_mitreifs_prepare() {
	mb3d_mitreifs_m0 = m3_rot3(MitreRot_X, MitreRot_Y, MitreRot_Z);
}
