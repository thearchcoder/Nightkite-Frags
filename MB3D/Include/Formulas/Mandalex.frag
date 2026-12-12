#donotrun
// Mandalex
// M3Formulas/Mandalex.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale                  default 2
//   Boxscale       Min R                  default 0
//   Double         Fold                   default 1
//   3singleangles  Rotation1              default 0
//   Double         Linear Pull            default 2
//   Double         Postlinear Pull        default 2
//   Double         Pull Effect            default 1
//   Integer        Pull fiddler (0 to 3)  default 0
//
// KNOWN ISSUE:
// This fractal has a bad DE, due to the cuts.
//
// Description:
//
// Modified version of a fractal invented by Hiato and posted
// at Fractal forums. Dropped "Nonlinear pull" as it is C-dependent
// and involves integer division, but kept the interesting
// "linear pull", in a more customizable version.
// Please note that a negative value for pulls disable them
// while a negative effect works!
//
// Apply this function before folding and again after adding C;
//
// void linearPull(inout vec3 p, float lp, float effect, int fiddler) {
// 	int doLP = 0;
// 	if (abs(p.x)>w) doLP++;
// 	if (abs(p.y)>h) doLP++;
// 	if (abs(p.z)>t) doLP++;
// 	if (fiddler == doLP) {
// 		lp*=effect;
// 		if (p.x<0) p.x+=lp;
// 		else p.x-=lp;
// 		if (p.y<0) p.y+=lp;
// 		else p.y-=lp;
// 		if (p.z<0) p.z+=lp;
// 		else p.y-=lp;
// 	}
// };

#group Mandalex
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Rotation1 X
uniform float Rotation1_X; slider[-180,0,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,0,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,0,180]
// Linear Pull
uniform float Linear_Pull; slider[-4,2,4]
// Postlinear Pull
uniform float Postlinear_Pull; slider[-4,2,4]
// Pull Effect
uniform float Pull_Effect; slider[-2,1,2]
// Pull fiddler (0 to 3)
uniform int Pull_fiddler_0_to_3; slider[0,0,10]
#group default

float mb3d_mandalex_p_Scale_div_sqr_Min_R;
float mb3d_mandalex_p_sqr_Min_R;
mat3 mb3d_mandalex_m0;

void mb3d_mandalex_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = Pull_fiddler_0_to_3 & 3;
	int t2 = Linear_Pull <= abs(x) ? 0 : 1;
	int t3 = Linear_Pull <= abs(y) ? t2 : t2 + 1;
	bool t4 = (t1 ^ (Linear_Pull <= abs(z) ? t3 : t3 + 1)) == 0;
	float t5 = Linear_Pull * Pull_Effect;
	float t6 = t4 ? z - (z <= 0.0 ? -1.0 : 1.0) * t5 : z;
	float t7 = t4 ? y - (y <= 0.0 ? -1.0 : 1.0) * t5 : y;
	float t8 = t4 ? x - (x <= 0.0 ? -1.0 : 1.0) * t5 : x;
	float t9 = t6 * mb3d_mandalex_m0[0][0] + t7 * mb3d_mandalex_m0[0][1] + t8 * mb3d_mandalex_m0[0][2];
	float t10 = Fold + Fold;
	float t11 = Fold <= t9 ? t10 - t9 : -Fold <= t9 ? t9 : -t9 - t10;
	float t12 = t6 * mb3d_mandalex_m0[1][0] + t7 * mb3d_mandalex_m0[1][1] + t8 * mb3d_mandalex_m0[1][2];
	float t13 = Fold <= t12 ? t10 - t12 : -Fold <= t12 ? t12 : -t12 - t10;
	float t14 = t6 * mb3d_mandalex_m0[2][0] + t7 * mb3d_mandalex_m0[2][1] + t8 * mb3d_mandalex_m0[2][2];
	float t15 = Fold <= t14 ? t10 - t14 : -Fold <= t14 ? t14 : -t14 - t10;
	float t16 = t11 * mb3d_mandalex_m0[0][0] + t13 * mb3d_mandalex_m0[0][1] + t15 * mb3d_mandalex_m0[0][2];
	float t17 = t11 * mb3d_mandalex_m0[1][0] + t13 * mb3d_mandalex_m0[1][1] + t15 * mb3d_mandalex_m0[1][2];
	float t18 = t11 * mb3d_mandalex_m0[2][0] + t13 * mb3d_mandalex_m0[2][1] + t15 * mb3d_mandalex_m0[2][2];
	float t19 = t16 * t16 + t17 * t17 + t18 * t18;
	float t20 = mb3d_mandalex_p_sqr_Min_R <= t19 ? (t19 <= 1.0 ? Scale / t19 : Scale) : mb3d_mandalex_p_Scale_div_sqr_Min_R;
	float t21 = t16 * t20 + it.J3;
	float t22 = t17 * t20 + it.J2;
	float t23 = t18 * t20 + it.J1;
	int t24 = Postlinear_Pull <= abs(t23) ? 0 : 1;
	int t25 = Postlinear_Pull <= abs(t22) ? t24 : t24 + 1;
	bool t26 = (t1 ^ (Postlinear_Pull <= abs(t21) ? t25 : t25 + 1)) == 0;
	float t27 = Postlinear_Pull * Pull_Effect;
	x = t26 ? t23 - (t23 <= 0.0 ? -1.0 : 1.0) * t27 : t23;
	y = t26 ? t22 - (t22 <= 0.0 ? -1.0 : 1.0) * t27 : t22;
	z = t26 ? t21 - (t21 <= 0.0 ? -1.0 : 1.0) * t27 : t21;
	w = w * t20;
}

void mb3d_mandalex_prepare() {
	mb3d_mandalex_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_mandalex_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
	mb3d_mandalex_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
}
