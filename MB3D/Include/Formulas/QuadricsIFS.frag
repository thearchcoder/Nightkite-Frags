#donotrun
// QuadricsIFS
// M3Formulas/QuadricsIFS.m3f from github.com/thargor6/mb3d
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
//   Double    Thickness        default 0.5
//   Integer   Apply scale+add  default 1
//   Double    zMul             default -0.7
//   Double    HypOffset        default -0.2
//   Integer   Half cut         default 0
//   Integer   Flip X-Z         default 0
//
// A tool for the real quadrics of revolution. They are cut with a box scissor.
// Enable "half cut" for a different cut style.
//
// Luca GN 2012

#group QuadricsIFS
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
uniform float Thickness; slider[-2,0.5,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// zMul
uniform float zMul; slider[-2,-0.7,2]
// HypOffset
uniform float HypOffset; slider[-2,-0.2,2]
// Half cut
uniform int Half_cut; slider[0,0,10]
// Flip X-Z
uniform int Flip_X_Z; slider[0,0,10]
#group default

void mb3d_quadricsifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = Flip_X_Z == 0;
	float t6 = t5 ? t4 : t2;
	float t7 = t5 ? t2 : t4;
	float t8 = sqrt(abs(t6 * t6 + (t3 * t3 + t7 * t7 * zMul) - HypOffset)) - Thickness;
	float t9 = Half_cut == 0 ? abs(t7) - CutBoxSz : t7;
	float t10 = abs(t3) - CutBoxSz;
	float t11 = t9 <= t10 ? t10 : t9;
	float t12 = abs(t6) - CutBoxSz;
	float t13 = t11 <= t12 ? t12 : t11;
	float t14 = t8 <= t13 ? t13 : t8;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t14 / Scale : t14;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
