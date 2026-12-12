#donotrun
// foldcut12-IFS
// M3Formulas/foldcut12-IFS.m3f from github.com/thargor6/mb3d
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
//   Double    Normal 1         default 0
//   Double    Normal 2         default 1
//   Double    Normal 3         default 1
// Constants: double const0 = -0.809017, double const1 = 0.309017, double const2 = 0.5
// Loop unrolled, fixed trip count
//
// Based on a Knighty script. Added a sphere, that acts as a limit or a 'decoration' depending on its radius.
// Disable it putting R = 0 (default value). Negative sphere is very useful to show 'negative polyhedra' too.
// Normals change the shape; infinite combinations possible!
//
// Luca GN 2012
// signbit(x) true if the sign bit is set (also for -0.0)

#group foldcut12-IFS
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
uniform float Normal_1; slider[-2,0,2]
// Normal 2
uniform float Normal_2; slider[-2,1,2]
// Normal 3
uniform float Normal_3; slider[-2,1,2]
#group default

void mb3d_foldcut12_ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = -0.809017 * abs(t2) + (0.309017 * abs(t3) + 0.5 * abs(t4));
	float t6 = -(t5 + abs(t5));
	float t7 = -0.809017 * t6 + abs(t2);
	float t8 = 0.309017 * t6 + abs(t3);
	float t9 = 0.5 * t6 + abs(t4);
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
	float t22 = t17 - 0.309017 * t21;
	float t23 = 0.5 * t21 + t18;
	float t24 = -0.809017 * t21 + t19;
	float t25 = abs(t22) * Normal_2 + (abs(t23) * Normal_1 + abs(t24) * Normal_3) - Size;
	float t26 = sqrt(t22 * t22 + t23 * t23 + t24 * t24) - abs(R_pos_or_neg);
	bool t27 = t25 < t26;
	float t28 = !m3_signbit(R_pos_or_neg) ? (t27 ? t25 : t26) : t27 ? t26 : t25;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t28 / Scale : t28;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
