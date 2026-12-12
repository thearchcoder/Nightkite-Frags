#donotrun
// JIT_EM_U_Superseed_Lp
// EM_JIT_M3Formulas/JIT_EM_U_Superseed_Lp.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=1, SIPOW=2, VERSION=9
// Parameters
//   Double  PowerW             default 1
//   Double  PowerX             default 4
//   Double  PowerY             default 1
//   Double  PowerZ             default 2
//   Double  Sigma              default 1
//   Double  Strenght_Interpol  default 5
//
// Version 1.3
// 4D
//
// First it calculates superseed shape iterating sigma function of it.
// Then interpolates  between unmodified 4D vector (0) and the shape (1)
//
// Used to explore Lp spaces and to visualise superseed shape ( unit circle ).
// But it can be used as transformation. It does fish eye transformation - sigma, modified according to shape.
//
// If curvatures in all axis is equal:
// curvature = 1 - diamond
// curvature = 2 - ordinary sphere
// curvature = 4 - streemlined cell phone - squircle or superelipse
//
//  * * *
// By Edgar Malinovsky
// dpow(b, e) = Delphi Math.Power(b, e). 1.0 if e == 0.0, 0.0 if b == 0.0 and e > 0.0, ipow(b, int(e)) if e is whole and |e| <= 2147483647, else exp(e * log(b)) (NaN for b < 0, +inf for b == 0 and e < 0)

#group JIT_EM_U_Superseed_Lp
// PowerW
uniform float PowerW; slider[-2,1,2]
// PowerX
uniform float PowerX; slider[-8,4,8]
// PowerY
uniform float PowerY; slider[-2,1,2]
// PowerZ
uniform float PowerZ; slider[-4,2,4]
// Sigma
uniform float Sigma; slider[-2,1,2]
// Strenght_Interpol
uniform float Strenght_Interpol; slider[-10,5,10]
#group default

void mb3d_jit_em_u_superseed_lp_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float temp, divisor, invpower, modulus, x1, y1, z1, w1;
	invpower = m3_dpow(PowerX * PowerY * PowerZ * PowerW, -0.25);
	temp = m3_dpow(abs(x), PowerX) + m3_dpow(abs(y), PowerY) + m3_dpow(abs(z), PowerZ) + m3_dpow(abs(w), PowerW);
	modulus = m3_dpow(temp, invpower);
	divisor = 1.0 / (Sigma + 1.0);
	temp = (Sigma + modulus) * divisor;
	x1 = temp * x;
	y1 = temp * y;
	z1 = temp * z;
	w1 = temp * w;
	modulus = 1.0 - Strenght_Interpol;
	x = x1 * Strenght_Interpol + x * modulus;
	y = y1 * Strenght_Interpol + y * modulus;
	z = z1 * Strenght_Interpol + z * modulus;
	w = w1 * Strenght_Interpol + w * modulus;
}
