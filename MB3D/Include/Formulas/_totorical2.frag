#donotrun
// _totorical2
// M3Formulas/_totorical2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  R      default 2
//   Double  Gamma  default 0
// Constants: double const0 = 1.5707963267948966
//
// Description:
//
// Torical (generalized) coords.
// This coordinate system was defined by BradC in FractalForums:
// http://www.fractalforums.com/theory/toroidal-coordinates/msg9428/#msg9428
// Formula by Luca GN 2011
//
// Define R = (inner radius + outer radius) / 2.
//
// t = sqrt(x*x+y*y) - R
// x' = sqrt(t*t+z*z)
// y' = atan2(z,t) - Gamma - pi/2
// z' = atan2(y,x)
// // NOTE - The addition of -pi/2 rends the transform reversible:
// // in other words totorical then invtorical returns the pixels
// // unchanged... Or so it showed up in my tests.

#group _totorical2
// R
uniform float R_; slider[-4,2,4]
// Gamma
uniform float Gamma_; slider[-2,0,2]
#group default

const float mb3d_totorical2_HALF_PI = 1.5707963267948966;

void mb3d_totorical2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float t1 = sqrt(x0 * x0 + y0 * y0) - R_;
	x = sqrt(t1 * t1 + z * z);
	y = atan(t1, z) - Gamma_ - mb3d_totorical2_HALF_PI;
	z = atan(y0, x0);
}
