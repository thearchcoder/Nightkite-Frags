#donotrun
// _tospherical
// M3Formulas/_tospherical.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Spherical coords. Fast conversion without parameters.
// Formula by Luca GN 2011
//
// From Wikipedia;
// x' = sqrt(x*x+y*y+z*z)
// y' = atan(sqrt(x*x+y*y)/z)
// z' = atan(y/x)

#group _tospherical
#group default

void mb3d_tospherical_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float rxy2 = x0 * x0 + y0 * y0;
	x = sqrt(z * z + rxy2);
	y = atan(sqrt(rxy2), z);
	z = atan(y0, x0);
}
