#donotrun
// boardIFS
// M3Formulas/boardIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Bump             default 0.1
//   2doubles       Scale            default 1
//   2doubles       Z add            default -0.1
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         Checker scale    default 2
//   Integer        Apply scale+add  default 0
//   3singleangles  Rotate           default 0
//   Integer        Variation        default 0
//   Double         OTrapClr 1       default 1
//   Double         OTrapClr 2       default 0
//   Double         OTrapOnIts       default 0.1
// Constants: double const0 = 300
//
// Quick attempt to realize a checkerboard. (Function used; sin(x)*sin(y) )
//
// Variations available;
// 0. Standard
// 1. Inverse map - best seen at a big Checker scale
// 2. Cayley map (Mobius transform) - best seen at a big Checker scale
// 3. Logarithmic
// 4. Polar
//
// Updated for new release; now supports colors.
//
// Luca GN 2012

#group boardIFS
// Bump
uniform float Bump; slider[-2,0.1,2]
// Scale
uniform float Scale; slider[-2,1,2]
// Z add
uniform float Z_add; slider[-2,-0.1,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Checker scale
uniform float Checker_scale; slider[-4,2,4]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// Rotate X
uniform float Rotate_X; slider[-180,0,180]
// Rotate Y
uniform float Rotate_Y; slider[-180,0,180]
// Rotate Z
uniform float Rotate_Z; slider[-180,0,180]
// Variation
uniform int Variation; slider[0,0,10]
// OTrapClr 1
uniform float OTrapClr_1; slider[-2,1,2]
// OTrapClr 2
uniform float OTrapClr_2; slider[-2,0,2]
// OTrapOnIts
uniform float OTrapOnIts; slider[-2,0.1,2]
#group default

mat3 mb3d_boardifs_m0;

void mb3d_boardifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = Variation == 4;
	bool t6 = Variation == 3;
	bool t7 = Variation == 2;
	bool t8 = Variation == 1;
	float t9 = t2 * mb3d_boardifs_m0[0][0] + t3 * mb3d_boardifs_m0[0][1] + t4 * mb3d_boardifs_m0[0][2];
	float t10 = t2 * mb3d_boardifs_m0[1][0] + t3 * mb3d_boardifs_m0[1][1] + t4 * mb3d_boardifs_m0[1][2];
	float t11 = 1.0 / (t9 * t9 + t10 * t10);
	float t12 = t8 ? t11 * t9 : t9;
	float t13 = t12 * t12;
	float t14 = t8 ? t11 * t10 : t10;
	float t15 = t14 + 1.0;
	float t16 = 1.0 / (t13 + t15 * t15);
	float t17 = t7 ? (t13 + t14 * t14 - 1.0) * t16 : t12;
	float t18 = t7 ? -(t12 + t12) * t16 : t14;
	float t19 = 1.0 / log2(t17 * t17 + t18 * t18);
	float t20 = t6 ? t19 * t17 : t17;
	float t21 = t6 ? t19 * t18 : t18;
	float t22 = sin((t5 ? sqrt(t20 * t20 + t21 * t21) : t20) * Checker_scale) * sin((t5 ? atan(t21, t20) : t21) * Checker_scale);
	float t23 = 300.0 * t22 / Checker_scale;
	float t24 = t2 * mb3d_boardifs_m0[2][0] + t3 * mb3d_boardifs_m0[2][1] + t4 * mb3d_boardifs_m0[2][2];
	float t25 = Bump - t24;
	float t26 = t23 <= t25 ? t23 : t25;
	float t27 = t26 <= -t24 ? -t24 : t26;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t27 / Scale : t27;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = (t22 >= 0.0 ? OTrapClr_2 : OTrapClr_1) + float(it.ItResultI) * OTrapOnIts;
}

void mb3d_boardifs_prepare() {
	mb3d_boardifs_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
}
