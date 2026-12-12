#donotrun
// _kamtorcut
// M3Formulas/_kamtorcut.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Soft1  default 0.3
//   Double  Soft2  default 0
//   Double  A1     default 1
//   Double  B1     default 0
//   Double  C1     default 0
//   Double  D1     default 0
//   Double  E1     default 0
//   Double  F1     default 0
//   Double  A2     default 0
//   Double  B2     default -1
//   Double  C2     default 1
//   Double  D2     default 0
//   Double  E2     default 0
//   Double  F2     default 0
// Constants: double const0 = 100, double const1 = 0.85
//
// Description:
//
// *** CUTOFF MUST BE GREATER THAN 0 AND LESS THAN 1 (OR EQ.) ***
// *** BAILOUT SHOULD BE LESS THAN 100; USE GREATER VALUES AT YOUR RISK ***
// KAM torus system customizable "dynamic" variation in 3D - variation with cutoff
// Formula by Luca GN 2011
//
// Same as standard version, but less noisy (and faster) because when |z'| > cutoff we discard
//
// z' = Soft1*z + Soft2*(sqrt (x^2 + y^2))
// if |z'| < .85
// t1=z' ; t2=sqrt(1 - t1*t1)
// else
// set x=100, y=100 to force bailout
// goto END
// endif
// x' = t2 ( A1 x + B1 y + C1 x*x + D1 y*y + E1 x*y + F1 sqrt |x^2 + y^2| ) +
//      t1 ( A2 x + B2 y + C2 x*x + D2 y*y + E2 x*y + F2 sqrt |x^2 + y^2| )
// y' = t1 ( A1 x + B1 y + C1 x*x + D1 y*y + E1 x*y + F1 sqrt |x^2 + y^2| ) +
//      t2 ( A2 x + B2 y + C2 x*x + D2 y*y + E2 x*y + F2 sqrt |x^2 + y^2| )
// END: return

#group _kamtorcut
// Soft1
uniform float Soft1; slider[-2,0.3,2]
// Soft2
uniform float Soft2; slider[-2,0,2]
// A1
uniform float A1; slider[-2,1,2]
// B1
uniform float B1; slider[-2,0,2]
// C1
uniform float C1; slider[-2,0,2]
// D1
uniform float D1; slider[-2,0,2]
// E1
uniform float E1; slider[-2,0,2]
// F1
uniform float F1; slider[-2,0,2]
// A2
uniform float A2; slider[-2,0,2]
// B2
uniform float B2; slider[-2,-1,2]
// C2
uniform float C2_; slider[-2,1,2]
// D2
uniform float D2; slider[-2,0,2]
// E2
uniform float E2; slider[-2,0,2]
// F2
uniform float F2; slider[-2,0,2]
#group default

void mb3d_kamtorcut_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float rxy = sqrt(xx + yy);
	float t1 = rxy * Soft2 + z * Soft1;
	bool t2 = abs(t1) < 0.85;
	float t3 = x * y;
	float t4 = x * A1 + y * B1 + xx * C1 + yy * D1 + t3 * E1 + rxy * F1;
	float t5 = x * A2 + y * B2 + xx * C2_ + yy * D2 + t3 * E2 + rxy * F2;
	float t6 = sqrt(1.0 - t1 * t1);
	x = t2 ? t4 * t1 + t5 * t6 : 100.0;
	y = t2 ? t4 * t6 + t5 * t1 : 100.0;
	z = t1;
}
