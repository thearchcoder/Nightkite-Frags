#donotrun
// RiemSqrtIFS
// M3Formulas/RiemSqrtIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    CutBoxSz          default 2
//   2doubles  Scale             default 2
//   2doubles  Z add             default 0
//   Double    Y add             default 0
//   Double    X add             default 0
//   Double    Orientation of x  default 0
//   Integer   Apply scale+add   default 1
//   Integer   Symmetry order    default 1
//   Double    zAmpl             default 1
//   Double    Swirly            default 0
// Constants: double const0 = 0.5, double const1 = 0.017453293
//
// This plots the solid limited by the "Riemann square root surface" and the unit cube (no z limits though).
// Idea came from this image;
//
// http://en.wikipedia.org/wiki/File:Riemann_surface_sqrt.jpg
//
// After some reading, I came up with this implicit expression;
//
// z +- sqrt(sqrt(x2 + y2)) * abs(cos(0.5*atan2(y,x))) = 0
//
// Added also three extra modifiers just for fun :)
//
// Luca GN 2012

#group RiemSqrtIFS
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
// Orientation of x
uniform float Orientation_of_x; slider[-2,0,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Symmetry order
uniform int Symmetry_order; slider[0,1,10]
// zAmpl
uniform float zAmpl; slider[-2,1,2]
// Swirly
uniform float Swirly; slider[-2,0,2]
#group default

void mb3d_riemsqrtifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = sqrt(sqrt(t2 * t2 + t3 * t3));
	float t6 = t5 * abs(cos(0.5 * (atan(t3, t2) * float(Symmetry_order) + 0.017453293 * Orientation_of_x) + t5 * Swirly)) * zAmpl;
	float t7 = t6 + t4;
	float t8 = t6 - t4;
	float t9 = -(t7 <= t8 ? t7 : t8);
	float t10 = abs(t2) - CutBoxSz;
	float t11 = t9 <= t10 ? t10 : t9;
	float t12 = abs(t3) - CutBoxSz;
	float t13 = t11 <= t12 ? t12 : t11;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t13 / Scale : t13;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
