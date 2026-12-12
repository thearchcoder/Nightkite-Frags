#donotrun
// _QuadrayTransform2
// M3Formulas/_QuadrayTransform2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Offset  default -1.35
//   Double  Scale   default 1
//
// Description:
//
// Based on Aexions ideas, this performs a modified quadray transform to be used as first formula as pre-transform, and choosing 'repeat from here' on the next formula(s).
// It is a 3d transform, but the result is 4d, so a combination with 4d formulas would make a better sense.
// Try also the opposite offset and scale for a different look. (Works for some fractals, not all!)
//
// Cx' = s*abs( Cx + Cy + Cz) + Offset
// Cy' = s*abs(-Cx - Cy + Cz) + Offset
// Cz' = s*abs(-Cx + Cy - Cz) + Offset
// Cw' = s*abs( Cx - CY - Cz) + Offset
// x' = s*abs( x + y + z) + Offset
// y' = s*abs(-x - y + z) + Offset
// z' = s*abs(-x + y - z) + Offset
// w' = s*abs( x - Y - z) + Offset

#group _QuadrayTransform2
// Offset
uniform float Offset; slider[-2.7,-1.35,2.7]
// Scale
uniform float Scale; slider[-2,1,2]
#group default

void mb3d_quadraytransform2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	float J1_0 = it.J1;
	float J2_0 = it.J2;
	it.J4 = Offset + abs(J1_0 - J2_0 - it.J3) * Scale;
	x = abs(x0 + y0 + z0) * Scale + Offset;
	y = abs(z0 - x0 - y0) * Scale + Offset;
	z = abs(y0 - x0 - z0) * Scale + Offset;
	w = abs(x0 - y0 - z0) * Scale + Offset;
	it.J1 = abs(J1_0 + J2_0 + it.J3) * Scale + Offset;
	it.J2 = abs(it.J3 - J1_0 - J2_0) * Scale + Offset;
	it.J3 = abs(J2_0 - J1_0 - it.J3) * Scale + Offset;
}
