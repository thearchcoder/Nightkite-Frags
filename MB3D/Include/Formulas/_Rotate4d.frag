#donotrun
// _Rotate4d
// M3Formulas/_Rotate4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=-1
// Parameters
//   6singleangles  Rotation  default 0

#group _Rotate4d
// Rotation YZ
uniform float Rotation_YZ; slider[-180,0,180]
// Rotation XZ
uniform float Rotation_XZ; slider[-180,0,180]
// Rotation XY
uniform float Rotation_XY; slider[-180,0,180]
// Rotation XW
uniform float Rotation_XW; slider[-180,0,180]
// Rotation YW
uniform float Rotation_YW; slider[-180,0,180]
// Rotation ZW
uniform float Rotation_ZW; slider[-180,0,180]
#group default

mat4 mb3d_rotate4d_m0;

void mb3d_rotate4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	x = x0 * mb3d_rotate4d_m0[0][0] + y0 * mb3d_rotate4d_m0[0][1] + z0 * mb3d_rotate4d_m0[0][2] + w * mb3d_rotate4d_m0[0][3];
	y = x0 * mb3d_rotate4d_m0[1][0] + y0 * mb3d_rotate4d_m0[1][1] + z0 * mb3d_rotate4d_m0[1][2] + w * mb3d_rotate4d_m0[1][3];
	z = x0 * mb3d_rotate4d_m0[2][0] + y0 * mb3d_rotate4d_m0[2][1] + z0 * mb3d_rotate4d_m0[2][2] + w * mb3d_rotate4d_m0[2][3];
	w = x0 * mb3d_rotate4d_m0[3][0] + y0 * mb3d_rotate4d_m0[3][1] + z0 * mb3d_rotate4d_m0[3][2] + w * mb3d_rotate4d_m0[3][3];
}

void mb3d_rotate4d_prepare() {
	mb3d_rotate4d_m0 = m3_rot4(Rotation_YZ, Rotation_XZ, Rotation_XY, Rotation_XW, Rotation_YW, Rotation_ZW);
}
