#donotrun
// _invtorical2
// M3Formulas/_invtorical2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  R      default 2
//   Double  Gamma  default 0
//
// Description:
//
// Inverse torical (generalized) coords.
// This coordinate system was defined by BradC in FractalForums:
// http://www.fractalforums.com/theory/toroidal-coordinates/msg9428/#msg9428
// Formula by Luca GN 2011
//
// Define R = (inner radius + outer radius) / 2.
//
// // calculate sincos of y+z and z for speed
// t = R + x cos(y+Gamma)
// z' = x sin(y+Gamma)
// y' = t sin z
// x' = t cos z

#group _invtorical2
// R
uniform float R_; slider[-4,2,4]
// Gamma
uniform float Gamma_; slider[-2,0,2]
#group default

void mb3d_invtorical2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float t1 = y + Gamma_;
	float t2 = x0 * cos(t1) + R_;
	x = t2 * cos(z);
	y = t2 * sin(z);
	z = x0 * sin(t1);
}
