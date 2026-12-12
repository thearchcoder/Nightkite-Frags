#donotrun
// _FoldingVar
// M3Formulas/_FoldingVar.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Fold X   default 1
//   Double  Fold xx  default 0
//   Double  Fold xy  default 0
//   Double  Fold xz  default 0
//   Double  Fold Y   default 1
//   Double  Fold yx  default 0
//   Double  Fold yy  default 0
//   Double  Fold yz  default 0
//   Double  Fold Z   default 1
//   Double  Fold zx  default 0
//   Double  Fold zy  default 0
//   Double  Fold zz  default 0
//
// The folding position is influenced by amounts of the input vector:
//
// Xfold = Fold_X + x * Fold_xx + y * Fold_xy + z * Fold_xz
// Yfold = Fold_Y + x * Fold_yx + y * Fold_yy + z * Fold_yz
// Zfold = Fold_Z + x * Fold_zx + y * Fold_zy + z * Fold_zz
// x = abs(x + Xfold) - abs(x - Xfold) - x
// y = abs(y + Yfold) - abs(y - Yfold) - y
// z = abs(z + Zfold) - abs(z - Zfold) - z

#group _FoldingVar
// Fold X
uniform float Fold_X; slider[-2,1,2]
// Fold xx
uniform float Fold_xx; slider[-2,0,2]
// Fold xy
uniform float Fold_xy; slider[-2,0,2]
// Fold xz
uniform float Fold_xz; slider[-2,0,2]
// Fold Y
uniform float Fold_Y; slider[-2,1,2]
// Fold yx
uniform float Fold_yx; slider[-2,0,2]
// Fold yy
uniform float Fold_yy; slider[-2,0,2]
// Fold yz
uniform float Fold_yz; slider[-2,0,2]
// Fold Z
uniform float Fold_Z; slider[-2,1,2]
// Fold zx
uniform float Fold_zx; slider[-2,0,2]
// Fold zy
uniform float Fold_zy; slider[-2,0,2]
// Fold zz
uniform float Fold_zz; slider[-2,0,2]
#group default

void mb3d_foldingvar_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * Fold_xx + y * Fold_xy + z * Fold_xz + Fold_X;
	float t2 = x * Fold_yx + y * Fold_yy + z * Fold_yz + Fold_Y;
	float t3 = x * Fold_zx + y * Fold_zy + (z * Fold_zz + Fold_Z);
	x = abs(t1 + x) - abs(x - t1) - x;
	y = abs(t2 + y) - abs(y - t2) - y;
	z = abs(t3 + z) - abs(t3 - z) - z;
}
