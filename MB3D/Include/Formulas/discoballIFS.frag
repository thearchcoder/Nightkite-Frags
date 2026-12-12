#donotrun
// discoballIFS
// M3Formulas/discoballIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Integer   PolyfoldXY       default 20
//   Integer   PolyfoldXZ       default 25
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Integer   Apply scale+add  default 1
//   Double    Radius           default 1
//   Double    Thickness        default 0.01
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 1.57079632675, double const3 = 0.017453293
//
// Plots a "faceted" sphere using the powerful PolyFoldEx.
// The sphere is empty inside (good for placing something in!)
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group discoballIFS
// PolyfoldXY
uniform int PolyfoldXY; slider[0,20,40]
// PolyfoldXZ
uniform int PolyfoldXZ; slider[0,25,50]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Radius
uniform float Radius; slider[-2,1,2]
// Thickness
uniform float Thickness; slider[-2,0.01,2]
#group default

void mb3d_discoballifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = 6.283185307 * (roundEven(0.159154943 * (1.57079632675 - atan(t2, t3)) * float(PolyfoldXY)) / float(PolyfoldXY));
	float t6 = t2 * cos(t5) + t3 * sin(t5);
	float t7 = 6.283185307 * (roundEven(0.159154943 * (1.57079632675 - atan(t6, t4)) * float(PolyfoldXZ)) / float(PolyfoldXZ));
	float t8 = abs(t6 * cos(t7) + t4 * sin(t7) - Radius) - Thickness;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t8 / Scale : t8;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
