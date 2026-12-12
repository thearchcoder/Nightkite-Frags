#donotrun
// _Scalingplus
// M3Formulas/_Scalingplus.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=1
// Parameters
//   Double  x scale  default 1
//   Double  y scale  default 1
//   Double  z scale  default 1
//   Double  w scale  default 1
//
// Description:
//
// Just like normal scaling, but with selectable values for each dimension.
// Useful for "coordinate fixing" especially in different coordinate systems.

#group _Scalingplus
// x scale
uniform float x_scale; slider[-2,1,2]
// y scale
uniform float y_scale; slider[-2,1,2]
// z scale
uniform float z_scale; slider[-2,1,2]
// w scale
uniform float w_scale; slider[-2,1,2]
#group default

void mb3d_scalingplus_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = x * x_scale;
	y = y * y_scale;
	z = z * z_scale;
	w = w * w_scale;
}
