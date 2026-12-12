#donotrun
// _conj4D
// M3Formulas/_conj4D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4
//
// Description:
//
// Complex conjugate function
// The simplest function ever... Works well in 4D also
// Warning: This function in most cases simply screws up the fractal. Transforms a Mandelbrot set in a tricorn.
// Formula by Luca GN 2011
//
// conj(S) = (x,-y,-z,-w)

#group _conj4D
#group default

void mb3d_conj4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	y = -y;
	z = -z;
	w = -w;
}
