#donotrun
// gearIFS
// M3Formulas/gearIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Angle (max 360)        default 30
//   2doubles  Scale                  default 2
//   2doubles  Z add                  default 0
//   Double    Y add                  default 0
//   Double    X add                  default 2
//   Double    Cyl-Radius             default 1
//   Integer   Apply scale+add        default 1
//   Double    RepeatAngle (max 720)  default 120
//   Double    Thick1                 default 0.2
//   Double    ThickZ                 default 0.2
//   Double    Cyl-R2                 default 0.8
//   Double    Thick2                 default 0.1
// Constants: double const0 = 114.591559, double const1 = 0.008726646, double const2 = 180
//
// Funny tool that generates "gear" shapes. For mechanical fractals!
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group gearIFS
// Angle (max 360)
uniform float Angle_max_360; slider[-60,30,60]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-4,2,4]
// Cyl-Radius
uniform float Cyl_Radius; slider[-2,1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// RepeatAngle (max 720)
uniform float RepeatAngle_max_720; slider[-240,120,240]
// Thick1
uniform float Thick1; slider[-2,0.2,2]
// ThickZ
uniform float ThickZ; slider[-2,0.2,2]
// Cyl-R2
uniform float Cyl_R2; slider[-2,0.8,2]
// Thick2
uniform float Thick2; slider[-2,0.1,2]
#group default

void mb3d_gearifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = 114.591559 * atan(t3, t2) / RepeatAngle_max_720;
	float t6 = -(0.008726646 * ((abs((t5 - roundEven(t5)) * RepeatAngle_max_720) / Angle_max_360 - 1.0) * Angle_max_360));
	float t7 = sqrt(t2 * t2 + t3 * t3);
	float t8 = abs(t7 - Cyl_Radius + Thick1) - Thick1;
	float t9 = t6 <= t8 ? t8 : t6;
	float t10 = abs(t7 - Cyl_R2 + Thick2) - Thick2;
	float t11 = t9 <= t10 ? t9 : t10;
	float t12 = abs(t4) - ThickZ;
	float t13 = t11 <= t12 ? t12 : t11;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t13 / Scale : t13;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
