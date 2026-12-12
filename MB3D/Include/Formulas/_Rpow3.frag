#donotrun
// _Rpow3
// M3Formulas/_Rpow3.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=3, RSTOP=16
//
// Description:
//
// Does a power of 3 on the current length of the 3d vector.
// Is faster than squaring.
//
// x = x * sqrRout
// y = y * sqrRout
// z = z * sqrRout

#group _Rpow3
#group default

void mb3d_rpow3_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = x * it.Rout;
	y = y * it.Rout;
	z = z * it.Rout;
}
