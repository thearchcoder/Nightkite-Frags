#donotrun
// _mulC3D
// M3Formulas/_mulC3D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=.1, SIPOWER=2
// Parameters
//   Double         CAdd-Scale      default 0.25
//   Double         xyzAdd-Scale    default 0
//   Double         Const real-x    default 1
//   Double         Const imag-y    default 0
//   Double         Const imag-z    default 0
//   3singleangles  Rot. for C,xyz  default 0
//   Double         Z multiplier    default 1
//
// Multiplies current vector by a vector V defined as follows
// U = (cA*c + xyzA*xyz) * RotMatrix
// V = (Const + U)
// Theory used; White-Nylander.
//
// This can give a wide variety of rotation-type effects.

#group _mulC3D
// CAdd-Scale
uniform float CAdd_Scale; slider[-2,0.25,2]
// xyzAdd-Scale
uniform float xyzAdd_Scale; slider[-2,0,2]
// Const real-x
uniform float Const_real_x; slider[-2,1,2]
// Const imag-y
uniform float Const_imag_y; slider[-2,0,2]
// Const imag-z
uniform float Const_imag_z; slider[-2,0,2]
// Rot. for C,xyz X
uniform float Rot_for_C_xyz_X; slider[-180,0,180]
// Rot. for C,xyz Y
uniform float Rot_for_C_xyz_Y; slider[-180,0,180]
// Rot. for C,xyz Z
uniform float Rot_for_C_xyz_Z; slider[-180,0,180]
// Z multiplier
uniform float Z_multiplier; slider[-2,1,2]
#group default

mat3 mb3d_mulc3d_m0;

void mb3d_mulc3d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float t1 = it.J1 * CAdd_Scale + x0 * xyzAdd_Scale;
	float t2 = it.J2 * CAdd_Scale + y * xyzAdd_Scale;
	float t3 = it.J3 * CAdd_Scale + z * xyzAdd_Scale;
	float t4 = t1 * mb3d_mulc3d_m0[2][0] + t2 * mb3d_mulc3d_m0[2][1] + t3 * mb3d_mulc3d_m0[2][2] + Const_imag_z;
	float rxy = sqrt(x0 * x0 + y * y);
	float t5 = t1 * mb3d_mulc3d_m0[0][0] + t2 * mb3d_mulc3d_m0[0][1] + t3 * mb3d_mulc3d_m0[0][2] + Const_real_x;
	float t6 = t1 * mb3d_mulc3d_m0[1][0] + t2 * mb3d_mulc3d_m0[1][1] + t3 * mb3d_mulc3d_m0[1][2] + Const_imag_y;
	float t7 = sqrt(t5 * t5 + t6 * t6);
	float t8 = 1.0 - z * t4 / rxy / t7;
	x = t8 * (x0 * t5 - y * t6);
	y = (t5 * y + x0 * t6) * t8;
	z = (rxy * t4 + t7 * z) * Z_multiplier;
}

void mb3d_mulc3d_prepare() {
	mb3d_mulc3d_m0 = m3_rot3(Rot_for_C_xyz_X, Rot_for_C_xyz_Y, Rot_for_C_xyz_Z);
}
