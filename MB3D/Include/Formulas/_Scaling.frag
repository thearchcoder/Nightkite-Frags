#donotrun
// _Scaling
// M3Formulas/_Scaling.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2
// Parameters
//   Double  Scale  default 1

#group _Scaling
// Scale
uniform float Scale; slider[-2,1,2]
#group default

void mb3d_scaling_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = x * Scale;
	y = y * Scale;
	z = z * Scale;
	w = w * Scale;
}
