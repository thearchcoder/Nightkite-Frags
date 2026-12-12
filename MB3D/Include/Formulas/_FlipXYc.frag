#donotrun
// _FlipXYc
// M3Formulas/_FlipXYc.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Integer  Flip also C  default 0
//
// Description:
//
// Exchanging the x and y values, if option is not zero then Cx and Cy too:
//
// x' = y
// y' = x
//
// if Flip_also_C <> 0 {Cx' = Cy; Cy' = Cx}
//
// Note:
// Changing C does not work in Julia mode.

#group _FlipXYc
// Flip also C
uniform int Flip_also_C; slider[0,0,10]
#group default

void mb3d_flipxyc_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float J1_0 = it.J1;
	bool t1 = Flip_also_C == 0;
	x = y;
	y = x0;
	it.J1 = t1 ? J1_0 : it.J2;
	it.J2 = t1 ? it.J2 : J1_0;
}
