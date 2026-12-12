#donotrun
// Trans-KochIFS
// M3Formulas/Trans-KochIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X           default 0
//   Double         Add Y           default 0
//   Double         Add Z           default 0
//   3singleangles  Rotation        default 0
//   Integer        PolyFold Order  default 5
//   Singleangle    KochAngle       default -30
//   Double         KochSub         default 0.333333333333
//   Double         KochScale       default 3
//   Double         KochFixX        default 1
//   Double         KochFixZ        default 0
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 3.141592653589793
//
// Poly fold reflects objects belonging to a quadrant to all other quadrants.
// The "sym" means that it is a "symmetrized" version of normal polyfold; You can use "Add Y" without adding discontinuity!
// This is done using a "reflection cheat" on even/odd quadrants, it works perfectly for even orders and fairly good for odd ones.
// You can get Sierpinski and Barnsley style fractals with this.
// Try to put it as 1st transform...
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group Trans-KochIFS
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
uniform int PolyFold_Order; slider[0,5,10]
// KochAngle
uniform float KochAngle; slider[-180,-30,180]
// KochSub
uniform float KochSub; slider[-2,0.333333333333,2]
// KochScale
uniform float KochScale; slider[-6,3,6]
// KochFixX
uniform float KochFixX; slider[-2,1,2]
// KochFixZ
uniform float KochFixZ; slider[-2,0,2]
#group default

mat3 mb3d_trans_kochifs_m0;
float mb3d_trans_kochifs_p_sin_KochAngle;
float mb3d_trans_kochifs_p_cos_KochAngle;

const float mb3d_trans_kochifs_PI = 3.141592653589793;

void mb3d_trans_kochifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_trans_kochifs_m0[0][0] + t2 * mb3d_trans_kochifs_m0[0][1] + t3 * mb3d_trans_kochifs_m0[0][2];
	float t5 = t1 * mb3d_trans_kochifs_m0[1][0] + t2 * mb3d_trans_kochifs_m0[1][1] + t3 * mb3d_trans_kochifs_m0[1][2];
	float t6 = roundEven(0.159154943 * (mb3d_trans_kochifs_PI - atan(t5, t4)) * float(PolyFold_Order));
	float t7 = 6.283185307 * (t6 / float(PolyFold_Order));
	float t8 = cos(t7);
	float t9 = sin(t7);
	float t10 = abs(t4 * t8 - t5 * t9);
	float t11 = t1 * mb3d_trans_kochifs_m0[2][0] + t2 * mb3d_trans_kochifs_m0[2][1] + t3 * mb3d_trans_kochifs_m0[2][2];
	float t12 = abs(mb3d_trans_kochifs_p_cos_KochAngle * KochSub - (t10 * mb3d_trans_kochifs_p_cos_KochAngle - t11 * mb3d_trans_kochifs_p_sin_KochAngle));
	float t13 = t10 * mb3d_trans_kochifs_p_sin_KochAngle + t11 * mb3d_trans_kochifs_p_cos_KochAngle;
	float t14 = t5 * t8 + t4 * t9;
	x = abs(mb3d_trans_kochifs_p_sin_KochAngle * KochSub - (t12 * mb3d_trans_kochifs_p_cos_KochAngle + t13 * mb3d_trans_kochifs_p_sin_KochAngle)) * KochScale - KochFixX;
	y = ((int(roundEven(t6)) & 1) == 0 ? -t14 : t14) * KochScale;
	z = (t13 * mb3d_trans_kochifs_p_cos_KochAngle - t12 * mb3d_trans_kochifs_p_sin_KochAngle) * KochScale - KochFixZ;
	it.VaryScale = it.VaryScale * KochScale;
}

void mb3d_trans_kochifs_prepare() {
	mb3d_trans_kochifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
	mb3d_trans_kochifs_p_sin_KochAngle = sin(radians(KochAngle));
	mb3d_trans_kochifs_p_cos_KochAngle = cos(radians(KochAngle));
}
