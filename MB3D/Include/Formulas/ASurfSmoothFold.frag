#donotrun
// ASurfSmoothFold
// M3Formulas/ASurfSmoothFold.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale                     default 2
//   Boxscale       Min R                     default 0.5
//   Double         Fold                      default 1
//   Double         Scale vary                default 0
//   Integer        Sharpness (Integer 2+)    default 6
//   Double         Fix (BoxFold)             default 1
//   Integer        Sh. of BallFold (Int 3+)  default 4
//   Double         Fix (BallFold)            default 0.3
//   3singleangles  Rotation1                 default 0
// Constants: double const0 = 0.99
// Has a loop
//
// Modification of ABoxSmoothFold taking off z-fold
// and adding a rotation.
// signbit(x) true if the sign bit is set (also for -0.0)

#group ASurfSmoothFold
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// Sharpness (Integer 2+)
uniform int Sharpness_Integer_2; slider[0,6,12]
// Fix (BoxFold)
uniform float Fix_BoxFold; slider[-2,1,2]
// Sh. of BallFold (Int 3+)
uniform int Sh_of_BallFold_Int_3; slider[0,4,10]
// Fix (BallFold)
uniform float Fix_BallFold; slider[-2,0.3,2]
// Rotation1 X
uniform float Rotation1_X; slider[-180,0,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,0,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,0,180]
#group default

float mb3d_asurfsmoothfold_p_sqr_Min_R;
mat3 mb3d_asurfsmoothfold_m0;

void mb3d_asurfsmoothfold_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = mb3d_asurfsmoothfold_p_sqr_Min_R >= 0.99;
	bool t2 = it.bFirstIt <= 0;
	float t3 = t2 ? Scale : it.VaryScale;
	float t4 = t3 + (abs(t3) - 1.0) * Scale_vary;
	float t5 = z * t4;
	float t6 = Fold + Fold;
	int t7 = int(uint(Sharpness_Integer_2) >> 1);
	bool t8 = t7 == 0;
	bool t9 = (Sharpness_Integer_2 & 1) == 1;
	int eax = t7;
	float st1 = t9 ? abs(y) : 1.0;
	float st0 = abs(y);
	for (;;) {
		bool t33 = (eax & 1) == 1;
		int t34 = int(uint(eax) >> 1);
		if (t33 && t34 == 0) break;
		float t35 = st0 * st0;
		eax = t34;
		st1 = t33 ? st1 * t35 : st1;
		st0 = t35;
	}
	float t10 = (t8 ? abs(y) : st1 * (st0 * st0)) * Fix_BoxFold;
	float t11 = (abs(y) + (t6 - abs(y)) * t10) / (t10 + 1.0);
	float t12 = !m3_signbit(y) ? t11 : -t11;
	float t13 = t12 * t4;
	int eax_2 = t7;
	float st1_2 = t9 ? abs(x) : 1.0;
	float st0_2 = abs(x);
	for (;;) {
		bool t36 = (eax_2 & 1) == 1;
		int t37 = int(uint(eax_2) >> 1);
		if (t36 && t37 == 0) break;
		float t38 = st0_2 * st0_2;
		eax_2 = t37;
		st1_2 = t36 ? st1_2 * t38 : st1_2;
		st0_2 = t38;
	}
	float t14 = (t8 ? abs(x) : st1_2 * (st0_2 * st0_2)) * Fix_BoxFold;
	float t15 = (abs(x) + (t6 - abs(x)) * t14) / (t14 + 1.0);
	float t16 = !m3_signbit(x) ? t15 : -t15;
	float t17 = t16 * t4;
	float t18 = 0.5 * (mb3d_asurfsmoothfold_p_sqr_Min_R + 1.0);
	float t19 = t16 * t16 + t12 * t12 + z * z - t18;
	float t20 = 0.5 * (1.0 - mb3d_asurfsmoothfold_p_sqr_Min_R);
	bool t21 = (Sh_of_BallFold_Int_3 & 1) == 1;
	int t22 = int(uint(Sh_of_BallFold_Int_3) >> 1);
	int t23 = !t21 ? t22 : (t22 << 1) | (t21 ? 1 : 0);
	int t24 = int(uint(t23) >> 1);
	float t25 = abs(t19) / t20;
	float t26 = t21 ? sqrt(t25) : t25;
	int eax_3 = t24;
	float st1_3 = (t23 & 1) == 1 ? t26 : 1.0;
	float st0_3 = t26;
	for (;;) {
		bool t39 = (eax_3 & 1) == 1;
		int t40 = int(uint(eax_3) >> 1);
		if (t39 && t40 == 0) break;
		float t41 = st0_3 * st0_3;
		eax_3 = t40;
		st1_3 = t39 ? st1_3 * t41 : st1_3;
		st0_3 = t41;
	}
	float t27 = (t24 == 0 ? t26 : st1_3 * (st0_3 * st0_3)) * Fix_BallFold;
	float t28 = t20 * ((t27 + t25) / (t27 + 1.0));
	float t29 = t4 / (t18 + (t19 >= 0.0 ? t28 : -t28));
	float t30 = z * t29;
	float t31 = t12 * t29;
	float t32 = t16 * t29;
	x = t1 ? t5 * mb3d_asurfsmoothfold_m0[2][0] + t13 * mb3d_asurfsmoothfold_m0[2][1] + t17 * mb3d_asurfsmoothfold_m0[2][2] + it.J1 : t30 * mb3d_asurfsmoothfold_m0[2][0] + t31 * mb3d_asurfsmoothfold_m0[2][1] + t32 * mb3d_asurfsmoothfold_m0[2][2] + it.J1;
	y = t1 ? t5 * mb3d_asurfsmoothfold_m0[1][0] + t13 * mb3d_asurfsmoothfold_m0[1][1] + t17 * mb3d_asurfsmoothfold_m0[1][2] + it.J2 : t30 * mb3d_asurfsmoothfold_m0[1][0] + t31 * mb3d_asurfsmoothfold_m0[1][1] + t32 * mb3d_asurfsmoothfold_m0[1][2] + it.J2;
	z = t1 ? t5 * mb3d_asurfsmoothfold_m0[0][0] + t13 * mb3d_asurfsmoothfold_m0[0][1] + t17 * mb3d_asurfsmoothfold_m0[0][2] + it.J3 : t30 * mb3d_asurfsmoothfold_m0[0][0] + t31 * mb3d_asurfsmoothfold_m0[0][1] + t32 * mb3d_asurfsmoothfold_m0[0][2] + it.J3;
	w = t1 ? w * t4 : w * t29;
	it.VaryScale = t4;
	it.bFirstIt = !t2 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_asurfsmoothfold_prepare() {
	mb3d_asurfsmoothfold_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
	mb3d_asurfsmoothfold_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
}
