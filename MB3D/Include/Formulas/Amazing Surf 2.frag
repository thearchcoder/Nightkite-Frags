#donotrun
// Amazing Surf 2
// M3Formulas/Amazing Surf 2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale         default 2
//   Boxscale       Min R         default 0
//   Double         FoldXY        default 0.5
//   3singleangles  Rotation1     default 0
//   Integer        Fold fiddler  default 0
// Constants: double const0 = -1.5, double const1 = 0.5, double const2 = 2, double const3 = -2, double const4 = -1.5
// Builds a double from two 32 bit words (combine(lo, hi) gives the exact bits)
//
// Description:
//
// Modified fold formula used here; fold X and Y is "infinitized" around the origin.
// signbit(x) true if the sign bit is set (also for -0.0)
// lo32(d) / hi32(d) = low / high 32 bits of the IEEE double d (int(unpackDouble2x32(d).x / .y))
// combine(lo, hi) = double with IEEE bits hi:lo (packDouble2x32(uvec2(lo, hi)))

#group Amazing Surf 2
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0,2]
// FoldXY
uniform float FoldXY; slider[-2,0.5,2]
// Rotation1 X
uniform float Rotation1_X; slider[-180,0,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,0,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,0,180]
// Fold fiddler
uniform int Fold_fiddler; slider[0,0,10]
#group default

float mb3d_amazing_surf_2_p_Scale_div_sqr_Min_R;
float mb3d_amazing_surf_2_p_sqr_Min_R;
mat3 mb3d_amazing_surf_2_m0;

void mb3d_amazing_surf_2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = FoldXY * y;
	float t2 = (Fold_fiddler & 2) == 0 ? t1 : abs(t1);
	bool t3 = t2 <= 2.0 && !(t2 <= -2.0);
	bool t4 = (Fold_fiddler & 8) == 0;
	int t5 = m3_hi32(t2);
	int t6 = t5 & 0xFFF00000;
	float t7 = t2 - 1.5 * t2 / abs(t2);
	int t8 = m3_hi32(t7) & 0xFFF00000;
	float t9 = t4 ? t2 : t7;
	float t10 = 0.5 - abs(abs(t3 ? m3_combine(m3_lo32(t9), (m3_hi32(t9) & 0x000FFFFF) ^ 0x3FF00000) : t2) - 1.5);
	float t11 = (t3 ? (t4 ? m3_combine(0, t6) : m3_combine(0, t8)) : !m3_signbit(t2) ? 1.0 : -1.0) * t10;
	float t12 = ((t3 ? (t4 ? t6 : t8) & 0x00100000 : 0x00100000) << 11 == 0 ? t11 : -t11) / FoldXY;
	float t13 = FoldXY * x;
	float t14 = (Fold_fiddler & 1) == 0 ? t13 : abs(t13);
	bool t15 = t14 <= 2.0 && !(t14 <= -2.0);
	bool t16 = (Fold_fiddler & 4) == 0;
	int t17 = m3_hi32(t14);
	int t18 = t17 & 0xFFF00000;
	float t19 = t14 - 1.5 * t14 / abs(t14);
	int t20 = m3_hi32(t19) & 0xFFF00000;
	float t21 = t16 ? t14 : t19;
	float t22 = 0.5 - abs(abs(t15 ? m3_combine(m3_lo32(t21), (m3_hi32(t21) & 0x000FFFFF) ^ 0x3FF00000) : t14) - 1.5);
	float t23 = (t15 ? (t16 ? m3_combine(0, t18) : m3_combine(0, t20)) : !m3_signbit(t14) ? 1.0 : -1.0) * t22;
	float t24 = ((t15 ? (t16 ? t18 : t20) & 0x00100000 : 0x00100000) << 11 == 0 ? t23 : -t23) / FoldXY;
	float t25 = z * mb3d_amazing_surf_2_m0[2][0] + t12 * mb3d_amazing_surf_2_m0[2][1] + t24 * mb3d_amazing_surf_2_m0[2][2];
	float t26 = z * mb3d_amazing_surf_2_m0[0][0] + t12 * mb3d_amazing_surf_2_m0[0][1] + t24 * mb3d_amazing_surf_2_m0[0][2];
	float t27 = z * mb3d_amazing_surf_2_m0[1][0] + t12 * mb3d_amazing_surf_2_m0[1][1] + t24 * mb3d_amazing_surf_2_m0[1][2];
	float t28 = t26 * t26 + t27 * t27 + t25 * t25;
	float t29 = mb3d_amazing_surf_2_p_sqr_Min_R <= t28 ? (t28 <= 1.0 ? Scale / t28 : Scale) : mb3d_amazing_surf_2_p_Scale_div_sqr_Min_R;
	x = t25 * t29 + it.J1;
	y = t27 * t29 + it.J2;
	z = t26 * t29 + it.J3;
	w = w * t29;
}

void mb3d_amazing_surf_2_prepare() {
	mb3d_amazing_surf_2_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_amazing_surf_2_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
	mb3d_amazing_surf_2_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
}
