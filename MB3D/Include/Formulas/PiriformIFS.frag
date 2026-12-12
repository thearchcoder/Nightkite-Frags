#donotrun
// PiriformIFS
// M3Formulas/PiriformIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    PiriRadius1             default 0
//   2doubles  Scale                   default 2
//   2doubles  Z add                   default 0
//   Double    Y add                   default 0
//   Double    X add                   default 0
//   Double    PiriRadius2             default 0
//   Integer   Apply scale+add         default 1
//   Integer   Kiss / Norm / DingDong  default 1
//   Double    Limit X                 default -1
//   Integer   Flip X-Z                default 0
//   Integer   Mirror                  default 0
// Constants: double const0 = 0.5
//
// A family of simple but very elegant revolution surfaces. The origin is a singularity if r1=r2=0.
// In normal piriform it is "infinitely sharp".
//
// A base algorithm;
//
// #define sqrt0(a) ((a<0) ? 0 : sqrt(a))
// // flip x,z and x = -x
// u = IntPow(x,curvetype); // try 2,3,4
// DE = sqrt0(u*x + y*y + z*z + r1) - sqrt0(u + r2);
// // some variants are infinitely extended. To optionally "fix" this, use a limiter for x.
// if (limit > 0) {
// DE = min (DE, abs(x) - limit);
// }
//
// Luca GN 2012

#group PiriformIFS
// PiriRadius1
uniform float PiriRadius1; slider[-2,0,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// PiriRadius2
uniform float PiriRadius2; slider[-2,0,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Kiss / Norm / DingDong
uniform int Kiss_Norm_DingDong; slider[0,1,10]
// Limit X
uniform float Limit_X; slider[-2,-1,2]
// Flip X-Z
uniform int Flip_X_Z; slider[0,0,10]
// Mirror
uniform int Mirror; slider[0,0,10]
#group default

void mb3d_piriformifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = Flip_X_Z == 0;
	float t6 = t5 ? t2 : t4;
	float t7 = Mirror == 0 ? -t6 : abs(t6);
	float t8 = t7 * t7;
	float t9 = Kiss_Norm_DingDong == 0 ? t8 * t7 : t8;
	float t10 = Kiss_Norm_DingDong == 2 ? t9 : t9 * t7;
	float t11 = t5 ? t4 : t2;
	float t12 = t10 * t7 + t3 * t3 + t11 * t11 + PiriRadius2;
	float t13 = t10 + PiriRadius1;
	float t14 = sqrt(0.5 * (t12 + abs(t12))) - sqrt(0.5 * (t13 + abs(t13)));
	float t15 = abs(t7) - Limit_X;
	float t16 = Limit_X <= 0.0 || !(t14 <= t15) ? t14 : t15;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t16 / Scale : t16;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
