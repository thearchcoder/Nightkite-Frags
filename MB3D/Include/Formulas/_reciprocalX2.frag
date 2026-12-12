#donotrun
// _reciprocalX2
// M3Formulas/_reciprocalX2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Limiter  default 0.5
//
// Description:
//
// Computes the reciprocal of x:
//
// x' = sign(x)/(abs(x)+Limiter)
//
//
// The limiter makes the formula more handsome, bigger values leads to less noise.
// Disturbs still the DE, so handle with care.
// signbit(x) true if the sign bit is set (also for -0.0)

#group _reciprocalX2
// Limiter
uniform float Limiter; slider[-2,0.5,2]
#group default

void mb3d_reciprocalx2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 / (abs(x) + Limiter);
	x = !m3_signbit(x) ? t1 : -t1;
}
