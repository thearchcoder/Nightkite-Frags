#donotrun
// dodecatubeIFS
// M3Formulas/dodecatubeIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double       Radius           default 0.1
//   Double       Sub Y            default 1
//   Double       Sub Z            default -0.387298
//   2doubles     Scale            default 2
//   Double       Z add            default 0
//   Double       Y add            default 0
//   Double       X add            default 3
//   Doubleangle  Rotate XZ        default -70
//   Doubleangle  Rotate XY        default 30
//   Integer      apply scale+add  default 1
//   Double       Sphere pos       default 0.414214
//   Double       Sphere R         default 0.2
//   Double       OTClr Tube       default 1
//   Double       OTClr Sphere     default 2
// Constants: double const0 = -0.809017, double const1 = 0.309017, double const2 = 0.5
// Loop unrolled, fixed trip count
//
// Of course this formula is inspired by the awesome work of Knighty.
// Those scripts are a lot more customizable, but forgive me...
//
// A dodecahedral shape based on a plain cylinder DE, after a folding12 and a rotation on XZ plane.
// Nice variations can be seen for different angles and values!
// For example;
//
// ICOSIDODECA; SUBY = 1.6125, SUBZ = 1, ROTATIONS = (90, 0) and spherepos = 0.6125

#group dodecatubeIFS
// Radius
uniform float Radius; slider[-2,0.1,2]
// Sub Y
uniform float Sub_Y; slider[-2,1,2]
// Sub Z
uniform float Sub_Z; slider[-2,-0.387298,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-6,3,6]
// Rotate XZ
uniform float Rotate_XZ; slider[-180,-70,180]
// Rotate XY
uniform float Rotate_XY; slider[-180,30,180]
// apply scale+add
uniform int apply_scale_add; slider[0,1,10]
// Sphere pos
uniform float Sphere_pos; slider[-2,0.414214,2]
// Sphere R
uniform float Sphere_R; slider[-2,0.2,2]
// OTClr Tube
uniform float OTClr_Tube; slider[-2,1,2]
// OTClr Sphere
uniform float OTClr_Sphere; slider[-4,2,4]
#group default

float mb3d_dodecatubeifs_p_sin_Rotate_XZ;
float mb3d_dodecatubeifs_p_cos_Rotate_XZ;
float mb3d_dodecatubeifs_p_sin_Rotate_XY;
float mb3d_dodecatubeifs_p_cos_Rotate_XY;

void mb3d_dodecatubeifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = -0.809017 * abs(t3) + (0.309017 * abs(t4) + 0.5 * abs(t2));
	float t6 = -(t5 + abs(t5));
	float t7 = -0.809017 * t6 + abs(t3);
	float t8 = 0.309017 * t6 + abs(t4);
	float t9 = 0.5 * t6 + abs(t2);
	float t10 = 0.309017 * t7 + (-(0.5 * t8) + 0.809017 * t9);
	float t11 = t10 + abs(t10);
	float t12 = abs(t7 - 0.309017 * t11);
	float t13 = abs(0.5 * t11 + t8);
	float t14 = abs(-0.809017 * t11 + t9);
	float t15 = -0.809017 * t12 + (0.309017 * t13 + 0.5 * t14);
	float t16 = -(t15 + abs(t15));
	float t17 = -0.809017 * t16 + t12;
	float t18 = 0.309017 * t16 + t13;
	float t19 = 0.5 * t16 + t14;
	float t20 = 0.309017 * t17 + (-(0.5 * t18) + 0.809017 * t19);
	float t21 = t20 + abs(t20);
	float t22 = abs(t17 - 0.309017 * t21);
	float t23 = abs(-0.809017 * t21 + t19);
	float t24 = t22 * mb3d_dodecatubeifs_p_cos_Rotate_XZ - t23 * mb3d_dodecatubeifs_p_sin_Rotate_XZ;
	float t25 = abs(0.5 * t21 + t18);
	float t26 = t24 * mb3d_dodecatubeifs_p_sin_Rotate_XY + t25 * mb3d_dodecatubeifs_p_cos_Rotate_XY - Sub_Y;
	float t27 = t26 * t26;
	float t28 = t22 * mb3d_dodecatubeifs_p_sin_Rotate_XZ + t23 * mb3d_dodecatubeifs_p_cos_Rotate_XZ - Sub_Z;
	float t29 = t28 * t28;
	float t30 = sqrt(t27 + t29) - Radius;
	float t31 = abs(t24 * mb3d_dodecatubeifs_p_cos_Rotate_XY - t25 * mb3d_dodecatubeifs_p_sin_Rotate_XY) - Sphere_pos;
	float t32 = sqrt(t31 * t31 + t27 + t29) - Sphere_R;
	bool t33 = t30 < t32;
	float t34 = t33 ? t30 : t32;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t34 / Scale : t34;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = t33 ? OTClr_Tube : OTClr_Sphere;
}

void mb3d_dodecatubeifs_prepare() {
	mb3d_dodecatubeifs_p_sin_Rotate_XZ = sin(radians(Rotate_XZ));
	mb3d_dodecatubeifs_p_cos_Rotate_XZ = cos(radians(Rotate_XZ));
	mb3d_dodecatubeifs_p_sin_Rotate_XY = sin(radians(Rotate_XY));
	mb3d_dodecatubeifs_p_cos_Rotate_XY = cos(radians(Rotate_XY));
}
