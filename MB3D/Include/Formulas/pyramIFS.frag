#donotrun
// pyramIFS
// M3Formulas/pyramIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Length           default 2
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    Pinch/Punch      default 0
//   Integer   Apply scale+add  default 1
//   Double    ZTwist           default 0
//
// Pyramid based on Quadray coords plus some funny shape mangling.
// You can get bird-like shapes playing with the twist factor.
// The pinch can morph the solid into a ninja-star.
//
// Luca GN 2012

#group pyramIFS
// Length
uniform float Length; slider[-4,2,4]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Pinch/Punch
uniform float Pinch_Punch; slider[-2,0,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// ZTwist
uniform float ZTwist; slider[-2,0,2]
#group default

void mb3d_pyramifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t4 * ZTwist;
	float t6 = sin(t5);
	float t7 = cos(t5);
	float t8 = t2 * t6 - t3 * t7;
	float t9 = t2 * t7 + t3 * t6;
	float t10 = t8 + t9 + t4;
	float t11 = t8 - t9 - t4;
	float t12 = t10 <= t11 ? t11 : t10;
	float t13 = t9 - t8 - t4;
	float t14 = t12 <= t13 ? t13 : t12;
	float t15 = t4 - t8 - t9;
	float t16 = (t14 <= t15 ? t15 : t14) - Length + sqrt(t8 * t8 + t9 * t9 + t4 * t4) * Pinch_Punch;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t16 / Scale : t16;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
