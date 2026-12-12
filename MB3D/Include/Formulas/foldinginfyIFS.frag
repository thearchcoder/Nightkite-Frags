#donotrun
// foldinginfyIFS
// M3Formulas/foldinginfyIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X     default 0
//   Double         Add Y     default 0
//   Double         Add Z     default 0
//   3singleangles  Rotation  default 0
//   Double         Fold X    default 2
//   Double         Fold Y    default 2
//   Double         Fold Z    default 0
//
// Continuous tiling of 3D space. Similar to plain "tiling" but without cuts.
// Very interesting effects when combined with rotations.
// When a fold is 0 it is never executed.
// Do not enable both folds in iterate transforms or the entire space will be densely filled (just two at once is fine)
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group foldinginfyIFS
// Add X
uniform float Add_X; slider[-2,0,2]
// Add Y
uniform float Add_Y; slider[-2,0,2]
// Add Z
uniform float Add_Z; slider[-2,0,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// Fold X
uniform float Fold_X; slider[-4,2,4]
// Fold Y
uniform float Fold_Y; slider[-4,2,4]
// Fold Z
uniform float Fold_Z; slider[-2,0,2]
#group default

mat3 mb3d_foldinginfyifs_m0;

void mb3d_foldinginfyifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_foldinginfyifs_m0[0][0] + t2 * mb3d_foldinginfyifs_m0[0][1] + t3 * mb3d_foldinginfyifs_m0[0][2];
	float t5 = Fold_X + Fold_X;
	float t6 = t5 + t5;
	float t7 = roundEven(t4 / t6) * t6;
	float t8 = t4 - t7;
	float t9 = t1 * mb3d_foldinginfyifs_m0[1][0] + t2 * mb3d_foldinginfyifs_m0[1][1] + t3 * mb3d_foldinginfyifs_m0[1][2];
	float t10 = Fold_Y + Fold_Y;
	float t11 = t10 + t10;
	float t12 = roundEven(t9 / t11) * t11;
	float t13 = t9 - t12;
	float t14 = t1 * mb3d_foldinginfyifs_m0[2][0] + t2 * mb3d_foldinginfyifs_m0[2][1] + t3 * mb3d_foldinginfyifs_m0[2][2];
	float t15 = Fold_Z + Fold_Z;
	float t16 = t15 + t15;
	float t17 = roundEven(t14 / t16) * t16;
	float t18 = t14 - t17;
	x = Fold_X < 0.0 || Fold_X > 0.0 ? t7 - t4 + (abs(t8 + Fold_X) - abs(t8 - Fold_X)) : t4;
	y = Fold_Y < 0.0 || Fold_Y > 0.0 ? t12 - t9 + (abs(t13 + Fold_Y) - abs(t13 - Fold_Y)) : t9;
	z = Fold_Z < 0.0 || Fold_Z > 0.0 ? t17 - t14 + (abs(t18 + Fold_Z) - abs(t18 - Fold_Z)) : t14;
}

void mb3d_foldinginfyifs_prepare() {
	mb3d_foldinginfyifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
