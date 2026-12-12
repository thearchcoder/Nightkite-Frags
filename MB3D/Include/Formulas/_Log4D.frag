#donotrun
// _Log4D
// M3Formulas/_Log4D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=4
// Constants: double const0 = 1e-200, double const1 = 0.5, double const2 = 460
//
// Description:
//
// Computes log(Q), following Hamiltonian theory, exact for all Q but truncated for (Re(Q)>0 & Re(Q)<1e-200).
// Q is a quat that contains in order (x,y,z,w).
// Remember that log(exp(Q)) = Q but exp(log(Q)) *generally* is not Q due to non unicity of log().
// The identity is valid only in "zones near to origin".
// exp(P*log(Q)) = Q ^ P so with those function you can raise Q to arbitrary powers (if Q belongs to the interval).
// Enormous thanks to Dirk Meyer for the basic code!
//
// I implemented this code:
//
//     T1 = sqrt(w*w+y*y+z*z);
//
//     if (T1 != 0){
//      T2 = atan2(T1,x)/T1;
//      T3 = x*x + T1*T1;
//      if (T3 > 1e-200) {
//       x = .5 * log (T3);
//      } else {
//       x = -460; // -460 = ln (1e-200)
//      }
//      y = T2 * y;
//      z = T2 * z;
//      w = T2 * w;
//     } else {
//      y = atan2(x,0);
//      if (x > 1e-200) {
//       x = log (x);
//      } else {
//       x = -460; // -460 = ln (1e-200)
//      }
//     }

#group _Log4D
#group default

void mb3d_log4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = sqrt(w * w + y * y + z * z);
	bool t2 = t1 < 0.0 || t1 > 0.0;
	float t3 = x * x + t1 * t1;
	float t4 = atan(t1, x) / t1;
	x = t2 ? (t3 < 0.0 ? 460.0 : 0.5 * log(t3)) : x < 0.0 ? 460.0 : log(x);
	y = t2 ? y * t4 : y;
	z = t2 ? z * t4 : z;
	w = t2 ? w * t4 : w;
}
