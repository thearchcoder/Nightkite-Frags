#donotrun
// _TranslateC4d
// M3Formulas/_TranslateC4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  x add   default 0
//   Double  y add   default 0
//   Double  z add   default 0
//   Double  w add   default 0
//   Double  Cx add  default 0
//   Double  Cy add  default 0
//   Double  Cz add  default 0
//   Double  Cw add  default 0
//
// Add a constant to the 4d vector and C components:
//
// x = x + x_add
// y = y + y_add
// z = z + z_add
// w = w + w_add
// Cx = Cx + Cx_add
// Cy = Cy + Cy_add
// Cz = Cz + Cz_add
// Cw = Cw + Cw_add
//
// Useful if you want to translate the whole coordinate system.

#group _TranslateC4d
// x add
uniform float x_add; slider[-2,0,2]
// y add
uniform float y_add; slider[-2,0,2]
// z add
uniform float z_add; slider[-2,0,2]
// w add
uniform float w_add; slider[-2,0,2]
// Cx add
uniform float Cx_add; slider[-2,0,2]
// Cy add
uniform float Cy_add; slider[-2,0,2]
// Cz add
uniform float Cz_add; slider[-2,0,2]
// Cw add
uniform float Cw_add; slider[-2,0,2]
#group default

void mb3d_translatec4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	it.J4 = it.J4 + Cw_add;
	x = x + x_add;
	y = y + y_add;
	z = z + z_add;
	w = w + w_add;
	it.J1 = it.J1 + Cx_add;
	it.J2 = it.J2 + Cy_add;
	it.J3 = it.J3 + Cz_add;
}
