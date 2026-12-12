#donotrun
// _MaxClipping
// M3Formulas/_MaxClipping.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  X Clip  default 1024
//   Double  Y Clip  default 1024
//   Double  Z Clip  default 1024

#group _MaxClipping
// X Clip
uniform float X_Clip; slider[-2048,1024,2048]
// Y Clip
uniform float Y_Clip; slider[-2048,1024,2048]
// Z Clip
uniform float Z_Clip; slider[-2048,1024,2048]
#group default

void mb3d_maxclipping_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = X_Clip < x ? X_Clip : x;
	y = Y_Clip < y ? Y_Clip : y;
	z = Z_Clip < z ? Z_Clip : z;
}
