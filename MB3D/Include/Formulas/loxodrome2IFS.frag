#donotrun
// loxodrome2IFS
// M3Formulas/loxodrome2IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Angle (max 360)        default 30
//   2doubles  Scale                  default 2
//   2doubles  Z add                  default 0
//   Double    Y add                  default 0
//   Double    X add                  default 2
//   Double    Spiral speed           default 0.7
//   Integer   Apply scale+add        default 1
//   Double    RepeatAngle (max 720)  default 120
//   Double    Atan Add               default 0
//   Double    Thickness              default 0.01
//   Double    zMul                   default -2.5
//   Double    ZeroZ radius           default 0.2
//   Integer   Style (pos or neg)     default 0
// Constants: double const0 = 114.591559, double const1 = 0.008726646, double const2 = 0.05, double const3 = -0.1, double const4 = 0.999999999, double const5 = 1.02, double const6 = 3.142
//
// Mix between "loxodrome" and "quadrics" to get new cool shapes
// (like the cylinder) in a "loxodromic" fashion.
// You can still get the "normal" loxodrome playing with the params.
// Styles are another twist to the appearance. Try -1!
//
// Again, inspired by the Incendia baseshapes.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// signbit(x) true if the sign bit is set (also for -0.0)

#group loxodrome2IFS
// Angle (max 360)
uniform float Angle_max_360; slider[-60,30,60]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-4,2,4]
// Spiral speed
uniform float Spiral_speed; slider[-2,0.7,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// RepeatAngle (max 720)
uniform float RepeatAngle_max_720; slider[-240,120,240]
// Atan Add
uniform float Atan_Add; slider[-2,0,2]
// Thickness
uniform float Thickness; slider[-2,0.01,2]
// zMul
uniform float zMul; slider[-5,-2.5,5]
// ZeroZ radius
uniform float ZeroZ_radius; slider[-2,0.2,2]
// Style (pos or neg)
uniform int Style_pos_or_neg; slider[0,0,10]
#group default

void mb3d_loxodrome2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = Style_pos_or_neg < 0 ? sin(3.142 * abs(t4)) : abs(t4);
	float t6 = Spiral_speed * log2(Style_pos_or_neg == 1 || Style_pos_or_neg == -1 ? t5 : 1.0 - t5);
	float t7 = (!m3_signbit(t4) ? t6 : -t6) + Atan_Add;
	float t8 = sin(t7);
	float t9 = cos(t7);
	float t10 = 114.591559 * atan(t2 * t8 - t3 * t9, t2 * t9 + t3 * t8) / RepeatAngle_max_720;
	float t11 = abs(t4) <= 0.999999999 ? -(0.008726646 * ((abs((t10 - roundEven(t10)) * RepeatAngle_max_720) / Angle_max_360 - 1.0) * Angle_max_360)) : -0.1;
	float t12 = 0.05 * (sqrt(abs(t2 * t2 + t3 * t3 + t4 * t4 * zMul - ZeroZ_radius)) - Thickness);
	float t13 = t11 <= t12 ? t12 : t11;
	float t14 = abs(t4) - 1.02;
	float t15 = t13 <= t14 ? t14 : t13;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t15 / Scale : t15;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
