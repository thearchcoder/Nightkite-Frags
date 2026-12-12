#donotrun
// _LogY
// M3Formulas/_LogY.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  fixY   default 0
//   Double  fixLg  default 0.01
//   Double  Mul    default 1
//   Double  Base   default 0.367879441
//
// Description:
//
// Logarithm for y + some bells & whistles
// k must be nonzero!
// Formula by Luca GN 2013
//
// x' = Mul*y+fixY
// s = sign(x')
// y = ln(x'+fixLg)/ln(Base)*s
// signbit(x) true if the sign bit is set (also for -0.0)

#group _LogY
// fixY
uniform float fixY; slider[-2,0,2]
// fixLg
uniform float fixLg; slider[-2,0.01,2]
// Mul
uniform float Mul; slider[-2,1,2]
// Base
uniform float Base; slider[-2,0.367879441,2]
#group default

void mb3d_logy_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = y * Mul + fixY;
	float t2 = Base * log2(abs(t1) + abs(fixLg));
	y = !m3_signbit(t1) ? t2 : -t2;
}
