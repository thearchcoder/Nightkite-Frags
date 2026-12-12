#donotrun
// _reciprocalX
// M3Formulas/_reciprocalX.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Computes the reciprocal of x:
//
// x = 1/x
//
//
// Disturbs the DE, so handle with care.

#group _reciprocalX
#group default

void mb3d_reciprocalx_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = 1.0 / x;
}
