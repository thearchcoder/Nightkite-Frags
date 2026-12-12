#donotrun
// _RotateBack
// M3Formulas/_RotateBack.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Undo rotation  default 0
//
// You generally don't need to use this. This transform is "specialistic"...
// Un-does a given rotation, putting exactly the things as they were
// before it. It's not that obvious, because a rotation by (-Rotx,-Roty,-Rotz)
// in general does NOT!!! work as a RotBack, and I don't know what angles are needed.
// You have to type the angles without changing the sign (as they are).

#group _RotateBack
// Undo rotation X
uniform float Undo_rotation_X; slider[-180,0,180]
// Undo rotation Y
uniform float Undo_rotation_Y; slider[-180,0,180]
// Undo rotation Z
uniform float Undo_rotation_Z; slider[-180,0,180]
#group default

mat3 mb3d_rotateback_m0;

void mb3d_rotateback_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	x = x0 * mb3d_rotateback_m0[0][0] + y0 * mb3d_rotateback_m0[1][0] + z * mb3d_rotateback_m0[2][0];
	y = x0 * mb3d_rotateback_m0[0][1] + y0 * mb3d_rotateback_m0[1][1] + z * mb3d_rotateback_m0[2][1];
	z = x0 * mb3d_rotateback_m0[0][2] + y0 * mb3d_rotateback_m0[1][2] + z * mb3d_rotateback_m0[2][2];
}

void mb3d_rotateback_prepare() {
	mb3d_rotateback_m0 = m3_rot3(Undo_rotation_X, Undo_rotation_Y, Undo_rotation_Z);
}
