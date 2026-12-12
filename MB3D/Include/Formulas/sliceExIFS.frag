#donotrun
// sliceExIFS
// M3Formulas/sliceExIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Angle (max 360)          default 12
//   2doubles  Scale                    default 2
//   2doubles  Z add                    default 0
//   Double    Y add                    default 0
//   Double    X add                    default 2
//   Double    Sph-Radius               default 1
//   Integer   Apply scale+add          default 1
//   Double    RepeatAngle (max 720)    default 120
//   Double    Thickness                default 0.01
//   Double    z-Swirl                  default 0.5
//   Double    z-Angle (max 360)        default 6
//   Double    z-RepeatAngle (max 720)  default 60
//   Integer   Or/And/Nor               default 0
// Constants: double const0 = 114.591559, double const1 = 0.008726646, double const2 = 180
//
// Funny tool that generates sliced spheres.
// EX version (with z-Swirl for "linear" spirals, and controls for "spherical checkerboards").
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group sliceExIFS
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
// z-Swirl
uniform float z_Swirl; slider[-2,0.5,2]
// z-Angle (max 360)
uniform float z_Angle_max_360; slider[-12,6,12]
// z-RepeatAngle (max 720)
uniform float z_RepeatAngle_max_720; slider[-120,60,120]
// Or/And/Nor
uniform int Or_And_Nor; slider[0,0,10]
#group default

void mb3d_sliceexifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = Or_And_Nor == 1;
	bool t6 = Or_And_Nor == 2;
	float t7 = t4 * z_Swirl;
	float t8 = sin(t7);
	float t9 = cos(t7);
	float t10 = 114.591559 * atan(t2 * t8 - t3 * t9, t2 * t9 + t3 * t8) / RepeatAngle_max_720;
	float t11 = 0.008726646 * ((abs((t10 - roundEven(t10)) * RepeatAngle_max_720) / Angle_max_360 - 1.0) * Angle_max_360);
	float t12 = t6 ? t11 : -t11;
	float t13 = t2 * t2 + t3 * t3;
	float t14 = 114.591559 * atan(sqrt(t13), t4) / z_RepeatAngle_max_720;
	float t15 = 0.008726646 * ((abs((t14 - roundEven(t14)) * z_RepeatAngle_max_720) / z_Angle_max_360 - 1.0) * z_Angle_max_360);
	float t16 = t6 ? t15 : -t15;
	bool t17 = t12 <= t16;
	float t18 = !t5 && !t6 ? (t17 ? t16 : t12) : (t5 || t6) && !t17 ? t16 : t12;
	float t19 = abs(sqrt(t13 + t4 * t4) - Sph_Radius + Thickness) - Thickness;
	float t20 = t18 <= t19 ? t19 : t18;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t20 / Scale : t20;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
