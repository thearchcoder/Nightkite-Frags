#donotrun
// JIT_EM_Transf_Fisheye8
// EM_JIT_M3Formulas/JIT_EM_Transf_Fisheye8.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=1, SIPOW=2, VERSION=9
// Parameters
//   Double  Strenght  default 1
//
// 4D
// Formula version 1.2
//
// Fish eye based transform using sigma function. Alone generates just shape.
// In hybrids it will give some cartoony feel (or fishiness). It distorts fractal to the larger, smoother pillow like shape - like air in baloon.
//
// Strenght here is just opposite, the more the value the less it influence
//
// 8th power super modulus is pillow shape instead of round 2th power modulus.
//
//  * * *
// By Edgar Malinovsky
// dpow(b, e) = Delphi Math.Power(b, e). 1.0 if e == 0.0, 0.0 if b == 0.0 and e > 0.0, ipow(b, int(e)) if e is whole and |e| <= 2147483647, else exp(e * log(b)) (NaN for b < 0, +inf for b == 0 and e < 0)
// ipow(b, n) = Delphi Math.IntPower(b, n). r = 1.0, p = b. For each bit of |n| from the lowest, r = r * p if set, then p = p * p. r = 1.0 / r if n < 0

#group JIT_EM_Transf_Fisheye8
// Strenght
uniform float Strenght; slider[-2,1,2]
#group default

void mb3d_jit_em_transf_fisheye8_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float fisheye, fishdivisor, Fldx, Fldy, Fldz, Fldw;
	Fldx = m3_ipow(x, 8);
	Fldy = m3_ipow(y, 8);
	Fldz = m3_ipow(z, 8);
	Fldw = m3_ipow(w, 8);
	fishdivisor = 1.0 / (Strenght + 1.0);
	fisheye = (Strenght + m3_dpow(Fldx + Fldy + Fldz + Fldw, 0.125)) * fishdivisor;
	x = fisheye * x;
	y = fisheye * y;
	z = fisheye * z;
	w = fisheye * w;
}
