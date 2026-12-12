#donotrun
// Apollo3D-IFS
// M3Formulas/Apollo3D-IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X 1          default 0
//   Double         Add X 2          default 0
//   Double         Mul Z            default 0.612
//   3singleangles  Rotation         default 0
//   Integer        PolyFold Order   default 3
//   Double         Global XY-scale  default 0.081
//   Double         Final add X      default 0.5718
//   Double         Volcano fixer    default 0.291
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 1.57079632675, double const3 = 0.017453293
//
// INSTRUCTIONS;
// Attempt to extend the Apollonian fractal to 3D; the shapes will generate "volcanos" when they
// get closer to critical points! Be careful with the coefficients, because only a subset of
// parameters work with this variant. Also volcanoes can be noisy... And remember to keep scale=1
// on all shapes with "apply scale" enabled. Also to make the volcanoes look better use a Z add
// on the 1st shape with "apply scale" enabled ( like 0.03 ) and adjust zmul (higher decreases the noise).
//
//
// -------------
//
// edit; DE fixed (thanks Jesse) + Formula modified ("volcano" formula and cleanup)
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group Apollo3D-IFS
// Add X 1
uniform float Add_X_1; slider[-2,0,2]
// Add X 2
uniform float Add_X_2; slider[-2,0,2]
// Mul Z
uniform float Mul_Z; slider[-2,0.612,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// PolyFold Order
uniform int PolyFold_Order; slider[0,3,10]
// Global XY-scale
uniform float Global_XY_scale; slider[-2,0.081,2]
// Final add X
uniform float Final_add_X; slider[-2,0.5718,2]
// Volcano fixer
uniform float Volcano_fixer; slider[-2,0.291,2]
#group default

mat3 mb3d_apollo3d_ifs_m0;

void mb3d_apollo3d_ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * Global_XY_scale + Add_X_1;
	float t2 = y * Global_XY_scale;
	float t3 = roundEven(0.159154943 * -atan(t2, t1) * float(PolyFold_Order));
	float t4 = 6.283185307 * (t3 / float(PolyFold_Order));
	float t5 = cos(t4);
	float t6 = sin(t4);
	float t7 = t1 * t5 - t2 * t6 + Add_X_2;
	float t8 = t2 * t5 + t1 * t6;
	float t9 = (int(roundEven(t3)) & 1) == 0 ? -t8 : t8;
	float t10 = t7 * mb3d_apollo3d_ifs_m0[1][0] + t9 * mb3d_apollo3d_ifs_m0[1][1] + z * mb3d_apollo3d_ifs_m0[1][2];
	float t11 = t10 * t10;
	float t12 = t7 * mb3d_apollo3d_ifs_m0[0][0] + t9 * mb3d_apollo3d_ifs_m0[0][1] + z * mb3d_apollo3d_ifs_m0[0][2];
	float t13 = t12 * t12;
	float t14 = t13 + t11 + 1.0 + (t12 + t12);
	float t15 = (t11 + t13 - 1.0) / t14 + Final_add_X;
	float t16 = (t10 + t10) / t14;
	float t17 = Mul_Z / sqrt(t15 * t15 + t16 * t16 + Volcano_fixer);
	x = t15 / Global_XY_scale;
	y = t16 / Global_XY_scale;
	z = t17 * (t7 * mb3d_apollo3d_ifs_m0[2][0] + t9 * mb3d_apollo3d_ifs_m0[2][1] + z * mb3d_apollo3d_ifs_m0[2][2]);
	it.VaryScale = abs(t17) * it.VaryScale;
}

void mb3d_apollo3d_ifs_prepare() {
	mb3d_apollo3d_ifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
