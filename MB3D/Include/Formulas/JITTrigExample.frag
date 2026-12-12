#donotrun
// JITTrigExample
// M3Formulas/JITTrigExample.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: VERSION=2
// Parameters
//   Double  Scale  default 0.1
//
// Description:
// sinh_d(v) = Delphi Sinh = 0.0 if |v| <= 1e-12, else (exp(v) - exp(-v)) / 2.0

#group JITTrigExample
// Scale
uniform float Scale; slider[-2,0.1,2]
#group default

void mb3d_jittrigexample_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = m3_sinh_d(x * Scale);
}
