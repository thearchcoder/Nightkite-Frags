#donotrun
// _PartlyJulia
// M3Formulas/_PartlyJulia.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  X above  default 999
//   Double  X below  default -999
//   Double  X add    default 0
//   Double  Y above  default 999
//   Double  Y below  default -999
//   Double  Y add    default 0
//   Double  Z above  default 999
//   Double  Z below  default -999
//   Double  Z add    default 0
//
// A pretransform to disable partly the julia mode.
//
// if (Px > X_above) or (Px < X_below) then Cx := Px + X_add
// if (Py > Y_above) or (Py < Y_below) then Cy := Py + Y_add
// if (Pz > Z_above) or (Pz < Z_below) then Cz := Pz + Z_add
//
// P is the actual position and C the adding constant.
//
// For example if you want to change the julia mode into the non-julia mode at x=5
// towards lower values, set X_below to 5 and X_add to -5 if julia X is zero.
// If X_add is the difference between the Julia value and X_below (or X_above if you use this),
// then you get a smooth change towards the non-julia mode.
// Same for the Y and Z dimensions.

#group _PartlyJulia
// X above
uniform float X_above; slider[-1998,999,1998]
// X below
uniform float X_below; slider[-1998,-999,1998]
// X add
uniform float X_add; slider[-2,0,2]
// Y above
uniform float Y_above; slider[-1998,999,1998]
// Y below
uniform float Y_below; slider[-1998,-999,1998]
// Y add
uniform float Y_add; slider[-2,0,2]
// Z above
uniform float Z_above; slider[-1998,999,1998]
// Z below
uniform float Z_below; slider[-1998,-999,1998]
// Z add
uniform float Z_add; slider[-2,0,2]
#group default

void mb3d_partlyjulia_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	it.J1 = !(X_above < it.C1) && X_below < it.C1 ? it.J1 : it.C1 + X_add;
	it.J2 = !(Y_above < it.C2) && Y_below < it.C2 ? it.J2 : it.C2 + Y_add;
	it.J3 = !(Z_above < it.C3) && Z_below < it.C3 ? it.J3 : it.C3 + Z_add;
}
