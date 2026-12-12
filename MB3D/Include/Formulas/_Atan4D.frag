#donotrun
// _Atan4D
// M3Formulas/_Atan4D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=4
// Parameters
//   Double  Px  default 0
//   Double  Py  default 0
//   Double  Pz  default 0
//   Double  Pw  default 0
//   Double  a   default 1.4
// Constants: double const0 = 0.5, double const1 = 1e-05, double const2 = 0.25
// Pops an empty x87 stack. Harmless on the CPU.
// Reads an empty x87 register. The CPU gives NaN there.
// Writes an empty x87 register
//
// Description:
// *** NOTE ***
// Too bad, you need to choose a low bailout or a high multiplier: else this formula will not work.
// See "_Atanh4D" 's comments. But in my tests this function worked better and showed prettier effects.
// Note also that the computations are slowed down a bit (due to the complicate formula, two atan and a log
// plus other stuff for each pixel in 3D is not so fast to calculate).
//
// Computes atan(Q+P) * a, following Hamiltonian (non commutative) theory.
// Q is a quat that contains in order (x,y,z,w).
// P is the phase (to vary a bit the effect)
// a is the amplitude. (set this to a value > 1 to force convergence)
// This formula should be used with non comm.quaternions but you can use it for everything.
//
// I implemented this code:
//
// 	Translate x y z w by P at first
// 	T1 = sqrt(w*w+y*y+z*z);
// 	if T1 < 0.00001 goto real
// 	if (x=0)&(T1-1 < 0.00001) goto real
// 	T2 = (atan(x,1-y) - atan(-x,1+y))*.5
// 	T3 = ( log(((y+1)^2+x*x)/((1-y)^2+x*x)) )*.25/T1
// 	x = T2;
// 	y = T3 * y;
// 	z = T3 * z;
// 	w = T3 * w;
// 	goto end
// 	real:
// 	// Real numbers -> shortcut
// 	x = atan(x)
// 	end:
// 	Do a scaling by a

#group _Atan4D
// Px
uniform float Px; slider[-2,0,2]
// Py
uniform float Py; slider[-2,0,2]
// Pz
uniform float Pz; slider[-2,0,2]
// Pw
uniform float Pw; slider[-2,0,2]
// a
uniform float a_; slider[-2.8,1.4,2.8]
#group default

void mb3d_atan4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = w + Pw;
	float t2 = y + Py;
	float t3 = z + Pz;
	float t4 = sqrt(t1 * t1 + t2 * t2 + t3 * t3);
	float t5 = x + Px;
	bool t6 = !(t4 <= 1.0e-05) && (t5 < 0.0 || t5 > 0.0 || !(abs(t4 - 1.0) <= 1.0e-05));
	float t7 = 1.0 - t4;
	float t8 = t4 + 1.0;
	float t9 = t5 * t5;
	float t10 = 0.25 * log((t8 * t8 + t9) / (t7 * t7 + t9)) / t4;
	x = t6 ? 0.5 * (atan(t5, t7) - atan(-t5, t8)) * a_ : atan(t5);
	y = t6 ? t2 * a_ * t10 : t2;
	z = t6 ? t3 * a_ * t10 : t3;
	w = t6 ? t1 * a_ * t10 : t1;
}
