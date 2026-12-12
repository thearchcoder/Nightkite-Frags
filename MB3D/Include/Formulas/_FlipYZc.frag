#donotrun
// _FlipYZc
// M3Formulas/_FlipYZc.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Integer  Flip also C  default 0
//
// Description:
//
// Exchanging the y and z values, if option is not zero then Cy and Cz too:
//
// y' = z
// z' = y
//
// if Flip_also_C <> 0 {Cy' = Cz; Cz' = Cy}
//
// Note:
// Changing C does not work in Julia mode.

#group _FlipYZc
// Flip also C
uniform int Flip_also_C; slider[0,0,10]
#group default

void mb3d_flipyzc_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float y0 = y;
	float J2_0 = it.J2;
	bool t1 = Flip_also_C == 0;
	y = z;
	z = y0;
	it.J2 = t1 ? J2_0 : it.J3;
	it.J3 = t1 ? it.J3 : J2_0;
}
