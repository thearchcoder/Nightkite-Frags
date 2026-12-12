#donotrun
// foldcut8-IFS
// M3Formulas/foldcut8-IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Size             default 0.75
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 3
//   Integer   Apply scale+add  default 1
//   Double    R (pos or neg)   default 0
//   Double    Normal 1         default 1
//   Double    Normal 2         default 1
//   Double    Normal 3         default -0.5
//
// Based on a Knighty script. Added a sphere, that acts as a limit or a 'decoration' depending on its radius.
// Disable it putting R = 0 (default value). Negative sphere is very useful to show 'negative polyhedra' too.
// Normals change the shape; infinite combinations possible!
//
// Luca GN 2012
// signbit(x) true if the sign bit is set (also for -0.0)

#group foldcut8-IFS
// Size
uniform float Size; slider[-2,0.75,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-6,3,6]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// R (pos or neg)
uniform float R_pos_or_neg; slider[-2,0,2]
// Normal 1
uniform float Normal_1; slider[-2,1,2]
// Normal 2
uniform float Normal_2; slider[-2,1,2]
// Normal 3
uniform float Normal_3; slider[-2,-0.5,2]
#group default

void mb3d_foldcut8_ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = abs(t3) < abs(t4);
	float t6 = t5 ? abs(t4) : abs(t3);
	bool t7 = abs(t2) < t6;
	float t8 = t7 ? abs(t2) : t6;
	float t9 = t5 ? abs(t3) : abs(t4);
	bool t10 = t8 < t9;
	float t11 = (t10 ? t8 : t9) * Normal_2 + ((t7 ? t6 : abs(t2)) * Normal_1 + (t10 ? t9 : t8) * Normal_3) - Size;
	float t12 = sqrt(t2 * t2 + t3 * t3 + t4 * t4) - abs(R_pos_or_neg);
	bool t13 = t11 < t12;
	float t14 = !m3_signbit(R_pos_or_neg) ? (t13 ? t11 : t12) : t13 ? t12 : t11;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t14 / Scale : t14;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
