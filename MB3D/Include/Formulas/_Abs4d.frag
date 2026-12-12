#donotrun
// _Abs4d
// M3Formulas/_Abs4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Takes the absolute values of all 4 vector components:
//
// x' = abs(x)
// y' = abs(y)
// z' = abs(z)
// w' = abs(w)

#group _Abs4d
#group default

void mb3d_abs4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = abs(x);
	y = abs(y);
	z = abs(z);
	w = abs(w);
}
