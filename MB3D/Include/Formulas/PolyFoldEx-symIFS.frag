#donotrun
// PolyFoldEx-symIFS
// M3Formulas/PolyFoldEx-symIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X            default 0
//   Double         Add Y            default 0
//   Double         Add Z            default 0
//   3singleangles  Rotation         default 0
//   Integer        PolyFold Order   default 4
//   Double         Atan2 fixer      default 3.141592653589793
//   Integer        PolyFoldZ Order  default 4
//   Double         Atan2Z fixer     default 3.141592653589793
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 1.57079632675, double const3 = 0.017453293
//
// Poly fold Ex is a 3D extension of Poly Folding (sym) in 3D, as it affects z too.
// You can get strange Sierpinski solids with this.
// Remember; Do not change the fixers or you get a discontinue transform, with branch cuts.
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group PolyFoldEx-symIFS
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
// PolyFold Order
uniform int PolyFold_Order; slider[0,4,10]
// Atan2 fixer
uniform float Atan2_fixer; slider[-6.283185307179586,3.141592653589793,6.283185307179586]
// PolyFoldZ Order
uniform int PolyFoldZ_Order; slider[0,4,10]
// Atan2Z fixer
uniform float Atan2Z_fixer; slider[-6.283185307179586,3.141592653589793,6.283185307179586]
#group default

mat3 mb3d_polyfoldex_symifs_m0;

void mb3d_polyfoldex_symifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_polyfoldex_symifs_m0[0][0] + t2 * mb3d_polyfoldex_symifs_m0[0][1] + t3 * mb3d_polyfoldex_symifs_m0[0][2];
	float t5 = t1 * mb3d_polyfoldex_symifs_m0[1][0] + t2 * mb3d_polyfoldex_symifs_m0[1][1] + t3 * mb3d_polyfoldex_symifs_m0[1][2];
	float t6 = roundEven(0.159154943 * (Atan2_fixer - atan(t5, t4)) * float(PolyFold_Order));
	float t7 = 6.283185307 * (t6 / float(PolyFold_Order));
	float t8 = cos(t7);
	float t9 = sin(t7);
	float t10 = t4 * t8 - t5 * t9;
	float t11 = t1 * mb3d_polyfoldex_symifs_m0[2][0] + t2 * mb3d_polyfoldex_symifs_m0[2][1] + t3 * mb3d_polyfoldex_symifs_m0[2][2];
	float t12 = roundEven(0.159154943 * (Atan2Z_fixer - atan(t11, t10)) * float(PolyFoldZ_Order));
	float t13 = 6.283185307 * (t12 / float(PolyFoldZ_Order));
	float t14 = cos(t13);
	float t15 = sin(t13);
	float t16 = t5 * t8 + t4 * t9;
	float t17 = t11 * t14 + t10 * t15;
	x = t10 * t14 - t11 * t15;
	y = (int(roundEven(t6)) & 1) == 0 ? -t16 : t16;
	z = (int(roundEven(t12)) & 1) == 0 ? -t17 : t17;
}

void mb3d_polyfoldex_symifs_prepare() {
	mb3d_polyfoldex_symifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
