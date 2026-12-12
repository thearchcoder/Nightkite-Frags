#donotrun
// _invspherical
// M3Formulas/_invspherical.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Inverse spherical coords. Fast conversion without parameters.
// Formula by Luca GN 2011
//
// From Wikipedia;
// x' = x sin(y) cos(z)
// y' = x sin(y) sin(z)
// z' = x cos(y)

#group _invspherical
#group default

void mb3d_invspherical_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float t1 = sin(y0);
	x = cos(z) * t1 * x0;
	y = sin(z) * (t1 * x0);
	z = cos(y0) * x0;
}
