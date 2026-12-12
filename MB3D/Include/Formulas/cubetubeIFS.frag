#donotrun
// cubetubeIFS
// M3Formulas/cubetubeIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double       Radius           default 0.1
//   Double       Sub Y            default 1
//   Double       Sub Z            default 1
//   2doubles     Scale            default 2
//   Double       Z add            default 0
//   Double       Y add            default 0
//   Double       X add            default 3
//   Doubleangle  Rotate XZ        default 0
//   Doubleangle  Rotate XY        default 0
//   Integer      apply scale+add  default 1
//   Double       Sphere pos       default 1
//   Double       Sphere R         default 0.2
//   Double       OTClr Tube       default 1
//   Double       OTClr Sphere     default 2
//
// Of course this formula is inspired by the awesome work of Knighty.
// Those scripts are a lot more customizable, but forgive me...
//
// A cubic shape based on a plain cylinder DE, after a foldingOct and a rotation on XZ plane.
// Nice variations can be seen for different angles and values!
//
// For example;
//
// OCTAHEDRON; SUBY = 1, SUBZ = 0, ROTATIONS = (90, -45)
// TRUNC CUBE; SUBY = 1, SUBZ = 0.666667 , ROTATIONS = (45, 0)

#group cubetubeIFS
// Radius
uniform float Radius; slider[-2,0.1,2]
// Sub Y
uniform float Sub_Y; slider[-2,1,2]
// Sub Z
uniform float Sub_Z; slider[-2,1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-6,3,6]
// Rotate XZ
uniform float Rotate_XZ; slider[-180,0,180]
// Rotate XY
uniform float Rotate_XY; slider[-180,0,180]
// apply scale+add
uniform int apply_scale_add; slider[0,1,10]
// Sphere pos
uniform float Sphere_pos; slider[-2,1,2]
// Sphere R
uniform float Sphere_R; slider[-2,0.2,2]
// OTClr Tube
uniform float OTClr_Tube; slider[-2,1,2]
// OTClr Sphere
uniform float OTClr_Sphere; slider[-4,2,4]
#group default

float mb3d_cubetubeifs_p_sin_Rotate_XZ;
float mb3d_cubetubeifs_p_cos_Rotate_XZ;
float mb3d_cubetubeifs_p_sin_Rotate_XY;
float mb3d_cubetubeifs_p_cos_Rotate_XY;

void mb3d_cubetubeifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = abs(t4) < abs(t2);
	float t6 = t5 ? abs(t2) : abs(t4);
	bool t7 = abs(t3) < t6;
	float t8 = t7 ? abs(t3) : t6;
	float t9 = t5 ? abs(t4) : abs(t2);
	bool t10 = t8 < t9;
	float t11 = t10 ? t8 : t9;
	float t12 = t10 ? t9 : t8;
	float t13 = t11 * mb3d_cubetubeifs_p_cos_Rotate_XZ - t12 * mb3d_cubetubeifs_p_sin_Rotate_XZ;
	float t14 = t7 ? t6 : abs(t3);
	float t15 = t13 * mb3d_cubetubeifs_p_sin_Rotate_XY + t14 * mb3d_cubetubeifs_p_cos_Rotate_XY - Sub_Y;
	float t16 = t15 * t15;
	float t17 = t11 * mb3d_cubetubeifs_p_sin_Rotate_XZ + t12 * mb3d_cubetubeifs_p_cos_Rotate_XZ - Sub_Z;
	float t18 = t17 * t17;
	float t19 = sqrt(t16 + t18) - Radius;
	float t20 = abs(t13 * mb3d_cubetubeifs_p_cos_Rotate_XY - t14 * mb3d_cubetubeifs_p_sin_Rotate_XY) - Sphere_pos;
	float t21 = sqrt(t20 * t20 + t16 + t18) - Sphere_R;
	bool t22 = t19 < t21;
	float t23 = t22 ? t19 : t21;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t23 / Scale : t23;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = t22 ? OTClr_Tube : OTClr_Sphere;
}

void mb3d_cubetubeifs_prepare() {
	mb3d_cubetubeifs_p_sin_Rotate_XZ = sin(radians(Rotate_XZ));
	mb3d_cubetubeifs_p_cos_Rotate_XZ = cos(radians(Rotate_XZ));
	mb3d_cubetubeifs_p_sin_Rotate_XY = sin(radians(Rotate_XY));
	mb3d_cubetubeifs_p_cos_Rotate_XY = cos(radians(Rotate_XY));
}
