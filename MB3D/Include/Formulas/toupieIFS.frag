#donotrun
// toupieIFS
// M3Formulas/toupieIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Pseudo Radius    default 1
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         R-mul            default 1
//   Integer        Apply scale+add  default 1
//   3singleangles  ToupieRot        default 0
// Constants: double const0 = 0.5
//
// Toupie is an isosurface defined as follows;
//
// DE = sqrt4(x*x + y*y) - (zsub - abs(z))
//
// Luca GN 2012

#group toupieIFS
// Pseudo Radius
uniform float Pseudo_Radius; slider[-2,1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// R-mul
uniform float R_mul; slider[-2,1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// ToupieRot X
uniform float ToupieRot_X; slider[-180,0,180]
// ToupieRot Y
uniform float ToupieRot_Y; slider[-180,0,180]
// ToupieRot Z
uniform float ToupieRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_toupieifs_m0;

void mb3d_toupieifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_toupieifs_m0[0][0] + t3 * mb3d_toupieifs_m0[0][1] + t4 * mb3d_toupieifs_m0[0][2];
	float t6 = t2 * mb3d_toupieifs_m0[1][0] + t3 * mb3d_toupieifs_m0[1][1] + t4 * mb3d_toupieifs_m0[1][2];
	float t7 = sqrt(t5 * t5 + t6 * t6);
	float t8 = abs(t2 * mb3d_toupieifs_m0[2][0] + t3 * mb3d_toupieifs_m0[2][1] + t4 * mb3d_toupieifs_m0[2][2]);
	float t9 = sqrt(t7) * R_mul - (Pseudo_Radius - t8);
	float t10 = t7 - R_mul - R_mul - R_mul;
	float t11 = t9 <= t10 ? t10 : t9;
	float t12 = t8 - R_mul - R_mul - R_mul;
	float t13 = t11 <= t12 ? t12 : t11;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t13 / Scale : t13;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_toupieifs_prepare() {
	mb3d_toupieifs_m0 = m3_rot3(ToupieRot_X, ToupieRot_Y, ToupieRot_Z);
}
