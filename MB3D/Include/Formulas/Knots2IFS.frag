#donotrun
// Knots2IFS
// M3Formulas/Knots2IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Radius 1              default 2
//   2doubles  Scale                 default 2
//   2doubles  Z add                 default 0
//   Double    Y add                 default 0
//   Double    X add                 default 0
//   Double    Radius 2              default 0.25
//   Integer   Apply scale+add       default 0
//   Integer   Order                 default -3
//   Integer   Mobius X              default 2
//   Integer   Mobius Y              default 4
//   Double    Radius 3              default -1
//   Integer   Change this to close  default 3
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 10000000000, double const3 = 1.57079632675
// Has a loop
//
// Tool for plotting customized torus knots. As always, it's best to use it using the real-time Navi preview.
// This is an "extended version" of my knot routine, kindly shared by Knighty.
// It allows you to see a big number of knots impossible to obtain with plain "KnotsIFS",
// for example Figure 8 - the simplest not torical knot. It needs a "Lissajous" style coding.
// Some complicated knots will not show correctly in automatic, looking like an open string.
// That's incorrect of course; knot's ends must be connected.
// When this happens, increase the last integer controller; the "string" (sooner or later) will close.
// Don't use the last controller mindlessly, or the routine can become very slow.
//
// Luca GN 2012

#group Knots2IFS
// Radius 1
uniform float Radius_1; slider[-4,2,4]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Radius 2
uniform float Radius_2; slider[-2,0.25,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// Order
uniform int Order; slider[-6,-3,10]
// Mobius X
uniform int Mobius_X; slider[0,2,10]
// Mobius Y
uniform int Mobius_Y; slider[0,4,10]
// Radius 3
uniform float Radius_3; slider[-2,-1,2]
// Change this to close
uniform int Change_this_to_close; slider[0,3,10]
#group default

void mb3d_knots2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = sqrt(t3 * t3 + t2 * t2);
	float vRout = 10000000000.0;
	float tmp42 = atan(t3, t2);
	int edx = Change_this_to_close;
	for (;;) {
		int t11 = edx - 1;
		if (t11 <= 0) break;
		float t12 = tmp42 + 6.283185307;
		float t13 = t12 / float(Order);
		float t14 = cos(t13 * float(Mobius_X)) * Radius_3 + t5 - Radius_1;
		float t15 = sin(t13 * float(Mobius_Y)) * Radius_3 + t4 - Radius_1;
		float t16 = sqrt(t14 * t14 + t15 * t15);
		vRout = vRout <= t16 ? vRout : t16;
		tmp42 = t12;
		edx = t11;
	}
	float t6 = (tmp42 + 6.283185307) / float(Order);
	float t7 = cos(t6 * float(Mobius_X)) * Radius_3 + t5 - Radius_1;
	float t8 = sin(t6 * float(Mobius_Y)) * Radius_3 + t4 - Radius_1;
	float t9 = sqrt(t7 * t7 + t8 * t8);
	float t10 = (vRout <= t9 ? vRout : t9) - Radius_2;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t10 / Scale : t10;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
