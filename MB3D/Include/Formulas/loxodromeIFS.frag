#donotrun
// loxodromeIFS
// M3Formulas/loxodromeIFS.m3f from github.com/thargor6/mb3d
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
//   Double    OTrapOnIts             default 0.1
//   Double    OTrapOffset            default 0.1
//   Double    OTrapSides             default -0.1
// Constants: double const0 = 114.591559, double const1 = 0.008726646, double const2 = 180, double const3 = -0.1, double const4 = 0.999999999, double const5 = 1
//
// Modified version of "slice" to get a "loxodrome-like" shape.
// Note that at the poles the shape is less clear (they are singularities).
// A series of very similar shapes are illustrated in Escher's woodcuts
// "Sphere Surface with Fish" and "Sphere Spirals". Also this is an Incendia
// baseshape.
//
// Use a low raystep or it will look crappy!
//
// Updated with colors.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range
// signbit(x) true if the sign bit is set (also for -0.0)

#group loxodromeIFS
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
// OTrapOnIts
uniform float OTrapOnIts; slider[-2,0.1,2]
// OTrapOffset
uniform float OTrapOffset; slider[-2,0.1,2]
// OTrapSides
uniform float OTrapSides; slider[-2,-0.1,2]
#group default

void mb3d_loxodromeifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = abs(t4) <= 0.999999999;
	float t6 = Spiral_speed * log2(1.0 - abs(t4));
	float t7 = (!m3_signbit(t4) ? t6 : -t6) + Atan_Add;
	float t8 = sin(t7);
	float t9 = cos(t7);
	float t10 = 114.591559 * atan(t2 * t8 - t3 * t9, t2 * t9 + t3 * t8) / RepeatAngle_max_720;
	int t11 = int(roundEven(t10));
	float t12 = t5 ? -(0.008726646 * ((abs((t10 - float(t11)) * RepeatAngle_max_720) / Angle_max_360 - 1.0) * Angle_max_360)) : -0.1;
	float t13 = abs(sqrt(t2 * t2 + t3 * t3 + t4 * t4) - 1.0 + Thickness) - Thickness;
	float t14 = t12 <= t13 ? t13 : t12;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t14 / Scale : t14;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs(float(it.ItResultI) * OTrapOnIts + OTrapOffset + float(!t5 ? 0 : t11) * OTrapSides);
}
