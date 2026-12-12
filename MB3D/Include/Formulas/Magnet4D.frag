#donotrun
// Magnet4D
// M3Formulas/Magnet4D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double   Z mul       default -1
//   Double   c Mul up    default 1
//   Double   c Mul down  default 1
//   Double   x Add       default -1
//   Integer  Fix z zero  default 0
// Constants: double const0 = 2
//
// Description:
//
// Magnetic 3D Mandelbulb set, based on D. White's new "triplex formulas".
// The base are the fast non-trig formulas, reported by Bugman's site.
// ( http://bugman123.com/Hypercomplex/index.html )
// Added some user parameters, with those modifiers you get wonderful variations.
// NOTES: This is a 3D formula, not 4D. 4th dimension is used for bailout fix only
// Theorically this is a convergent formula so it should NOT be supported by MB...
// Use "Cutting" at z=0 to see interesting views.
// This fractal is made of "closed cells", so normal views do not show many details...
// --- FIX THE MSET AT Z=0 SLICE (NOT COMPATIBLE WITH JULIA!) ---
// Put the formula as the first one, and set a nonzero value for "Fix z zero".
// This allows you to see the real magnet set at z=0, but x add will no longer work correctly.
// Please note that NOT all values are allowed for the multipliers;
// some will break the convergent bailout rule. Simply don't use those values!
//
// // z = ((z*z + pixel - 1) / (2*z + pixel - 2))^2
// // bailout if |z| > bailout or |z-1| < small bailout.
// // This is an approximated version because I don't know how
// // to implement small bail.
//
// if fixz!=0 and itercount == 0
// x=y=x1=y1=0; // forces the conformance to Magnet 2D set,
// // and avoids the 0-squaring bug (we will simply skip squaring part...)
// z1=z; // avoids weird errors due to uninitialized z1, and gives fancy 3D shape (if zmul=-1)
// else
// r1 = (x*x+y*y); r2 = (1 - z*z/r1);
// // "normal" formula for xyz squaring
// // does NOT work if x=y=0 but normally you will not notice it.
// x1 = (x*x - y*y) * r2;
// y1 = 2 * x*y * r2;
// z1 = 2 * z * sqrt r1;
// z1 *= zmul;
// endif
// x1 += Cx*cmu + xadd; y1 += Cy*cmu ; z1 += Cz*cmu ;
// // ---
// x2 = 2*x + xadd - 1 + Cx*cmd ; y2 = 2*y + Cy*cmd ; z2 = 2*zmul*z + Cz*cmd ;
// // ---
// R = x2*x2 + y2*y2 + z2*z2 ; r1 = sqrt(x1*x1+y1*y1); r2 = sqrt(x2*x2+y2*y2);
// z = r2 * z1 - r1 * z2; z = z / R;
// z *= zmul;
// R = (1 + z1 * z2/(r1*r2)) / R;
// x = +(x1 * x2 + y1 * y2) * R;
// y = -(x1 * y2 - y1 * x2) * R;
//
// // ---
// r1 = (x*x+y*y); r2 = (1 - z*z/r1);
// // "normal" formula for xyz squaring (again)
// // does NOT work if x=y=0 but normally you will not notice it.
// x' = (x*x - y*y) * r2;
// y' = 2 * x*y * r2;
// z' = 2 * z * sqrt r1; z' *= zmul;
// (... assign x=x' ... )
// // I use w to fix bailout only. Don't care about w...
// w = (x-1)^2+y*y+z*z3;
// w = 1/w;
// // w will be added to x,y,z to see when we are bailing out

#group Magnet4D
// Z mul
uniform float Z_mul; slider[-2,-1,2]
// c Mul up
uniform float c_Mul_up; slider[-2,1,2]
// c Mul down
uniform float c_Mul_down; slider[-2,1,2]
// x Add
uniform float x_Add; slider[-2,-1,2]
// Fix z zero
uniform int Fix_z_zero; slider[0,0,10]
#group default

void mb3d_magnet4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Fix_z_zero != 0 && it.bFirstIt == 0;
	float xx = x * x;
	float yy = y * y;
	float rxy2 = xx + yy;
	float t2 = 1.0 - z * z / rxy2;
	float t3 = (t1 ? 0.0 : (xx - yy) * t2) + it.J1 * c_Mul_up + x_Add;
	float t4 = 2.0 * (t1 ? 0.0 : x) + (x_Add - 1.0) + it.J1 * c_Mul_down;
	float t5 = (t1 ? 0.0 : 2.0 * (x * y) * t2) + it.J2 * c_Mul_up;
	float t6 = 2.0 * (t1 ? 0.0 : y) + it.J2 * c_Mul_down;
	float t7 = (t1 ? z : 2.0 * (sqrt(rxy2) * z) * Z_mul) + it.J3 * c_Mul_up;
	float t8 = 2.0 * z * Z_mul + it.J3 * c_Mul_down;
	float t9 = sqrt(t3 * t3 + t5 * t5);
	float t10 = t4 * t4;
	float t11 = t6 * t6;
	float t12 = sqrt(t10 + t11);
	float t13 = t10 + (t11 + t8 * t8);
	float t14 = (t7 * t8 / t9 / t12 + 1.0) / t13;
	float t15 = (t3 * t4 + t5 * t6) * t14;
	float t16 = t15 * t15;
	float t17 = (t5 * t4 - t3 * t6) * t14;
	float t18 = t17 * t17;
	float t19 = (t12 * t7 - t9 * t8) / t13 * Z_mul;
	float t20 = t16 + t18;
	float t21 = 1.0 - t19 * t19 / t20;
	float t22 = (t16 - t18) * t21;
	float t23 = 2.0 * (t15 * t17) * t21;
	float t24 = 2.0 * (sqrt(t20) * t19) * Z_mul;
	float t25 = t22 - 1.0;
	x = t22;
	y = t23;
	z = t24;
	w = 1.0 / (t25 * t25 + (t23 * t23 + t24 * t24));
	it.bFirstIt = t1 ? it.bFirstIt + 1 : it.bFirstIt;
}
