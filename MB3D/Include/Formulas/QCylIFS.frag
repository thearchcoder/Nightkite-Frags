#donotrun
// QCylIFS
// M3Formulas/QCylIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    DivergMul         default 0.3
//   2doubles  Scale             default 2
//   2doubles  Z add             default 0
//   Double    Y add             default 0
//   Double    X add             default 0
//   Double    Distance          default 0.2
//   Integer   Apply scale+add   default 1
//   Double    Pinnacle Limiter  default 3
//
// A quartic curve modified.
// The pinnacle can cause some DE trouble, decrease raystep/stepwidth or the limiter.
//
// Luca GN 2012

#group QCylIFS
// DivergMul
uniform float DivergMul; slider[-2,0.3,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Distance
uniform float Distance; slider[-2,0.2,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Pinnacle Limiter
uniform float Pinnacle_Limiter; slider[-6,3,6]
#group default

void mb3d_qcylifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = sqrt(t2 * t2 + t3 * t3);
	float t6 = abs(t4) - Pinnacle_Limiter;
	float t7 = t5 * abs(t4) + (t5 - 1.0) * DivergMul - Distance + (t6 + abs(t6));
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t7 / Scale : t7;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
