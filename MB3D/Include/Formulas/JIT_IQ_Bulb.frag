#donotrun
// JIT_IQ_Bulb
// M3Formulas/JIT_IQ_Bulb.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=1, SIPOW=2, VERSION=9
// Parameters
//   Double  Power_  default 8
// dpow(b, e) = Delphi Math.Power(b, e). 1.0 if e == 0.0, 0.0 if b == 0.0 and e > 0.0, ipow(b, int(e)) if e is whole and |e| <= 2147483647, else exp(e * log(b)) (NaN for b < 0, +inf for b == 0 and e < 0)
// atan2(y, x) = GLSL atan(y, x) (Delphi ArcTan2, x87 fpatan)

#group JIT_IQ_Bulb
// Power_
uniform float Power; slider[-16,8,16]
#group default

void mb3d_jit_iq_bulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float sq_r, sq_xz, r, theta, zangle;
	sq_r = sqrt(x * x + y * y + z * z);
	sq_xz = sqrt(x * x + z * z);
	r = m3_dpow(sq_r, Power);
	theta = atan(sq_xz, y) * Power;
	zangle = atan(x, z) * Power;
	x = sin(zangle) * sin(theta) * r + it.J1;
	y = cos(theta) * r + it.J2;
	z = sin(theta) * cos(zangle) * r + it.J3;
}
