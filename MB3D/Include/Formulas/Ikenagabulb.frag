#donotrun
// Ikenagabulb
// M3Formulas/Ikenagabulb.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  a-x  default 1
//   Double  a-y  default 0
//   Double  a-z  default 0
//   Double  b-x  default 1
//   Double  b-y  default 0
//   Double  b-z  default 0
// Constants: double const0 = 3
//
// Description:
//
// Ikenaga map 3D, using White-Nylander triplex theory.
// Beautiful Julia sets (but not so good M-set...)
// Please, note that this function is faithful to UF 2D projection for the Julia, but differs for the M-set.
// This is due to the fact that M-set correct formula should be plotted after a "pretransform" like this
//
// init:
// ( S' = C ) -> this is done automatically by MB3D itself
// S'' =  sqrt((1-S')/K) (this must be done manually)
//
// Where K is a constant 3D vector: (3.0 , 0.0, 0.0) - or simply a scaling by an equivalent factor
//
// ----------------------------------------------
//
// This function was originally described in "The Armchair Universe" book.
// Added two user multiplicative constants a & b
//
// S' =  S^3 + S*a*C - S*b - C
//
// S contains x,y,z and C contains the constants.
// The code is very long, because every multiplication implies 3D rotations and other "stuff" like.
// Plus, we need to use the stack because we must keep many temporary stuff in memory during calculus.
//
// Implemented by Luca GN 2011
// lo32(d) / hi32(d) = low / high 32 bits of the IEEE double d (int(unpackDouble2x32(d).x / .y))

#group Ikenagabulb
// a-x
uniform float a_x; slider[-2,1,2]
// a-y
uniform float a_y; slider[-2,0,2]
// a-z
uniform float a_z; slider[-2,0,2]
// b-x
uniform float b_x; slider[-2,1,2]
// b-y
uniform float b_y; slider[-2,0,2]
// b-z
uniform float b_z; slider[-2,0,2]
#group default

void mb3d_ikenagabulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float xx = x0 * x0;
	float yy = y * y;
	float rxy2 = xx + yy;
	float rxy = sqrt(rxy2);
	float t1 = sqrt(a_x * a_x + a_y * a_y);
	float t2 = rxy * t1;
	bool t3 = t2 < 0.0 || t2 > 0.0;
	float t4 = z * a_z;
	float t5 = 1.0 - t4 / t2;
	float t6 = t3 ? t5 * (x0 * a_x - y * a_y) : -z * a_z;
	float t7 = t3 ? t5 * (a_x * y + x0 * a_y) : t4;
	float t8 = sqrt(t6 * t6 + t7 * t7);
	float t9 = sqrt(it.J1 * it.J1 + it.J2 * it.J2);
	float t10 = t8 * t9;
	bool t11 = t10 < 0.0 || t10 > 0.0;
	float t12 = rxy * a_z + t1 * z;
	float t13 = t12 * it.J3;
	float t14 = 1.0 - t13 / t10;
	float t15 = t11 ? t14 * (t6 * it.J1 - t7 * it.J2) : -t12 * it.J3;
	float t16 = rxy * sqrt(b_x * b_x + b_y * b_y);
	bool t17 = t16 < 0.0 || t16 > 0.0;
	float t18 = z * b_z;
	float t19 = 1.0 - t18 / t16;
	float t20 = t15 - (t17 ? t19 * (x0 * b_x - y * b_y) : -z * b_z) - it.J1;
	bool t21 = m3_hi32(abs(rxy2)) == 0 && m3_lo32(rxy2) == 0;
	float t22 = 1.0 - 3.0 * z * z / rxy2;
	float t23 = (t11 ? t14 * (it.J1 * t7 + t12 * it.J2) : t13) - (t17 ? t19 * (b_x * y + x0 * b_y) : t18) - it.J2;
	x = t20 + (t21 ? 0.0 : (xx - 3.0 * y * y) * (t22 * x0));
	y = t23 + (t21 ? 0.0 : (3.0 * x0 * x0 - yy) * (t22 * y));
	z = (3.0 * rxy2 - z * z) * z + (t8 * it.J3 + t9 * t12);
}
