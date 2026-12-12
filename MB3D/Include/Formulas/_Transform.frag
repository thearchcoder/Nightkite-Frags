#donotrun
// _Transform
// M3Formulas/_Transform.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double         Scale      default 1
//   Double         X add      default 0
//   Double         Y add      default 0
//   Double         Z add      default 0
//   3doubleangles  Rotate     default 0
//   Integer        Copy to C  default 1
//
// A general transform to shift, scale and rotate Z and C (by option).
// In DEcombinate mode, use it in the second formula tab (first formula of the hybrid of F2 to F6) as a pretransform and repeat on the next formula tab to adjust the whole object relative to the first object.
//
// This transform works with all 3d + 4d bulb and box formulas also in julia mode, just leave the Copy to C option checked.

#group _Transform
// Scale
uniform float Scale; slider[-2,1,2]
// X add
uniform float X_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// Z add
uniform float Z_add; slider[-2,0,2]
// Rotate X
uniform float Rotate_X; slider[-180,0,180]
// Rotate Y
uniform float Rotate_Y; slider[-180,0,180]
// Rotate Z
uniform float Rotate_Z; slider[-180,0,180]
// Copy to C
uniform int Copy_to_C; slider[0,1,10]
#group default

mat3 mb3d_transform_m0;

void mb3d_transform_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + X_add;
	float t2 = y + Y_add;
	float t3 = z + Z_add;
	float t4 = (t1 * mb3d_transform_m0[0][0] + t2 * mb3d_transform_m0[0][1] + t3 * mb3d_transform_m0[0][2]) * Scale;
	float t5 = (t1 * mb3d_transform_m0[1][0] + t2 * mb3d_transform_m0[1][1] + t3 * mb3d_transform_m0[1][2]) * Scale;
	float t6 = (t1 * mb3d_transform_m0[2][0] + t2 * mb3d_transform_m0[2][1] + t3 * mb3d_transform_m0[2][2]) * Scale;
	bool t7 = it.DoJulia != 0 || Copy_to_C == 0;
	x = t4;
	y = t5;
	z = t6;
	w = w * Scale;
	it.J1 = t7 ? it.J1 : t4;
	it.J2 = t7 ? it.J2 : t5;
	it.J3 = t7 ? it.J3 : t6;
	it.Deriv1 = it.Deriv1 * Scale;
}

void mb3d_transform_prepare() {
	mb3d_transform_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
}
