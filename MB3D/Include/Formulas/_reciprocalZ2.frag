#donotrun
// _reciprocalZ2
// M3Formulas/_reciprocalZ2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Limiter  default 0.5
//
// Description:
//
// Computes the reciprocal of z:
//
// z' = sign(z)/(abs(z)+Limiter)
//
//
// The limiter makes the formula more handsome, bigger values leads to less noise.
// Disturbs still the DE, so handle with care.
// signbit(x) true if the sign bit is set (also for -0.0)

#group _reciprocalZ2
// Limiter
uniform float Limiter; slider[-2,0.5,2]
#group default

void mb3d_reciprocalz2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 / (abs(z) + Limiter);
	z = !m3_signbit(z) ? t1 : -t1;
}
