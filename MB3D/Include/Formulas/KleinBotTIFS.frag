#donotrun
// KleinBotTIFS
// M3Formulas/KleinBotTIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    MaxTRadius        default 0.6
//   2doubles  Scale             default 2
//   2doubles  Z add             default 0
//   Double    Y add             default 0
//   Double    X add             default 0
//   Double    MinTRadius        default 0.2
//   Integer   Apply scale+add   default 1
//   Double    Bottle thickness  default 0.05
// Constants: double const0 = 1, double const1 = 2, double const2 = 0.05, double const3 = 0.5, double const4 = 0.3183
//
// A torical Klein Bottle; note that you can "enter inside" it, even if it has not inside or outside.
// The crossing surfaces are removed, so it looks like a real Klein bottle should look. Cut at z=0 to confirm it.
//
// Luca GN 2012

#group KleinBotTIFS
// MaxTRadius
uniform float MaxTRadius; slider[-2,0.6,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// MinTRadius
uniform float MinTRadius; slider[-2,0.2,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Bottle thickness
uniform float Bottle_thickness; slider[-2,0.05,2]
#group default

void mb3d_kleinbottifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = t3 >= 0.0;
	float t6 = t2 + (t5 ? -1.0 : 1.0);
	float t7 = t3 * t3;
	float t8 = sqrt(t6 * t6 + t7) - 1.0;
	float t9 = t4 * t4;
	bool t10 = (!t5 ? 1 : -1) == 1;
	float t11 = sqrt(t2 * t2 + t7) - 2.0;
	float t12 = sqrt(t11 * t11 + t9) - (0.3183 * atan(t3, t2) * (MinTRadius + MinTRadius) + MaxTRadius);
	float t13 = t10 ? t12 : 0.0;
	float t14 = abs(sqrt(t8 * t8 + t9) - MaxTRadius) - Bottle_thickness + (abs(t13) - t13);
	float t15 = t2 + 2.0;
	float t16 = sqrt(t15 * t15 + t9) + MinTRadius - MaxTRadius;
	float t17 = t10 ? abs(t12) - Bottle_thickness : abs(sqrt(t16 * t16 + t7) - MinTRadius) - Bottle_thickness;
	float t18 = t14 <= t17 ? t14 : t17;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t18 / Scale : t18;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
