#donotrun
// Hopf4D
// M3Formulas/Hopf4D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  w add  default 0
//   Double  z mul  default -1
//
// Description:
//
// Hopf fibration squaring formula, from Bugman.
//
// http://www.fractalforums.com/theory/3d-mandelbrot-formula-based-on-the-hopf-map/

#group Hopf4D
// w add
uniform float w_add; slider[-2,0,2]
// z mul
uniform float z_mul; slider[-2,-1,2]
#group default

void mb3d_hopf4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float z0 = z;
	float xx = x * x;
	float yy = y * y;
	float zz = z0 * z0;
	float ww = w * w;
	float t1 = zz + ww;
	float rxy2 = xx + yy;
	float t2 = 1.0 - t1 / rxy2;
	float t3 = x * y * t2;
	float t4 = sqrt(rxy2 / t1);
	float t5 = t4 + t4;
	x = (xx - yy) * t2 + it.J1;
	y = t3 + t3 + it.J2;
	z = (zz - ww) * t5 * z_mul + it.J3;
	w = z0 * w * t5 + it.J4 + w_add;
}
