#donotrun
// Barnsley4Dc
// M3Formulas/Barnsley4Dc.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1
// Parameters
//   Double   dx        default 1
//   Double   dy        default 0
//   Double   dz        default 0
//   Double   dw        default 0
//   Double   w add     default 0
//   Double   Thresold  default 0
//   Integer  ConjMode  default 0
//   Integer  FlipMode  default 0
//   Integer  TentMode  default 0
// Constants: double const0 = 0.5, double const1 = 2
//
// This is a 4-D extension of the (generalized) Barnsley conditional formula.
// This implementation uses a commutative quat product, I found the formula here; http://home.comcast.net/~cmdaven/hyprcplx.htm
// Mset is not very interesting but Julia is very intriguing.
// Try to set the same values that you used in normal 2D Barnsley they all work.
// Also, try to use 4D rotations to explore an enormous number of variations (rotations will modify the condition).
// Remember that this formula is discontinue (acts like a scissor); so also the shapes always have sharp edges.
// UPDATED APR 7 2011
// Fixed code, added Conj option, that generates fractal-tree like shapes.
// Inspired from a UF formula from Olivier Steiger. Thank you!
// Also added Flip option. Less interesting, but can be also good
//
// Barnsley (and Tent Map) commutative 4D formula
// ----------------
// S is the quaternion that contains (x,y,z,w+wadd).
// K is the quaternion that contains (dx,dy,dz,dw).
// C is the quaternion that contains (Cx,Cy,Cz,Cw).
// Defining quat multiplication as follows (commutative rule);
// A q* B := ( Ax Bx - Ay By - Az Bz + Aw Bw , Ay Bx + Ax By - Aw Bz - Az Bw ,  Az Bx - Aw By + Ax Bz - Ay Bw , Aw Bx + Az By + Ay Bz + Ax Bw)
// A + B  := ( Ax + Bx , ... , Aw + Bw ) term by term sum
// ----------------
//
// if ConjMode = ON
// Cy = -Cy // 2D flip
// endif
// if FlipMode = ON
// flip Cx & Cy
// endif
//
// if tent = ON
//
// // thresold is ignored
// if Sx > |K|/2
// S' = ( ( K - S ) q* C)
// else
// S' = ( ( S ) q* C)
// endif
// S' = 2*S'
//
// else
//
// if Sx > thresold
// S' = ( ( S + K ) q* C)
// else
// S' = ( ( S - K ) q* C)
// endif
//
// endif
//
// (Flip, Conj do NOT change really C value. Cx and Cy are stored in the stack and modified temporarily)
// ----------------
// FORMULA AND IMPLEMENTATION; 100% by Luca G.N. 2011.

#group Barnsley4Dc
// dx
uniform float dx; slider[-2,1,2]
// dy
uniform float dy; slider[-2,0,2]
// dz
uniform float dz; slider[-2,0,2]
// dw
uniform float dw; slider[-2,0,2]
// w add
uniform float w_add; slider[-2,0,2]
// Thresold
uniform float Thresold; slider[-2,0,2]
// ConjMode
uniform int ConjMode; slider[0,0,10]
// FlipMode
uniform int FlipMode; slider[0,0,10]
// TentMode
uniform int TentMode; slider[0,0,10]
#group default

void mb3d_barnsley4dc_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = TentMode == 0;
	bool t2 = x < 0.5 * sqrt(dx * dx + dy * dy + dz * dz + dw * dw);
	bool t3 = !t1 && !t2;
	bool t4 = t3 || (t1 && !(x < Thresold));
	bool t5 = FlipMode == 0;
	bool t6 = t4 && !t5;
	float t7 = t3 ? 2.0 * (dx - x) : x - dx;
	bool t8 = t4 && t5;
	bool t9 = !t1 && t2;
	float t10 = t6 ? t7 : t8 ? t7 : t9 ? 2.0 * x : x + dx;
	float t11 = ConjMode == 0 ? it.J2 : -it.J2;
	float t12 = t6 ? t11 : it.J1;
	float t13 = t3 ? 2.0 * (dy - y) : y - dy;
	float t14 = t6 ? t13 : t8 ? t13 : t9 ? 2.0 * y : y + dy;
	float t15 = t6 ? it.J1 : t8 ? t11 : it.J2;
	float t16 = t3 ? 2.0 * (dz - z) : z - dz;
	float t17 = t6 ? t16 : t8 ? t16 : t9 ? 2.0 * z : z + dz;
	float t18 = t3 ? 2.0 * (dw - w + w_add) : w - dw + w_add;
	float t19 = t6 ? t18 : t8 ? t18 : t9 ? 2.0 * w + w_add : w + dw + w_add;
	x = t10 * t12 - t14 * t15 - t17 * it.J3 + t19 * it.J4;
	y = t14 * t12 + t10 * t15 - t19 * it.J3 - t17 * it.J4;
	z = t17 * t12 - t19 * t15 + t10 * it.J3 - t14 * it.J4;
	w = t19 * t12 + t17 * t15 + t14 * it.J3 + t10 * it.J4;
}
