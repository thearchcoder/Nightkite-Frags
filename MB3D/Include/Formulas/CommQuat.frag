#donotrun
// CommQuat
// M3Formulas/CommQuat.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  X mul  default 1
//   Double  Y mul  default 1
//   Double  Z mul  default 1
//   Double  W mul  default 1
//   Double  W add  default 0
//
// Description:
//
// A formula from Fracmonk on fractalforums.com,
// some additional user parameters added:
//
// x' = X_mul * (x*x - y*y - 2*z*w) + Cx
// y' = Y_mul * (2*x*y + z*z - w*w) + Cy
// z' = Z_mul * (2*x*z - 2*y*w) + Cz
// w' = W_mul * (2*x*w + 2*y*z) + W_add + Cw

#group CommQuat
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
#group default

void mb3d_commquat_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = w * z;
	float t2 = x * y;
	float t3 = x * z - y * w;
	float t4 = w * x + z * y;
	x = (x * x - y * y - (t1 + t1)) * X_mul + it.J1;
	y = (t2 + t2 + z * z - w * w) * Y_mul + it.J2;
	z = (t3 + t3) * Z_mul + it.J3;
	w = (t4 + t4) * W_mul + W_add + it.J4;
}
