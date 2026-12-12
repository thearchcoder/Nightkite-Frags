#donotrun
// KleinBagelIFS
// M3Formulas/KleinBagelIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Radius 1         default 1.5
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 2
//   Double    Radius 2         default 0.1
//   Integer   Apply scale+add  default 1
//   Integer   Boxy XY          default 0
//   Integer   Mobius           default 1
//   Double    Aspect Ratio     default 1
// Constants: double const0 = 0.5
//
// Variation of the torus; this is a Klein bottle parametrization, in R3.
// In cut section it shows a Lemniscate of Gerono, and it has a half Mobius twist.
// It is NOT a "knot" but a self-intersecting surface. Try to cut it to see interesting figures.
//
// Luca GN 2012

#group KleinBagelIFS
// Radius 1
uniform float Radius_1; slider[-3,1.5,3]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-4,2,4]
// Radius 2
uniform float Radius_2; slider[-2,0.1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Boxy XY
uniform int Boxy_XY; slider[0,0,10]
// Mobius
uniform int Mobius; slider[0,1,10]
// Aspect Ratio
uniform float Aspect_Ratio; slider[-2,1,2]
#group default

void mb3d_kleinbagelifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * Aspect_Ratio;
	float t6 = (Boxy_XY == 0 ? sqrt(t5 * t5 + t3 * t3) : abs(t5) <= abs(t3) ? abs(t3) : abs(t5)) - Radius_1;
	float t7 = 0.5 * (atan(t2, t3) * float(Mobius));
	float t8 = cos(t7);
	float t9 = sin(t7);
	float t10 = t6 * t8 + t4 * t9;
	float t11 = t10 * t10;
	float t12 = t6 * t9 - t4 * t8;
	float t13 = 0.5 * sqrt(abs(t11 * t11 - t11 + t12 * t12)) - Radius_2;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t13 / Scale : t13;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
