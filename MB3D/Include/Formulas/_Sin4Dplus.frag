#donotrun
// _Sin4Dplus
// M3Formulas/_Sin4Dplus.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=4
// Parameters
//   Double  Px  default 0
//   Double  Py  default 0
//   Double  Pz  default 0
//   Double  Pw  default 0
//   Double  a   default 1.5
// Constants: double const0 = 0.5, double const1 = 1e-05
// Pops an empty x87 stack. Harmless on the CPU.
// Reads an empty x87 register. The CPU gives NaN there.
// Writes an empty x87 register
//
// Description:
//
// Computes sin(Q+P) * a, following Hamiltonian (non commutative) theory.
// Q is a quat that contains in order (x,y,z,w).
// P is the phase. (In quat terms. Phase = pi/2 gives cos() function)
// pi/2 = 1.5707 (approx)
// a is the amplitude. (Real number)
// This formula should be used with non comm.quaternions, lots of wonderful intricate structures appear.
// Try also to change the bailout, setting a high value. Or use a higher/lower amplitude to see various effects.
// Also, this formula can give interesting results with all other formulas available (even if it is a "side effect").
//
// I implemented this code:
//
// 	Translate x y z w by P at first
// 	T1 = sqrt(w*w+y*y+z*z);
// 	if T1 != 0
//         calculate sin & cos of x;
//         T2 = exp(T1);
//         calculate sinh(T1) = .5 * (T2 - 1/T2);
//         calculate cosh(T1) = .5 * (T2 + 1/T2);
// 	x = sin x * cosh T1;
// 	T1 = cos x * sinh T1 / T1;
// 	y = T1 * y;
// 	z = T1 * z;
// 	w = T1 * w;
// 	else
// 	// Real numbers -> shortcut
// 	x = sin x
// 	endif
// 	Do a scaling by a
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group _Sin4Dplus
// Px
uniform float Px; slider[-2,0,2]
// Py
uniform float Py; slider[-2,0,2]
// Pz
uniform float Pz; slider[-2,0,2]
// Pw
uniform float Pw; slider[-2,0,2]
// a
uniform float a_; slider[-3,1.5,3]
#group default

const float mb3d_sin4dplus_LOG2E = 1.4426950408889634;

void mb3d_sin4dplus_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Px;
	float t2 = w + Pw;
	float t3 = y + Py;
	float t4 = z + Pz;
	float t5 = sqrt(t2 * t2 + t3 * t3 + t4 * t4);
	float t6 = mb3d_sin4dplus_LOG2E * t5;
	float t7 = ((exp2(m3_mod_trunc(t6, 1.0)) - 1.0) + 1.0) * exp2(trunc(t6));
	float t8 = 1.0 / t7;
	float t9 = cos(t1) * (0.5 * (t7 - t8)) / t5;
	x = sin(t1) * (0.5 * (t7 + t8)) * a_;
	y = t3 * t9 * a_;
	z = t4 * t9 * a_;
	w = t2 * t9 * a_;
}
