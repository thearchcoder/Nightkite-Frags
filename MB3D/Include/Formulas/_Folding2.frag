#donotrun
// _Folding2
// M3Formulas/_Folding2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Folding  R fold  default 2
//
// Fold with z' = z+abs(z-2*fold)-abs(z-fold)-fold

#group _Folding2
// R fold
uniform float R_fold; slider[-4,2,4]
#group default

void mb3d_folding2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = abs(x - (2.0 * R_fold)) - abs(x - R_fold) + x - R_fold;
	y = abs(y - (2.0 * R_fold)) - abs(y - R_fold) + y - R_fold;
	z = abs(z - (2.0 * R_fold)) - abs(z - R_fold) + z - R_fold;
}
