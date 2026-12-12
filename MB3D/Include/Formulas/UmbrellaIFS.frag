#donotrun
// UmbrellaIFS
// M3Formulas/UmbrellaIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    CutBoxSz         default 2
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    Thickness        default 0.01
//   Integer   Apply scale+add  default 1
//   Integer   Flip XZ          default 0
//   Double    OTrapOnDist      default 0.1
//   Double    OTrapOnIts       default 0.1
//   Double    OTrapOffset      default 0
// Constants: double const0 = 0.1
//
// A cubic curve modified, its basic equation is very simple;
//
// y*z*z - x*x = 0 (Whytney's umbrella)
//
// The center and the x axis are singularities for that surface.
//
// Looks like a modern sculpture.
//
// Luca GN 2012

#group UmbrellaIFS
// CutBoxSz
uniform float CutBoxSz; slider[-4,2,4]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Thickness
uniform float Thickness; slider[-2,0.01,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Flip XZ
uniform int Flip_XZ; slider[0,0,10]
// OTrapOnDist
uniform float OTrapOnDist; slider[-2,0.1,2]
// OTrapOnIts
uniform float OTrapOnIts; slider[-2,0.1,2]
// OTrapOffset
uniform float OTrapOffset; slider[-2,0,2]
#group default

void mb3d_umbrellaifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = Flip_XZ == 0;
	float t6 = t5 ? t2 : t4;
	float t7 = t5 ? t4 : t2;
	float t8 = 0.1 * (abs(t6 * t6 - t7 * t3 * t3 + Thickness) - Thickness);
	float t9 = t8 <= 1.0 ? t8 : sqrt(sqrt(t8));
	float t10 = abs(t6) - CutBoxSz;
	float t11 = abs(t3) - CutBoxSz;
	float t12 = t10 <= t11 ? t11 : t10;
	float t13 = abs(t7) - CutBoxSz;
	float t14 = t12 <= t13 ? t13 : t12;
	float t15 = t9 <= t14 ? t14 : t9;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t15 / Scale : t15;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs((t3 * t6 - t7) * OTrapOnDist + float(it.ItResultI) * OTrapOnIts + OTrapOffset);
}
