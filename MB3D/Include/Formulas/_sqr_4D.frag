#donotrun
// _sqr_4D
// M3Formulas/_sqr_4D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Scale  default 1
//   Double  fixX   default 0
//   Double  fixY   default 0
//   Double  fixZ   default 0
//   Double  fixW   default 0
//
// Description:
//
// x' = x*x
// y' = y*y
// z' = z*z
// w' = w*w
//
// (x',y',z',w') *= Scale
// (x',y',z',w') += fixVec
//
// Disable Analytical DE to see the effect correctly.

#group _sqr_4D
// Scale
uniform float Scale; slider[-2,1,2]
// fixX
uniform float fixX; slider[-2,0,2]
// fixY
uniform float fixY; slider[-2,0,2]
// fixZ
uniform float fixZ; slider[-2,0,2]
// fixW
uniform float fixW; slider[-2,0,2]
#group default

void mb3d_sqr_4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = x * x * Scale + fixX;
	y = y * y * Scale + fixY;
	z = z * z * Scale + fixZ;
	w = w * w * Scale + fixW;
}
