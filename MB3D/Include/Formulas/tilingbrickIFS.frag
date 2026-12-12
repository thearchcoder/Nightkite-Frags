#donotrun
// tilingbrickIFS
// M3Formulas/tilingbrickIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X         default 0
//   Double         Add Y         default 0
//   Double         Add Z         default 0
//   3singleangles  Rotation      default 0
//   Double         Fold X        default 4
//   Double         Fold Y        default 3
//   Double         Odd/Even add  default 2
//
// Different style of tiling, that creates rhombic/hexagonal patterns if iterated.
//
// -------------
//
// edit; Speedup / cleanup
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group tilingbrickIFS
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
uniform float Fold_X; slider[-8,4,8]
// Fold Y
uniform float Fold_Y; slider[-6,3,6]
// Odd/Even add
uniform float Odd_Even_add; slider[-4,2,4]
#group default

mat3 mb3d_tilingbrickifs_m0;

void mb3d_tilingbrickifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_tilingbrickifs_m0[1][0] + t2 * mb3d_tilingbrickifs_m0[1][1] + t3 * mb3d_tilingbrickifs_m0[1][2];
	int t5 = int(roundEven(t4 / Fold_Y));
	float t6 = t1 * mb3d_tilingbrickifs_m0[0][0] + t2 * mb3d_tilingbrickifs_m0[0][1] + t3 * mb3d_tilingbrickifs_m0[0][2];
	float t7 = (t5 & 1) == 0 ? t6 + Odd_Even_add : t6;
	x = t7 - roundEven(t7 / Fold_X) * Fold_X;
	y = t4 - float(t5) * Fold_Y;
	z = t1 * mb3d_tilingbrickifs_m0[2][0] + t2 * mb3d_tilingbrickifs_m0[2][1] + t3 * mb3d_tilingbrickifs_m0[2][2];
}

void mb3d_tilingbrickifs_prepare() {
	mb3d_tilingbrickifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
