#donotrun
// _QuadrayTransform
// M3Formulas/_QuadrayTransform.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Based on Aexions ideas, this performs a quadray transform to be used as first formula as pre-transform, and choosing 'repeat from here' on the next formula(s).
//
// It is a 3d transform, but the result is 4d, so a combination with 4d formulas would make a better sense.
//
// Cx' =  Cx + Cy + Cz
// Cy' = -Cx - Cy + Cz
// Cz' = -Cx + Cy - Cz
// Cw' =  Cx - CY - Cz
// x' =  x + y + z
// y' = -x - y + z
// z' = -x + y - z
// w' =  x - Y - z

#group _QuadrayTransform
#group default

void mb3d_quadraytransform_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	float J1_0 = it.J1;
	float J2_0 = it.J2;
	it.J4 = J1_0 - J2_0 - it.J3;
	x = x0 + y0 + z0;
	y = z0 - x0 - y0;
	z = y0 - x0 - z0;
	w = x0 - y0 - z0;
	it.J1 = J1_0 + J2_0 + it.J3;
	it.J2 = it.J3 - J1_0 - J2_0;
	it.J3 = J2_0 - J1_0 - it.J3;
}
