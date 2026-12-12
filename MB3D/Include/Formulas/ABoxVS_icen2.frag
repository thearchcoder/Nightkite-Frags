#donotrun
// ABoxVS_icen2
// M3Formulas/ABoxVS_icen2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=0.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale         default 2
//   Boxscale  Min R         default 0.5
//   Double    Fold          default 1
//   Double    Scale vary    default 0
//   Double    R power       default 1
//   Double    Inversion xC  default 0.5
//   Double    Inversion yC  default 0
//   Double    Inversion zC  default 0
//   Integer   C-Swap mode   default 0
// Builds a double from two 32 bit words (combine(lo, hi) gives the exact bits)
// Reads PVar-88, below the last parameter. Always zero in MB3D.
//
// From a variation found on Buddhi's Mandelbulber, custom version (non conformal).
// Luca GN 2011
//
// x = abs(x+Fold) - Fold
// y = abs(y+Fold) - Fold
// z = abs(z+Fold) - Fold
// if (CSm == 0)
// x1 = x+xC; y1 = y+yC; z1 = z+zC
// else
// x1 = x+Cx; y1 = y+Cy; z1 = z+Cz
// endif
// rr = x1*x1 + y1*y1 + z1*z1
// if rr < 1 then m = Scale/rr else m = Scale
// if (CSm == 0)
// x = x * m + Cx
// y = y * m + Cy
// z = z * m + Cz
// else
// x = x * m + xC
// y = y * m + yC
// z = z * m + zC
// endif
// exp_x87(x) = e^x the x87 way, NaN for x = +-INFINITY and NaN
// combine(lo, hi) = double with IEEE bits hi:lo (packDouble2x32(uvec2(lo, hi)))

#group ABoxVS_icen2
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// R power
uniform float R_power; slider[-2,1,2]
// Inversion xC
uniform float Inversion_xC; slider[-2,0.5,2]
// Inversion yC
uniform float Inversion_yC; slider[-2,0,2]
// Inversion zC
uniform float Inversion_zC; slider[-2,0,2]
// C-Swap mode
uniform int C_Swap_mode; slider[0,0,10]
#group default

float mb3d_aboxvs_icen2_p_Scale_div_sqr_Min_R;
float mb3d_aboxvs_icen2_p_sqr_Min_R;

void mb3d_aboxvs_icen2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = C_Swap_mode == 0;
	float t2 = Fold + Fold;
	float t3 = Fold <= x ? t2 - x : -Fold <= x ? x : -x - t2;
	float t4 = Fold <= z ? t2 - z : -Fold <= z ? z : -z - t2;
	float t5 = Fold <= y ? t2 - y : -Fold <= y ? y : -y - t2;
	float t6 = t1 ? (t4 + Inversion_xC) * t4 + (t5 + Inversion_yC) * t5 : (t4 + it.J1) * t4 + (t5 + it.J2) * t5;
	float t7 = m3_exp_x87(log(t6 + (t1 ? t3 + Inversion_zC : t3 + m3_combine(0, C_Swap_mode)) * t3) * R_power);
	bool t8 = it.bFirstIt <= 0;
	float t9 = t8 ? Scale : it.VaryScale;
	float t10 = t9 + (abs(t9) - 1.0) * Scale_vary;
	float t11 = mb3d_aboxvs_icen2_p_sqr_Min_R <= t7 ? (t7 <= 1.0 ? t10 / t7 : t10) : mb3d_aboxvs_icen2_p_Scale_div_sqr_Min_R;
	float t12 = t3 * t11;
	float t13 = t5 * t11;
	float t14 = t4 * t11;
	x = t1 ? t12 + it.J1 : t12 + Inversion_xC;
	y = t1 ? t13 + it.J2 : t13 + Inversion_yC;
	z = t1 ? t14 + it.J3 : t14 + Inversion_zC;
	w = w * t11;
	it.VaryScale = t10;
	it.bFirstIt = !t8 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_aboxvs_icen2_prepare() {
	mb3d_aboxvs_icen2_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxvs_icen2_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
