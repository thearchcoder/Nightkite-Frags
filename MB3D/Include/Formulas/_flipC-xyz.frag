#donotrun
// _flipC-xyz
// M3Formulas/_flipC-xyz.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Just for fun! Swaps x, y, z values with Cx, Cy, Cz.
//
// See "_updateC.m3f" for instructions. But you can use this for wild experiments.

#group _flipC-xyz
#group default

void mb3d_flipc_xyz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	x = it.J1;
	y = it.J2;
	z = it.J3;
	it.J1 = x0;
	it.J2 = y0;
	it.J3 = z0;
}
