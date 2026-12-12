#donotrun
// CubicQuat
// M3Formulas/CubicQuat.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  X mul    default 1
//   Double  Y mul    default 1
//   Double  Z mul    default 1
//   Double  W mul    default 1
//   Double  W add    default 0
//   Double  X twist  default 0
//   Double  Y twist  default 0
//
// Description:
//
// An attempt to replicate a formula from Gilles Nadau (2003) - from UF database
// It is an "approximation" of the original one.
// That formula have an additional "twisting" parameter, like this.
// Modified, some additional user parameters added:
//
// x' = X_mul * x*x - (Y_mul * y*y + Z_mul *z*z + W_mul * w*w) + Cx + Cy * X_twist
// y' = 2*Y_mul * x*y + Cy + Cx * Y_twist
// z' = 2*Z_mul * x*z + Cz
// w' = 2*W_mul * x*w + W_add + Cw

#group CubicQuat
// X mul
uniform float X_mul; slider[-2,1,2]
// Y mul
uniform float Y_mul; slider[-2,1,2]
// Z mul
uniform float Z_mul; slider[-2,1,2]
// W mul
uniform float W_mul; slider[-2,1,2]
// W add
uniform float W_add; slider[-2,0,2]
// X twist
uniform float X_twist; slider[-2,0,2]
// Y twist
uniform float Y_twist; slider[-2,0,2]
#group default

void mb3d_cubicquat_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * y * Y_mul;
	float t2 = x * z * Z_mul;
	float t3 = x * w * W_mul;
	x = x * x * X_mul - (y * y * Y_mul + (z * z * Z_mul + w * w * W_mul)) + it.J1 + it.J2 * X_twist;
	y = t1 + t1 + it.J2 + it.J1 * Y_twist;
	z = t2 + t2 + it.J3;
	w = t3 + t3 + W_add + it.J4;
}
