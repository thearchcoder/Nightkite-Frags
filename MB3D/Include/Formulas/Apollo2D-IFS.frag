#donotrun
// Apollo2D-IFS
// M3Formulas/Apollo2D-IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X 1          default 0
//   Double         Add X 2          default 0
//   Double         Mul Z            default 1.2
//   3singleangles  Rotation         default 0
//   Integer        PolyFold Order   default 5
//   Double         Global XY-scale  default 0.05
//   Double         Final add X      default 15
// Constants: double const0 = 0.159154943, double const1 = 6.283185307
//
// INSTRUCTIONS;
// Flexible and powerful formula for hyperbolic apollonian fractals. Zoom out to see more details!
// ---
// Additional info;
// Changed polyfolding code; now you can use Z rotation WITHOUT adding discontinuity.
// The effect is 100% perfect for even orders, and has a minimal discontinuity for odd orders.
//
// Luca GN 2012
//
//
// Jesse: some asm optimizations, 11.2.2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group Apollo2D-IFS
// Add X 1
uniform float Add_X_1; slider[-2,0,2]
// Add X 2
uniform float Add_X_2; slider[-2,0,2]
// Mul Z
uniform float Mul_Z; slider[-2.4,1.2,2.4]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// PolyFold Order
uniform int PolyFold_Order; slider[0,5,10]
// Global XY-scale
uniform float Global_XY_scale; slider[-2,0.05,2]
// Final add X
uniform float Final_add_X; slider[-30,15,30]
#group default

mat3 mb3d_apollo2d_ifs_m0;

void mb3d_apollo2d_ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * Global_XY_scale + Add_X_1;
	float t2 = y * Global_XY_scale;
	float t3 = roundEven(0.159154943 * -atan(t2, t1) * float(PolyFold_Order));
	float t4 = 6.283185307 * (t3 / float(PolyFold_Order));
	float t5 = cos(t4);
	float t6 = sin(t4);
	float t7 = t1 * t5 - t6 * t2 + Add_X_2;
	float t8 = t2 * t5 + t1 * t6;
	float t9 = (int(roundEven(t3)) & 1) == 0 ? -t8 : t8;
	float t10 = t7 * mb3d_apollo2d_ifs_m0[1][0] + t9 * mb3d_apollo2d_ifs_m0[1][1] + z * mb3d_apollo2d_ifs_m0[1][2];
	float t11 = t7 * mb3d_apollo2d_ifs_m0[0][0] + t9 * mb3d_apollo2d_ifs_m0[0][1] + z * mb3d_apollo2d_ifs_m0[0][2];
	float t12 = t10 * t10 + t11 * t11;
	float t13 = 1.0 / (Global_XY_scale * (t12 + 1.0 + (t11 + t11)));
	x = (t12 - 1.0) * t13 + Final_add_X;
	y = t13 * (t10 + t10);
	z = (t7 * mb3d_apollo2d_ifs_m0[2][0] + t9 * mb3d_apollo2d_ifs_m0[2][1] + z * mb3d_apollo2d_ifs_m0[2][2]) * Mul_Z;
	it.VaryScale = it.VaryScale * abs(Mul_Z);
}

void mb3d_apollo2d_ifs_prepare() {
	mb3d_apollo2d_ifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
