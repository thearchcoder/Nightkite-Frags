#donotrun
// TorusEllipIFS
// M3Formulas/TorusEllipIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Radius 1         default 0.5
//   2doubles  Scale            default 1
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    Radius 2         default 0.1
//   Integer   Apply scale+add  default 1
//   Integer   Boxy XY          default 0
//   Integer   Boxy Z           default 0
//   Double    Elliptic         default 0.2
//
// Cute variations of the torus. Looks like a moon. Found on italian Wikipedia (thanks!)
// Be careful with "Elliptic", you may get an infinitely big object!
//
// Luca GN 2012

#group TorusEllipIFS
// Radius 1
uniform float Radius_1; slider[-2,0.5,2]
// Scale
uniform float Scale; slider[-2,1,2]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Radius 2
uniform float Radius_2; slider[-2,0.1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Boxy XY
uniform int Boxy_XY; slider[0,0,10]
// Boxy Z
uniform int Boxy_Z; slider[0,0,10]
// Elliptic
uniform float Elliptic; slider[-2,0.2,2]
#group default

void mb3d_torusellipifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = (Boxy_XY == 0 ? sqrt(t2 * t2 + t3 * t3) : abs(t2) <= abs(t3) ? abs(t3) : abs(t2)) - Radius_1;
	float t6 = (Boxy_Z == 0 ? sqrt(t5 * t5 + t4 * t4) : abs(t5) <= abs(t4) ? abs(t4) : abs(t5)) - Radius_2;
	float t7 = t6 + t2 * Elliptic;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t7 / Scale : t7;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
