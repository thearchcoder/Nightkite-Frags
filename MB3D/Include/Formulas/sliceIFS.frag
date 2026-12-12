#donotrun
// sliceIFS
// M3Formulas/sliceIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Angle (max 360)        default 12
//   2doubles  Scale                  default 2
//   2doubles  Z add                  default 0
//   Double    Y add                  default 0
//   Double    X add                  default 2
//   Double    Sph-Radius             default 1
//   Integer   Apply scale+add        default 1
//   Double    RepeatAngle (max 720)  default 120
//   Double    Thickness              default 0.01
// Constants: double const0 = 114.591559, double const1 = 0.008726646, double const2 = 180
//
// Funny tool that generates sliced spheres.
// Basic version (with the minimal amount of extra options for more speed).
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group sliceIFS
// Angle (max 360)
uniform float Angle_max_360; slider[-24,12,24]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-4,2,4]
// Sph-Radius
uniform float Sph_Radius; slider[-2,1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// RepeatAngle (max 720)
uniform float RepeatAngle_max_720; slider[-240,120,240]
// Thickness
uniform float Thickness; slider[-2,0.01,2]
#group default

void mb3d_sliceifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = 114.591559 * atan(t3, t2) / RepeatAngle_max_720;
	float t6 = -(0.008726646 * ((abs((t5 - roundEven(t5)) * RepeatAngle_max_720) / Angle_max_360 - 1.0) * Angle_max_360));
	float t7 = abs(sqrt(t2 * t2 + t3 * t3 + t4 * t4) - Sph_Radius + Thickness) - Thickness;
	float t8 = t6 <= t7 ? t7 : t6;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t8 / Scale : t8;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
