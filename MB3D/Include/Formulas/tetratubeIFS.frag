#donotrun
// tetratubeIFS
// M3Formulas/tetratubeIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double       Radius           default 0.1
//   Double       Sub Y            default 1
//   Double       Sub Z            default 0
//   2doubles     Scale            default 2
//   Double       Z add            default 0
//   Double       Y add            default 0
//   Double       X add            default 3
//   Doubleangle  Rotate XZ        default 45
//   Doubleangle  Rotate XY        default 0
//   Integer      apply scale+add  default 1
//   Double       Sphere pos       default 1.414
//   Double       Sphere R         default 0.2
//   Double       OTClr Tube       default 1
//   Double       OTClr Sphere     default 2
//
// Of course this formula is inspired by the awesome work of Knighty.
// Those scripts are a lot more customizable, but forgive me...
//
// A tetrahedral shape based on a plain cylinder DE, after a foldingTetraFull and a rotation on XZ plane.
// Nice variations can be seen for different angles and values!

#group tetratubeIFS
// Radius
uniform float Radius; slider[-2,0.1,2]
// Sub Y
uniform float Sub_Y; slider[-2,1,2]
// Sub Z
uniform float Sub_Z; slider[-2,0,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-6,3,6]
// Rotate XZ
uniform float Rotate_XZ; slider[-180,45,180]
// Rotate XY
uniform float Rotate_XY; slider[-180,0,180]
// apply scale+add
uniform int apply_scale_add; slider[0,1,10]
// Sphere pos
uniform float Sphere_pos; slider[-2.828,1.414,2.828]
// Sphere R
uniform float Sphere_R; slider[-2,0.2,2]
// OTClr Tube
uniform float OTClr_Tube; slider[-2,1,2]
// OTClr Sphere
uniform float OTClr_Sphere; slider[-4,2,4]
#group default

float mb3d_tetratubeifs_p_sin_Rotate_XZ;
float mb3d_tetratubeifs_p_cos_Rotate_XZ;
float mb3d_tetratubeifs_p_sin_Rotate_XY;
float mb3d_tetratubeifs_p_cos_Rotate_XY;

void mb3d_tetratubeifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = t4 <= -t2;
	float t6 = t5 ? t4 : -t2;
	bool t7 = t3 <= t6;
	float t8 = t7 ? t6 : t3;
	float t9 = -(t5 ? -t2 : t4);
	bool t10 = t8 <= t9;
	float t11 = t10 ? t9 : t8;
	float t12 = -(t10 ? t8 : t9);
	float t13 = -(t7 ? t3 : t6);
	bool t14 = t12 <= t13;
	float t15 = t14 ? t13 : t12;
	bool t16 = t11 <= t15;
	float t17 = t16 ? t11 : t15;
	float t18 = t14 ? t12 : t13;
	bool t19 = t17 <= t18;
	float t20 = t19 ? t17 : t18;
	float t21 = t19 ? t18 : t17;
	float t22 = t20 * mb3d_tetratubeifs_p_cos_Rotate_XZ - t21 * mb3d_tetratubeifs_p_sin_Rotate_XZ;
	float t23 = t16 ? t15 : t11;
	float t24 = t22 * mb3d_tetratubeifs_p_sin_Rotate_XY + t23 * mb3d_tetratubeifs_p_cos_Rotate_XY - Sub_Y;
	float t25 = t24 * t24;
	float t26 = t20 * mb3d_tetratubeifs_p_sin_Rotate_XZ + t21 * mb3d_tetratubeifs_p_cos_Rotate_XZ - Sub_Z;
	float t27 = t26 * t26;
	float t28 = sqrt(t25 + t27) - Radius;
	float t29 = abs(t22 * mb3d_tetratubeifs_p_cos_Rotate_XY - t23 * mb3d_tetratubeifs_p_sin_Rotate_XY) - Sphere_pos;
	float t30 = sqrt(t29 * t29 + t25 + t27) - Sphere_R;
	bool t31 = t28 < t30;
	float t32 = t31 ? t28 : t30;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t32 / Scale : t32;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = t31 ? OTClr_Tube : OTClr_Sphere;
}

void mb3d_tetratubeifs_prepare() {
	mb3d_tetratubeifs_p_sin_Rotate_XZ = sin(radians(Rotate_XZ));
	mb3d_tetratubeifs_p_cos_Rotate_XZ = cos(radians(Rotate_XZ));
	mb3d_tetratubeifs_p_sin_Rotate_XY = sin(radians(Rotate_XY));
	mb3d_tetratubeifs_p_cos_Rotate_XY = cos(radians(Rotate_XY));
}
