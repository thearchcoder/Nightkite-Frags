#donotrun
// PSphereIFS
// M3Formulas/PSphereIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Pseudo Radius    default 3
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    Max Radius       default 2.85
//   Integer   Apply scale+add  default 1
//   Double    Thickness        default 0.001
//   Double    Min Radius       default 0.1
//   Integer   Flip XZ / YZ     default 0
//   Integer   Upside down      default 0
// Constants: double const0 = 0.3, double const1 = 0.02
//
// Pretty 3D "surface" generated from the implicit expression of the tractrix. Similar to QCylinder.
// It is infinitely extended but for this purpose I limited it to the most interesting part...
//
// x = sqrt ( y*y + x*x )
// m = sqrt ( a*a + x*x )
// n = sqrt min (( a*a - x*x ) , 0) // avoids math errors
// DE = z - (a ln (( a + n ) / x) - n) // more or less... + some additional juggling and a defix
// // I multiplied by ( R+0.5)*0.3 in the end to fix DE
// // basic formula is copied from; http://it.wikipedia.org/wiki/Trattrice_(geometria) thanks a lot
//
// Luca GN 2012

#group PSphereIFS
// Pseudo Radius
uniform float Pseudo_Radius; slider[-6,3,6]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Max Radius
uniform float Max_Radius; slider[-5.7,2.85,5.7]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Thickness
uniform float Thickness; slider[-2,0.001,2]
// Min Radius
uniform float Min_Radius; slider[-2,0.1,2]
// Flip XZ / YZ
uniform int Flip_XZ_YZ; slider[0,0,10]
// Upside down
uniform int Upside_down; slider[0,0,10]
#group default

void mb3d_psphereifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = Flip_XZ_YZ == 1;
	float t6 = t5 ? t4 : t2;
	bool t7 = Flip_XZ_YZ == -1;
	float t8 = t5 ? t2 : t4;
	float t9 = t7 ? t8 : t3;
	float t10 = t6 * t6 + t9 * t9;
	float t11 = Pseudo_Radius * Pseudo_Radius - t10;
	float t12 = sqrt(t11 + abs(t11));
	float t13 = sqrt(t10);
	float t14 = t7 ? t3 : t8;
	float t15 = abs(log((t12 + Pseudo_Radius) / t13) * Pseudo_Radius - t12 - (Upside_down == 0 ? t14 : -t14)) - Thickness;
	float t16 = t15 * abs(0.3 * t13 + 0.02);
	float t17 = t13 - Max_Radius;
	float t18 = t16 <= t17 ? t17 : t16;
	float t19 = Min_Radius - t13;
	float t20 = t18 <= t19 ? t19 : t18;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t20 / Scale : t20;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
