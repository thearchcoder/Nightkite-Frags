#donotrun
// _updateC_4d
// M3Formulas/_updateC_4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Moves x, y, z, w values to Cx, Cy, Cz, Cw.
//
// This allows you to calculate any 4d Mandelbrot-like set in warped coordinates.
// IFS are not affected by C.
// Remember that all transforms MUST be used as pretransforms, put this AFTER all of them,
// then put the set (or the sets). Check repeat from here in the first M-set.

#group _updateC_4d
#group default

void mb3d_updatec_4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	it.J4 = w;
	it.J1 = x;
	it.J2 = y;
	it.J3 = z;
}
