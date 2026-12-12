#donotrun
// _HexaTransform
// M3Formulas/_HexaTransform.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Offset  default 0
// Constants: double const0 = 0.8660254037844386, double const1 = -0.5
//
// Description:
//
// Based on Aexions ideas, this performs a hexagonal transform to be used as first formula as pre-transform, and choosing 'repeat from here' on the next formula(s).
//
// It is a 3d transform, but the result is 4d, so a combination with 4d formulas would make a better sense (like the 4D ABox).
//
// Cx' = abs( Cx ) - Offset
// Cy' = abs( Cy*k1 + Cx*k2 ) - Offset
// Cz' = abs( Cz) - Offset
// Cw' = abs( Cy*k3 + Cx*k2 ) - Offset
// x' = abs( x ) - Offset
// y' = abs( y*k1 + x*k2 ) - Offset
// z' = abs( z ) - Offset
// w' = abs( y*k3 + x*k2 ) - Offset
//
// Where k1 = sqrt(3)/2 , k2 = 1/2, k3 = -k1

#group _HexaTransform
// Offset
uniform float Offset; slider[-2,0,2]
#group default

void mb3d_hexatransform_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = -0.5 * it.J1;
	float t2 = 0.8660254037844386 * it.J2;
	float t3 = 0.8660254037844386 * y;
	float t4 = -0.5 * x;
	it.J4 = abs(t1 - t2) - Offset;
	x = abs(x) - Offset;
	y = abs(t3 + t4) - Offset;
	z = abs(z) - Offset;
	w = abs(t4 - t3) - Offset;
	it.J1 = abs(it.J1) - Offset;
	it.J2 = abs(t2 + t1) - Offset;
	it.J3 = abs(it.J3) - Offset;
}
