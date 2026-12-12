#donotrun
// MandyCousin
// M3Formulas/MandyCousin.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  X mul    default 1
//   Double  Y mul    default 2
//   Double  Z mul 1  default 2
//   Double  Z mul 2  default 2
//   Double  W mul    default 2
//   Double  W add    default 0
//
// Description:
//
// A formula from David Makin. Found on http://bugman123.com/Hypercomplex/index.html
// some additional user parameters added:
//
// x' = X_mul * (x*x - y*y - z*z + w*w) + Cx
// y' = Y_mul * (x*y + z*w) + Cy
// z' = Z_mul1 * x*z + Z_mul2 * y*w + Cz
// w' = W_mul * (x*w + y*z) + W_add + Cw
//
// Zmul2 can be +2 for the standard variation 1 or -2 for the standard variation 2.

#group MandyCousin
// X mul
uniform float X_mul; slider[-2,1,2]
// Y mul
uniform float Y_mul; slider[-4,2,4]
// Z mul 1
uniform float Z_mul_1; slider[-4,2,4]
// Z mul 2
uniform float Z_mul_2; slider[-4,2,4]
// W mul
uniform float W_mul; slider[-4,2,4]
// W add
uniform float W_add; slider[-2,0,2]
#group default

void mb3d_mandycousin_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	x = (x0 * x0 - y0 * y0 - z0 * z0 + w * w) * X_mul + it.J1;
	y = (x0 * y0 + z0 * w) * Y_mul + it.J2;
	z = x0 * z0 * Z_mul_1 + y0 * w * Z_mul_2 + it.J3;
	w = (x0 * w + y0 * z0) * W_mul + it.J4 + W_add;
}
