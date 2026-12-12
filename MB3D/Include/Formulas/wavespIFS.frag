#donotrun
// wavespIFS
// M3Formulas/wavespIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    N of spirals      default 1
//   2doubles  Scale             default 2
//   2doubles  Z add             default 0
//   Double    Y add             default 0
//   Double    X add             default 0
//   Double    Amplitude         default 0.1
//   Integer   Apply scale+add   default 1
//   Double    R exponent        default 0.8
//   Integer   Pow(R) or Log(R)  default 0
// Constants: double const0 = 1
//
// Generalized "spiral heightfield".
// You can choose any R exponent to get different spirals;
//
// Exponent < 0 -> Whorls (spirals infinitely tight in the center)
// 0 ... 0.5 -> spirals that fade out in the distance
// 0.5 -> a "normal" spiral - every spire is at a fixed distance
// 0.5 + -> Spirals that get tighter when distance grows
//
// Enable the last switch to see a logarithmic spiral (visually it is very appealing)
//
// Equation;
//   (rho,theta) = tocylindrical(x,y)
//   // actually I don't take square root of rho for speed reasons
//   DE = z - abs(sin(pow(rho,exponent) + N * theta))
//
// Luca GN 2012
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group wavespIFS
// N of spirals
uniform float N_of_spirals; slider[-2,1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Amplitude
uniform float Amplitude; slider[-2,0.1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// R exponent
uniform float R_exponent; slider[-2,0.8,2]
// Pow(R) or Log(R)
uniform int Pow_R_or_Log_R; slider[0,0,10]
#group default

void mb3d_wavespifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = R_exponent * log2(abs(t2 * t2 + t3 * t3));
	float t6 = -(abs(sin((Pow_R_or_Log_R == 0 ? ((exp2(m3_mod_trunc(t5, 1.0)) - 1.0) + 1.0) * exp2(trunc(t5)) : t5) + atan(t3, t2) * N_of_spirals)) * Amplitude + t4);
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t6 / Scale : t6;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
