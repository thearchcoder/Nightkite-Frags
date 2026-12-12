#donotrun
// _Rpow3_4d
// M3Formulas/_Rpow3_4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: DEOPTION=4, VERSION=5, DESCALE=1, SIPOWER=3, RSTOP=16
//
// Description:
//
// Does a power of 3 on the current length of the 4d vector.
//
// x = x * sqrRout
// y = y * sqrRout
// z = z * sqrRout
// w = w * sqrRout
//
// with: sqrRout = x*x + y*y + z*z + w*w  (in 4d mode)

#group _Rpow3_4d
#group default

void mb3d_rpow3_4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = x * it.Rout;
	y = y * it.Rout;
	z = z * it.Rout;
	w = w * it.Rout;
}
