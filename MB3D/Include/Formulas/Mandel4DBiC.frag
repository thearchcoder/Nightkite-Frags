#donotrun
// Mandel4DBiC
// M3Formulas/Mandel4DBiC.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  w add  default 0
//
// The good old 4D Mandelbrot in a basic bicomplex system.
// The first "3D fractals" ever were created in a similar way.
// Bicomplex numbers are just combiantions of complex numbers, so the easiest formula looks like this
//
// x' = x*x - y*y + Cx
// y' = 2*x*y + Cy
// z' = z*z - w*w + Cz
// w' = 2*z*w + Cw + wadd
//
// This involves in the most annoying squared quat-fractal of all times.
// But try to rotate and twist it in 4D, if you do so some interesting variations will appear!
// Also, this formula creates interesting variations together with Julibrot transform.
//
// ----------------
// IMPLEMENTATION; 100% by Luca G.N. 2011.

#group Mandel4DBiC
// w add
uniform float w_add; slider[-2,0,2]
#group default

void mb3d_mandel4dbic_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * y;
	float t2 = z * w;
	x = x * x - y * y + it.J1;
	y = t1 + t1 + it.J2;
	z = z * z - w * w + it.J3;
	w = t2 + t2 + it.J4 + w_add;
}
