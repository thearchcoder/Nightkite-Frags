#donotrun
// foldingoctIFS
// M3Formulas/foldingoctIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X                 default 0
//   Double         Add Y                 default -1
//   Double         Add Z                 default 0
//   3singleangles  Rotation              default 5
//   Integer        AbsX/Do1stSwap 0...3  default 3
//   Integer        AbsY/Do2ndSwap 0...3  default 3
//   Integer        AbsZ/Do3rdSwap 0...3  default 3
//
// Based on _foldingoct. Adapted for dIFS mode.
// 2015 UPDATE:
// Added more control; to work as before, set 3 to enable and 2 to disable.
// Settings 0,1 are more advanced, to disable internal diagonal folds,
// helps to get interesting effects!
//
// Luca GN 2015

#group foldingoctIFS
// Add X
uniform float Add_X; slider[-2,0,2]
// Add Y
uniform float Add_Y; slider[-2,-1,2]
// Add Z
uniform float Add_Z; slider[-2,0,2]
// Rotation X
uniform float Rotation_X; slider[-180,5,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,5,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,5,180]
// AbsX/Do1stSwap 0...3
uniform int AbsX_Do1stSwap_0_3; slider[0,3,10]
// AbsY/Do2ndSwap 0...3
uniform int AbsY_Do2ndSwap_0_3; slider[0,3,10]
// AbsZ/Do3rdSwap 0...3
uniform int AbsZ_Do3rdSwap_0_3; slider[0,3,10]
#group default

mat3 mb3d_foldingoctifs_m0;

void mb3d_foldingoctifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_foldingoctifs_m0[2][0] + t2 * mb3d_foldingoctifs_m0[2][1] + t3 * mb3d_foldingoctifs_m0[2][2];
	float t5 = (AbsZ_Do3rdSwap_0_3 & 1) == 0 ? t4 : abs(t4);
	float t6 = t1 * mb3d_foldingoctifs_m0[1][0] + t2 * mb3d_foldingoctifs_m0[1][1] + t3 * mb3d_foldingoctifs_m0[1][2];
	float t7 = (AbsY_Do2ndSwap_0_3 & 1) == 0 ? t6 : abs(t6);
	float t8 = t1 * mb3d_foldingoctifs_m0[0][0] + t2 * mb3d_foldingoctifs_m0[0][1] + t3 * mb3d_foldingoctifs_m0[0][2];
	float t9 = (AbsX_Do1stSwap_0_3 & 1) == 0 ? t8 : abs(t8);
	bool t10 = (AbsX_Do1stSwap_0_3 & 2) == 0 || t7 < t9;
	float t11 = t10 ? t9 : t7;
	bool t12 = (AbsY_Do2ndSwap_0_3 & 2) == 0 || t5 < t11;
	float t13 = t12 ? t5 : t11;
	float t14 = t10 ? t7 : t9;
	bool t15 = (AbsZ_Do3rdSwap_0_3 & 2) == 0 || t13 < t14;
	x = t15 ? t14 : t13;
	y = t12 ? t11 : t5;
	z = t15 ? t13 : t14;
}

void mb3d_foldingoctifs_prepare() {
	mb3d_foldingoctifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
