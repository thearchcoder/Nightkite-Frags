#donotrun
// ABoxSmoothFold
// M3Formulas/ABoxSmoothFold.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale                     default 2
//   Boxscale  Min R                     default 0.5
//   Double    Fold                      default 1
//   Double    Scale vary                default 0
//   Integer   Sharpness (Integer 2+)    default 6
//   Double    Fix (BoxFold)             default 1
//   Integer   Sh. of BallFold (Int 3+)  default 4
//   Double    Fix (BallFold)            default 0.3
// Constants: double const0 = 0.99
// Has a loop
//
// WARNING! If you use very high sharpness, I don't know what will happen (it may become
// extremely slow)... But it has no sense
// An Amazing Box, with Folding function modified as follows (x is each spatial coord);
//
//  xp = fix1*x**p; (fast int pow, p is forced to be > 2)
//  u=sgn(x)*xp+1;
//  x=x+xp*(2*Fold-x);
//  x=x/u;
//
// Also radius folding is smooth (when minr<0.99);
//
//  if minr>0.99
//  r=1; // prevents fp troubles and speeds up a lot in this case
//  else
//  r = (x*x+y*y+z*z);
//  m=(1+minr)/2; n=(1-minr)/2; r1=(r-m)/n; rs=sgn(r1); r1=abs(r1);
//  rsqrt = sqrt(r1); // this slows down the convergence
//  rp=fix2*(rsqrt**p); (fast int pow, p is forced to be > 3)
//  r = rs*((rp+r1)/(rp+1) * n) + m;
//  endif
//
//  (then r = scale / r and is used as a multiplier for x,y,z)
//
// This "smoothens" the folding function, replacing the "sawtooth" fold with a smooth curve
// Result is very similar to standard ABox but with a bit of detail loss and "curvy" details...
// Higher sharpness -> You get closer and closer to standard ABox...
// Also, remember that smoothing has an interference with the scale. More smooth -> less scale
// Inspired from an idea of Buddhi @ FractalForums.
// Interesting results can be achieved with negative fix values (more smoothness, different look).
//
// Luca GN 2011
//
// 19.03.2013 Jesse speedup modification
// signbit(x) true if the sign bit is set (also for -0.0)

#group ABoxSmoothFold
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
#group default

float mb3d_aboxsmoothfold_p_sqr_Min_R;

void mb3d_aboxsmoothfold_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = mb3d_aboxsmoothfold_p_sqr_Min_R >= 0.99;
	float t2 = Fold + Fold;
	int t3 = int(uint(Sharpness_Integer_2) >> 1);
	bool t4 = t3 == 0;
	bool t5 = (Sharpness_Integer_2 & 1) == 1;
	int eax = t3;
	float st1 = t5 ? abs(x) : 1.0;
	float st0 = abs(x);
	for (;;) {
		bool t30 = (eax & 1) == 1;
		int t31 = int(uint(eax) >> 1);
		if (t30 && t31 == 0) break;
		float t32 = st0 * st0;
		eax = t31;
		st1 = t30 ? st1 * t32 : st1;
		st0 = t32;
	}
	float t6 = (t4 ? abs(x) : st1 * (st0 * st0)) * Fix_BoxFold;
	float t7 = (abs(x) + (t2 - abs(x)) * t6) / (t6 + 1.0);
	float t8 = !m3_signbit(x) ? t7 : -t7;
	bool t9 = it.bFirstIt <= 0;
	float t10 = t9 ? Scale : it.VaryScale;
	float t11 = t10 + (abs(t10) - 1.0) * Scale_vary;
	float t12 = 0.5 * (mb3d_aboxsmoothfold_p_sqr_Min_R + 1.0);
	int eax_2 = t3;
	float st1_2 = t5 ? abs(y) : 1.0;
	float st0_2 = abs(y);
	for (;;) {
		bool t33 = (eax_2 & 1) == 1;
		int t34 = int(uint(eax_2) >> 1);
		if (t33 && t34 == 0) break;
		float t35 = st0_2 * st0_2;
		eax_2 = t34;
		st1_2 = t33 ? st1_2 * t35 : st1_2;
		st0_2 = t35;
	}
	float t13 = (t4 ? abs(y) : st1_2 * (st0_2 * st0_2)) * Fix_BoxFold;
	float t14 = (abs(y) + (t2 - abs(y)) * t13) / (t13 + 1.0);
	float t15 = !m3_signbit(y) ? t14 : -t14;
	int eax_3 = t3;
	float st1_3 = t5 ? abs(z) : 1.0;
	float st0_3 = abs(z);
	for (;;) {
		bool t36 = (eax_3 & 1) == 1;
		int t37 = int(uint(eax_3) >> 1);
		if (t36 && t37 == 0) break;
		float t38 = st0_3 * st0_3;
		eax_3 = t37;
		st1_3 = t36 ? st1_3 * t38 : st1_3;
		st0_3 = t38;
	}
	float t16 = (t4 ? abs(z) : st1_3 * (st0_3 * st0_3)) * Fix_BoxFold;
	float t17 = (abs(z) + (t2 - abs(z)) * t16) / (t16 + 1.0);
	float t18 = !m3_signbit(z) ? t17 : -t17;
	float t19 = t8 * t8 + t15 * t15 + t18 * t18 - t12;
	float t20 = 0.5 * (1.0 - mb3d_aboxsmoothfold_p_sqr_Min_R);
	bool t21 = (Sh_of_BallFold_Int_3 & 1) == 1;
	int t22 = int(uint(Sh_of_BallFold_Int_3) >> 1);
	int t23 = !t21 ? t22 : (t22 << 1) | (t21 ? 1 : 0);
	int t24 = int(uint(t23) >> 1);
	float t25 = abs(t19) / t20;
	float t26 = t21 ? sqrt(t25) : t25;
	int eax_4 = t24;
	float st1_4 = (t23 & 1) == 1 ? t26 : 1.0;
	float st0_4 = t26;
	for (;;) {
		bool t39 = (eax_4 & 1) == 1;
		int t40 = int(uint(eax_4) >> 1);
		if (t39 && t40 == 0) break;
		float t41 = st0_4 * st0_4;
		eax_4 = t40;
		st1_4 = t39 ? st1_4 * t41 : st1_4;
		st0_4 = t41;
	}
	float t27 = (t24 == 0 ? t26 : st1_4 * (st0_4 * st0_4)) * Fix_BallFold;
	float t28 = t20 * ((t27 + t25) / (t27 + 1.0));
	float t29 = t11 / (t12 + (t19 >= 0.0 ? t28 : -t28));
	x = t1 ? t8 * t11 + it.J1 : t8 * t29 + it.J1;
	y = t1 ? t15 * t11 + it.J2 : t15 * t29 + it.J2;
	z = t1 ? t18 * t11 + it.J3 : t18 * t29 + it.J3;
	w = t1 ? w * t11 : w * t29;
	it.VaryScale = t11;
	it.bFirstIt = !t9 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_aboxsmoothfold_prepare() {
	mb3d_aboxsmoothfold_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
