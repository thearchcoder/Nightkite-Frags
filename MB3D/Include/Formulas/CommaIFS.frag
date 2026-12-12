#donotrun
// CommaIFS
// M3Formulas/CommaIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    R1               default -1
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    R2               default 0.24
//   Integer   Apply scale+add  default 1
//   Double    R3               default 1.5
//   Double    R sphere         default 0.37
//   Integer   Flip X-Z         default 0
//   Integer   Flip Y-Z         default 0
//   Integer   Signs            default 0
// Constants: double const0 = 0.159155, double const1 = 0.5, double const2 = 0
//
// Approximate "Yin-Yang" shape. Looked closely it is not perfect but it's nice for some decorations.
// Inspired from a PovRay shape (but different).
// Flip and sign changes are useful to 'rotate' around the shape.
//
// Luca GN 2012

#group CommaIFS
// R1
uniform float R1; slider[-2,-1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// R2
uniform float R2; slider[-2,0.24,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// R3
uniform float R3; slider[-3,1.5,3]
// R sphere
uniform float R_sphere; slider[-2,0.37,2]
// Flip X-Z
uniform int Flip_X_Z; slider[0,0,10]
// Flip Y-Z
uniform int Flip_Y_Z; slider[0,0,10]
// Signs
uniform int Signs; slider[0,0,10]
#group default

void mb3d_commaifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = Flip_X_Z == 0;
	float t6 = t5 ? t2 : t4;
	float t7 = (Signs & 1) == 0 ? -t6 : t6;
	bool t8 = Flip_Y_Z == 0;
	float t9 = t5 ? t4 : t2;
	float t10 = t8 ? t3 : t9;
	float t11 = (Signs & 2) == 0 ? -t10 : t10;
	float t12 = t11 * t11;
	float t13 = sqrt(t7 * t7 + t12) - R3;
	float t14 = t8 ? t9 : t3;
	float t15 = (Signs & 4) == 0 ? -t14 : t14;
	float t16 = t15 * t15;
	float t17 = 0.159155 * atan(t11, t7);
	float t18 = t17 * t17;
	float t19 = sqrt(t13 * t13 + t16) - ((t17 + (t18 - t18 * t17)) * R1 + R2);
	float t20 = t7 + R3;
	float t21 = sqrt(t20 * t20 + t12 + t16) - R_sphere;
	float t22 = t19 <= t21 ? t19 : t21;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t22 / Scale : t22;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
