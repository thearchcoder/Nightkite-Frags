#donotrun
// diniIFS
// M3Formulas/diniIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Pseudo Radius     default 3
//   2doubles  Scale             default 2
//   2doubles  Z add             default 0
//   Double    Y add             default 0
//   Double    X add             default 0
//   Double    Max Radius        default 2.85
//   Integer   Apply scale+add   default 1
//   Double    Thickness         default 0.001
//   Double    Min Radius        default 0.1
//   Integer   Flip XZ / YZ      default 0
//   Integer   Upside down       default 0
//   Double    Spiral tightness  default 0.2
// Constants: double const0 = 0.3, double const1 = 0.02, double const2 = 1e+200
// Loop unrolled, fixed trip count
//
// Modified pseudosphere. Generates Dini's helix, a famous surface.
// Note; this is very slow, due to the complex shape and functions.
//
// Luca GN 2012

#group diniIFS
// Pseudo Radius
uniform float Pseudo_Radius; slider[-6,3,6]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Max Radius
uniform float Max_Radius; slider[-5.7,2.85,5.7]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Thickness
uniform float Thickness; slider[-2,0.001,2]
// Min Radius
uniform float Min_Radius; slider[-2,0.1,2]
// Flip XZ / YZ
uniform int Flip_XZ_YZ; slider[0,0,10]
// Upside down
uniform int Upside_down; slider[0,0,10]
// Spiral tightness
uniform float Spiral_tightness; slider[-2,0.2,2]
#group default

const float mb3d_diniifs_PI = 3.141592653589793;

void mb3d_diniifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = Flip_XZ_YZ == 1;
	float t6 = t5 ? t4 : t2;
	bool t7 = Flip_XZ_YZ == -1;
	float t8 = t5 ? t2 : t4;
	float t9 = t7 ? t8 : t3;
	float t10 = t6 * t6 + t9 * t9;
	float t11 = Pseudo_Radius * Pseudo_Radius - t10;
	float t12 = sqrt(t11 + abs(t11));
	float t13 = sqrt(t10);
	float t14 = log((t12 + Pseudo_Radius) / t13) * Pseudo_Radius - t12;
	float t15 = t14 - atan(t9 - t6, t9 + t6) * Spiral_tightness;
	float t16 = t7 ? t3 : t8;
	float t17 = Upside_down == 0 ? t16 : -t16;
	float t18 = abs(0.3 * t13 + 0.02);
	float t19 = (abs(t15 - t17) - Thickness) * t18;
	float t20 = t13 - Max_Radius;
	float t21 = t19 <= t20 ? t20 : t19;
	float t22 = Min_Radius - t13;
	float t23 = t21 <= t22 ? t22 : t21;
	float t24 = t23 <= -t9 ? -t9 : t23;
	float t25 = t24 >= 3.0e38 ? 3.0e38 : t24;
	float t26 = mb3d_diniifs_PI * Spiral_tightness;
	float t27 = t17 + t26;
	float t28 = (abs(t14 - atan(t6 - t9, -t9 - t6) * Spiral_tightness - t27) - Thickness) * t18;
	float t29 = t28 <= t20 ? t20 : t28;
	float t30 = t29 <= t22 ? t22 : t29;
	float t31 = t30 <= t9 ? t9 : t30;
	float t32 = t25 <= t31 ? t25 : t31;
	float t33 = (abs(t15 - (t27 + t26)) - Thickness) * t18;
	float t34 = t33 <= t20 ? t20 : t33;
	float t35 = t34 <= t22 ? t22 : t34;
	float t36 = t35 <= -t9 ? -t9 : t35;
	float t37 = t32 <= t36 ? t32 : t36;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t37 / Scale : t37;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
