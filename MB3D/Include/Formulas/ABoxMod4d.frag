#donotrun
// ABoxMod4d
// M3Formulas/ABoxMod4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DESCALE=0.2, DEOPTION=5, RSTOP=1024, SIPOWER=2
// Parameters
//   Double  Scale  default 2
//   Double  Fold   default 1
//   Double  W add  default 0
// Constants: double const0 = 1e-60
//
// Description:
//
// A modification and simplification of the amazing box as suggested by Trafassel.
// The formula is a bit changed, but not to affect the outcome:
//
// x = abs(x+Fold) - Fold
// y = abs(y+Fold) - Fold
// z = abs(z+Fold) - Fold
// w = abs(w+Fold) - Fold
// rr = x*x + y*y + z*z + w*w + 1e-60
// if rr < 1 then m = Scale/rr else m = Scale
// x = x * m + Cx
// y = y * m + Cy
// z = z * m + Cz
// w = w * m + W_add + Cw

#group ABoxMod4d
// Scale
uniform float Scale; slider[-4,2,4]
// Fold
uniform float Fold; slider[-2,1,2]
// W add
uniform float W_add; slider[-2,0,2]
#group default

void mb3d_aboxmod4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x + Fold) - Fold;
	float t2 = abs(w + Fold) - Fold;
	float t3 = abs(z + Fold) - Fold;
	float t4 = abs(y + Fold) - Fold;
	float t5 = t2 * t2 + t3 * t3 + t4 * t4 + t1 * t1 + 0.0;
	float t6 = t5 <= 1.0 ? Scale / t5 : Scale;
	x = t1 * t6 + it.J1;
	y = t4 * t6 + it.J2;
	z = t3 * t6 + it.J3;
	w = t2 * t6 + it.J4 + W_add;
	it.Deriv1 = t6 * it.Deriv1;
}
