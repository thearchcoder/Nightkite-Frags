#donotrun
// _Tanh4D
// M3Formulas/_Tanh4D.m3f from github.com/thargor6/mb3d
// Status: verified (1 run skipped because a value overflowed double mid formula, which the x87's 80 bit registers survive)
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=4
// Parameters
//   Double  Mulx       default 2
//   Double  Muly       default 0
//   Double  Mulz       default 0
//   Double  Mulw       default 0
//   Double  Final Mul  default 1
// Constants: double const0 = 1e-200
//
// Description:
//
// *WARNING* - Too bad, this function is actually almost useless, even if the 2D slices
// look pretty. (Also, AFAIK, use it as a pre-transform is not a good idea.) Why?
// This is due to the "nature" of the function itself, because the function is numerically
// accurate (compared with UltraFractal's tanh, gives the same results for z=w=0 and default settings).
// tanh is convergent for "big" values of the argument, and convergent functions
// are NOT supported by Mandelbulb3D for now. (DE works for "divergent" fractals only).
// The only way to avoid this is setting low pre-muls and a high final mul.
// But this destroys the effect of the function itself - and leads to noisy images. Useless again!
// The only way to use it seems to be: use low bailouts. Same issues of the previous.
// I release it for experimental purposes or for future use only.
// --------------------------------------------
//
// This is the definition of the function tanh:
//
// tanh(x) := (exp(2*x)-1)/(exp(2*x)+1) (alternate definition - I use this for speed reasons)
//
// tanh is a "sigmoid" type function (see Wikipedia)
//
// This function computes f*tanh(Q q* M / 2), following Hamiltonian theory, exact for all Q except for (Re(Q)>0 & Re(Q)<1e-200).
// Q is a quat that contains in order (x,y,z,w).
// In other words we do this
//
// tanh(Q) := final * (exp(Q q* M)-1) q/ (exp(Q q* M)+1)
//
// See _Exp4D for the details of the exponentiation function.
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group _Tanh4D
// Mulx
uniform float Mulx; slider[-4,2,4]
// Muly
uniform float Muly; slider[-2,0,2]
// Mulz
uniform float Mulz; slider[-2,0,2]
// Mulw
uniform float Mulw; slider[-2,0,2]
// Final Mul
uniform float Final_Mul; slider[-2,1,2]
#group default

const float mb3d_tanh4d_LOG2E = 1.4426950408889634;

void mb3d_tanh4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * Mulw + y * Mulz - z * Muly + w * Mulx;
	float t2 = x * Muly + y * Mulx + z * Mulw - w * Mulz;
	float t3 = x * Mulz - y * Mulw + z * Mulx + w * Muly;
	float t4 = sqrt(t1 * t1 + t2 * t2 + t3 * t3);
	float t5 = mb3d_tanh4d_LOG2E * (x * Mulx - y * Muly - z * Mulz - w * Mulw);
	float t6 = ((exp2(m3_mod_trunc(t5, 1.0)) - 1.0) + 1.0) * exp2(trunc(t5));
	float t7 = t6 * sin(t4);
	float t8 = t4 < 0.0 ? t7 : t7 / t4;
	float t9 = t1 * t8;
	float t10 = t9 * t9;
	float t11 = t2 * t8;
	float t12 = t11 * t11;
	float t13 = t3 * t8;
	float t14 = t13 * t13;
	float t15 = t6 * cos(t4);
	float t16 = t15 + 1.0;
	float t17 = 1.0 / (t10 + t12 + t14 + t16 * t16);
	float t18 = t15 - 1.0;
	x = t17 * (t16 * t18 + t12 + t14 + t10) * Final_Mul;
	y = t17 * (t16 * t11 - t11 * t18) * Final_Mul;
	z = t17 * (t16 * t13 - t18 * t13) * Final_Mul;
	w = t17 * (t16 * t9 - t18 * t9) * Final_Mul;
}
