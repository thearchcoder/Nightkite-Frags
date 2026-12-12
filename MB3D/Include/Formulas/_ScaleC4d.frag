#donotrun
// _ScaleC4d
// M3Formulas/_ScaleC4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DESCALE=0.2, DEOPTION=5
// Parameters
//   Double  Scale    default 1
//   Double  Scale C  default 1
//
// Scale the 4d vector length and the 4d C vector:
//
// x = x * Scale
// y = y * Scale
// z = z * Scale
// w = w * Scale
// Cx = Cx * Scale_C
// Cy = Cy * Scale_C
// Cz = Cz * Scale_C
// Cw = Cw * Scale_C
//
// Useful for scaling the whole coordinate system in DEcomb mode, for example.

#group _ScaleC4d
// Scale
uniform float Scale; slider[-2,1,2]
// Scale C
uniform float Scale_C; slider[-2,1,2]
#group default

void mb3d_scalec4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	it.J4 = it.J4 * Scale_C;
	x = x * Scale;
	y = y * Scale;
	z = z * Scale;
	w = w * Scale;
	it.J1 = it.J1 * Scale_C;
	it.J2 = it.J2 * Scale_C;
	it.J3 = it.J3 * Scale_C;
}
