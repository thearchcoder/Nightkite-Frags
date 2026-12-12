#donotrun
// _Exp4D
// M3Formulas/_Exp4D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=4
// Constants: double const0 = 1e-200
//
// Description:
//
// Computes exp(Q), following Hamiltonian theory, exact for all Q except for (Re(Q)>0 & Re(Q)<1e-200).
// Q is a quat that contains in order (x,y,z,w).
// Remember that log(exp(Q)) = Q but exp(log(Q)) *generally* is not Q due to non unicity of log().
// The identity is valid only in "zones near to origin".
// exp(P*log(Q)) = Q ^ P so with those function you can raise Q to arbitrary powers (if Q belongs to the interval).
// Enormous thanks to Dirk Meyer for the basic code!
//
// Enormous thanks to Dirk Meyer for the basic code!
// Enormous thanks to "ArtNouveaU Tiny Library" (1997) for the fast assembly implementation of exp() function!
//
// I implemented this code:
//
// 	T1 = sqrt(w*w+y*y+z*z);
//         calculate sin,cos of T1;
// 	T2 = exp(x);
// 	x = T2*cos(T1);
//         T2 = T2*sin(T1);
// 	if (T1 > 1e-200) T2 = T2/T1;
// 	y = T2*y;
// 	z = T2*z;
// 	w = T2*w;
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group _Exp4D
#group default

const float mb3d_exp4d_LOG2E = 1.4426950408889634;

void mb3d_exp4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = mb3d_exp4d_LOG2E * x;
	float t2 = ((exp2(m3_mod_trunc(t1, 1.0)) - 1.0) + 1.0) * exp2(trunc(t1));
	float t3 = sqrt(w * w + y * y + z * z);
	float t4 = t2 * sin(t3);
	float t5 = t3 < 0.0 ? t4 : t4 / t3;
	x = t2 * cos(t3);
	y = y * t5;
	z = z * t5;
	w = w * t5;
}
