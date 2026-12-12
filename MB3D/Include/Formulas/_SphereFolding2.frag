#donotrun
// _SphereFolding2
// M3Formulas/_SphereFolding2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Folding  R fold  default 1

#group _SphereFolding2
// R fold
uniform float R_fold; slider[-2,1,2]
#group default

void mb3d_spherefolding2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = R_fold <= it.Rout;
	float t2 = sqrt(it.Rout);
	float t3 = ((2.0 * R_fold) - t2) / t2;
	x = t1 ? x : x * t3;
	y = t1 ? y : y * t3;
	z = t1 ? z : t3 * z;
}
