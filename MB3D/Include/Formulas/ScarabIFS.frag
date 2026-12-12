#donotrun
// ScarabIFS
// M3Formulas/ScarabIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    ScarabR1         default 0.5
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    ScarabR2         default 1.5
//   Integer   Apply scale+add  default 1
//
// Revolution surface of the Scarabaeus sextic curve;
//
// (x2 + y2) (x2 + y2 + R1 x)^2 - R2^2 (x2 - y2)^2 = 0
//
// Looks more like a bell to me.
// Source; Shikin, E. V. Handbook and Atlas of Curves
//
// Luca GN 2012

#group ScarabIFS
// ScarabR1
uniform float ScarabR1; slider[-2,0.5,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// ScarabR2
uniform float ScarabR2; slider[-3,1.5,3]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
#group default

void mb3d_scarabifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * t2;
	float t6 = t3 * t3 + t4 * t4;
	float t7 = t5 + t6;
	float t8 = t7 + ScarabR1 * t2;
	float t9 = sqrt(sqrt(t7 * (t8 * t8) + t5 * t6 * (abs(ScarabR2) * abs(ScarabR2))));
	float t10 = t9 - sqrt(sqrt(t5 * t5 + t6 * t6) * abs(ScarabR2));
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t10 / Scale : t10;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
