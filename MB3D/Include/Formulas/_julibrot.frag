#donotrun
// _julibrot
// M3Formulas/_julibrot.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  x1 seed  default -0.844
//   Double  y1 seed  default 0.206
//   Double  x2 seed  default 0.363
//   Double  y2 seed  default -0.106
//
// This PRE-transform is a standard Juli-brot mode in 4D
// with two 2D Julia seeds. They affect z,w,Cx,Cy, leaving unchanged everything else.
// Try to use this with any formula, but don't be surprised of the strange results!
// Julibrot mode was theorized by Mandelbrot, as a 3D extension of his fractal,
// because combines Julia seeds and Mandelbrot mode. To see this at his best,
// use it with Mandel 4D Bi-Complex formula, that treats 4D vector as a system
// of two distinct complex numbers.

#group _julibrot
// x1 seed
uniform float x1_seed; slider[-2,-0.844,2]
// y1 seed
uniform float y1_seed; slider[-2,0.206,2]
// x2 seed
uniform float x2_seed; slider[-2,0.363,2]
// y2 seed
uniform float y2_seed; slider[-2,-0.106,2]
#group default

void mb3d_julibrot_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	z = x1_seed;
	w = y1_seed;
	it.J1 = x2_seed;
	it.J2 = y2_seed;
}
